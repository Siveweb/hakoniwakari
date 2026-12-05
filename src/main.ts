import Phaser from 'phaser';
import { createDefaultRoomData } from './catalog';
import { loadSavedState, registerAutoSave, saveState } from './platform';
import { RoomScene } from './scenes/RoomScene';
import type { Pg2vSaveData } from './types';
import { AppUI } from './ui/AppUI';
import { initCustomMusic } from './customMusic';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (k: string) => any } })?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite');
  const texturer = nodes?.getNode?.('TexturerTileSprite');
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (ctx: unknown, go: { isCropped?: boolean }, el: unknown) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f.u0 === 0 &&
      f.v0 === 1 &&
      f.u1 === 1 &&
      f.v1 === 0;
    submitter._renderOptions.wrapFrame = !hwRepeat;
    if (hwRepeat) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

async function boot(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Proceed even if font readiness rejects
  }

  const roomScene = new RoomScene();
  let appUI: AppUI | null = null;
  let currentScreen: 'title' | 'playing' | 'gameover' = 'title';

  const container = document.getElementById('phaser-container')!;
  const width = container.clientWidth || window.innerWidth || 1280;
  const height = container.clientHeight || window.innerHeight || 720;

  const game = new Phaser.Game({
    // ガビガビの原因はここ: CANVAS だと iPhoneの高画質が使えない
    // AUTO (WEBGL) にして、resolution で Retina対応する
    type: Phaser.AUTO,
    parent: 'phaser-container',
    width,
    height,
    backgroundColor: '#f5e6dc',
    // iPhoneは devicePixelRatio が 2〜3 あるので、その分細かく描く
    resolution: Math.min(window.devicePixelRatio || 1, 2),
    pixelArt: false,
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    fps: { target: 30, smoothStep: true },
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR', // デカいPNGを縮小する時にガビガビにならないために必要
      antialias: true,
      roundPixels: false,
      preserveDrawingBuffer: false,
      powerPreference: 'low-power',
      batchSize: 1024,
    },
    callbacks: {
      postBoot: (bootedGame) => {
        enableTileSpriteHardwareRepeat(bootedGame);
      },
    },
    scene: [roomScene],
  });

  const buildGameState = () => {
    const settings = roomScene.getSettings();
    const items = roomScene.getItems();
    const sel = roomScene.getSelectedItem();
    return {
      screen: currentScreen,
      mode: roomScene.getMode(),
      score: settings.affection,
      affection: settings.affection,
      itemCount: items.length,
      selectedId: sel?.id ?? null,
      selectedPos: sel ? { x: Number(sel.x.toFixed(4)), y: Number(sel.y.toFixed(4)) } : null,
      selectedMotion: sel?.motion.type ?? null,
      currentExpression: roomScene.getCurrentExpression(),
      activeEyeTexture: roomScene.getActiveEyeTexture(),
      activeFaceTexture: roomScene.getActiveFaceTexture(),
      isWalking: roomScene.isCharacterWalking(),
      walkFlip: roomScene.getCharacterWalkFlip(),
      partLayerCount: roomScene.getCharacterLayers().length,
      partLayers: roomScene.getCharacterLayers().map((it) => ({
        id: it.id,
        label: it.label,
        slot: it.slot,
        depth: it.depth,
        visible: it.visible !== false,
        hasPng: Boolean(it.customDataUrl || it.expressions),
      })),
      muted: settings.muted,
      wallpaperKey: settings.wallpaperKey,
      floorKey: settings.floorKey,
    };
  };

  const syncWindowGameState = () => {
    window.game = {
      get state() {
        return buildGameState();
      },
      sim: (seconds: number) => {
        roomScene.simAdvance(seconds);
      },
      pause: () => {
        game.scene.pause('RoomScene');
      },
      resume: () => {
        game.scene.resume('RoomScene');
      },
    };
  };

  syncWindowGameState();

  roomScene.onReady(async () => {
    appUI = new AppUI(roomScene);

    // 好きな曲が元のBGMと入れ替わる: 再生中は元のBGMを止めて、止めたら戻す
    initCustomMusic({
      onCustomPlay: () => {
        const a = roomScene.audio as unknown as { pauseBgm?: () => void; setMuted?: (m: boolean) => void };
        if (a.pauseBgm) a.pauseBgm();
        else a.setMuted?.(true);
      },
      onCustomStop: () => {
        const a = roomScene.audio as unknown as { resumeBgm?: () => void; setMuted?: (m: boolean) => void };
        const muted = roomScene.getSettings().muted;
        if (a.resumeBgm) { if (!muted) a.resumeBgm(); }
        else if (!muted) a.setMuted?.(false);
      },
    });

    const saved = await loadSavedState<Pg2vSaveData | null>(null);
    if (saved && Array.isArray(saved.items) && saved.items.length > 0) {
      await roomScene.loadRoomData(saved, true);
    }

    // 58KB制限を外した: 自作PNGはすぐ58KBを超えて、セーブが無視されて消える原因だった
    roomScene.onStateChange(() => {
      syncWindowGameState();
      const snapshot = roomScene.getRoomData();
      void saveState(snapshot);
    });

    registerAutoSave(() => roomScene.getRoomData());

    syncWindowGameState();
  });

  const titleOverlay = document.getElementById('title-overlay')!;
  const uiOverlay = document.getElementById('ui-overlay')!;
  uiOverlay.style.display = 'none';
  const startBtn = document.getElementById('start-game-btn')!;
  startBtn.addEventListener('click', () => {
    currentScreen = 'playing';
    startBtn.setAttribute('data-gate', 'started');
    titleOverlay.classList.add('hidden');
    uiOverlay.style.display = '';
    roomScene.setShowSelectionBox(true);
    roomScene.audio?.unlockAndStartBgm();
    roomScene.audio?.playSfx('swap');
    syncWindowGameState();
    appUI?.render();
  });

  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });
}

void boot();
