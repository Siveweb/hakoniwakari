import Phaser from 'phaser';
import { guardPhaserAudioContext } from './audio';
import {
  SUPPORTED_LOCALES,
  getLocale,
  getLocaleMeta,
  hydrateLocaleFromPlatform,
  onLocaleChange,
  setLocale,
  t,
  type LocaleCode,
} from './i18n';
import {
  flushPendingSave,
  loadSavedState,
  registerAutoSave,
  saveStateImmediate,
  scheduleSaveState,
} from './platform';
import { RoomScene } from './scenes/RoomScene';
import type { Pg2vSaveData } from './types';
import { AppUI } from './ui/AppUI';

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

function renderTitleOverlayLocale(): void {
  const dict = t();
  const meta = getLocaleMeta();
  const headingEl = document.getElementById('title-heading-el');
  const descEl = document.getElementById('title-desc-el');
  const startBtn = document.getElementById('start-game-btn');
  const langSlot = document.getElementById('title-lang-slot');

  if (headingEl) headingEl.textContent = dict.appName;
  if (descEl) {
    descEl.textContent = dict.titleDesc;
  }
  if (startBtn) startBtn.textContent = dict.playBtn;

  if (langSlot) {
    langSlot.innerHTML = `
      <label class="lang-pill" title="${dict.langSelectorTitle}">
        <span>${meta.flag}</span>
        <span>${meta.shortCode}</span>
        <span class="lang-pill-caret">▾</span>
        <select id="title-lang-select" class="lang-native-select" aria-label="${dict.langSelectorTitle}">
          ${SUPPORTED_LOCALES.map(
            (loc) =>
              `<option value="${loc.code}" ${loc.code === meta.code ? 'selected' : ''}>${loc.flag} ${loc.shortCode} — ${loc.nativeName}</option>`
          ).join('')}
        </select>
      </label>
    `;
    const sel = document.getElementById('title-lang-select') as HTMLSelectElement | null;
    sel?.addEventListener('change', () => {
      setLocale(sel.value as LocaleCode);
    });
  }
}

async function boot(): Promise<void> {
  renderTitleOverlayLocale();
  onLocaleChange(() => {
    renderTitleOverlayLocale();
  });
  void hydrateLocaleFromPlatform();

  try {
    await document.fonts.ready;
  } catch {
    // Proceed even if font readiness rejects
  }

  const roomScene = new RoomScene();
  let appUI: AppUI | null = null;
  let currentScreen: 'title' | 'playing' | 'gameover' = 'title';

  const container = document.getElementById('phaser-container')!;
  const getEffectiveDpr = (): number => {
    const raw =
      typeof window !== 'undefined' && Number.isFinite(window.devicePixelRatio)
        ? window.devicePixelRatio
        : 1;
    return Math.max(1, Math.min(raw, 2));
  };
  const getViewportBackingSize = () => {
    const dpr = getEffectiveDpr();
    const cssW = Math.max(320, Math.round(container.clientWidth || window.innerWidth || 1280));
    const cssH = Math.max(320, Math.round(container.clientHeight || window.innerHeight || 720));
    return {
      dpr,
      cssW,
      cssH,
      backingW: Math.round(cssW * dpr),
      backingH: Math.round(cssH * dpr),
    };
  };

  const applyCanvasSmoothing = (targetGame: Phaser.Game): void => {
    const ctx = (targetGame as unknown as { context?: CanvasRenderingContext2D }).context;
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    }
  };

  const initial = getViewportBackingSize();

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'phaser-container',
    width: initial.backingW,
    height: initial.backingH,
    backgroundColor: '#f5e6dc',
    scale: {
      mode: Phaser.Scale.NONE,
      zoom: 1 / initial.dpr,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true,
      pixelArt: false,
      roundPixels: false,
      preserveDrawingBuffer: true,
    },
    callbacks: {
      postBoot: (bootedGame) => {
        guardPhaserAudioContext(bootedGame.sound);
        enableTileSpriteHardwareRepeat(bootedGame);
        applyCanvasSmoothing(bootedGame);
        if (bootedGame.canvas) {
          bootedGame.canvas.style.width = `${initial.cssW}px`;
          bootedGame.canvas.style.height = `${initial.cssH}px`;
        }
        bootedGame.scale.updateBounds();
      },
    },
    scene: [roomScene],
  });

  let lastBackingW = initial.backingW;
  let lastBackingH = initial.backingH;
  let lastCssW = initial.cssW;
  let lastCssH = initial.cssH;
  let lastDpr = initial.dpr;

  const syncCanvasResolution = (): void => {
    const next = getViewportBackingSize();
    if (
      next.backingW === lastBackingW &&
      next.backingH === lastBackingH &&
      next.cssW === lastCssW &&
      next.cssH === lastCssH &&
      next.dpr === lastDpr
    ) {
      return;
    }
    lastBackingW = next.backingW;
    lastBackingH = next.backingH;
    lastCssW = next.cssW;
    lastCssH = next.cssH;
    lastDpr = next.dpr;

    game.scale.setZoom(1 / next.dpr);
    game.scale.resize(next.backingW, next.backingH);
    if (game.canvas) {
      game.canvas.style.width = `${next.cssW}px`;
      game.canvas.style.height = `${next.cssH}px`;
    }
    game.scale.updateBounds();
    applyCanvasSmoothing(game);
  };

  window.addEventListener('resize', syncCanvasResolution);
  window.addEventListener('orientationchange', syncCanvasResolution);
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => syncCanvasResolution());
    ro.observe(container);
  }

  const buildGameState = () => {
    const settings = roomScene.getSettings();
    const items = roomScene.getItems();
    const sel = roomScene.getSelectedItem();
    return {
      screen: currentScreen,
      locale: getLocale(),
      mode: roomScene.getMode(),
      renderer: game.renderer?.type === Phaser.WEBGL ? 'webgl' : 'canvas',
      dpr: Number(lastDpr.toFixed(2)),
      canvasSize: { width: game.canvas?.width ?? lastBackingW, height: game.canvas?.height ?? lastBackingH },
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
      tapWalkTarget: roomScene.getTapWalkTarget(),
      isFeeding: roomScene.isFeedingActive(),
      foods: roomScene.getFoodDebugInfo(),
      globalChargeEnabled: settings.globalChargeEnabled,
      bgm: {
        trackName: roomScene.audio?.getBgmTrackName() ?? null,
        hasCustom: roomScene.audio?.hasCustomBgm() ?? false,
        playing: roomScene.audio?.isBgmPlaying() ?? false,
        paused: roomScene.audio?.isBgmPaused() ?? false,
        loop: roomScene.audio?.isBgmLoop() ?? true,
        volume: Number((roomScene.audio?.getBgmVolume() ?? 0.34).toFixed(2)),
      },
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

  onLocaleChange(() => {
    syncWindowGameState();
  });

  let hasHydrated = false;

  roomScene.onReady(async () => {
    appUI = new AppUI(roomScene);

    // Hydrate saved room state (IndexedDB + platform storage + localStorage) and custom BGM
    const saved = await loadSavedState<Pg2vSaveData | null>(null);
    if (saved && Array.isArray(saved.items) && saved.items.length > 0) {
      await roomScene.loadRoomData(saved, true);
    }
    await roomScene.audio.restoreSavedCustomBgm();
    hasHydrated = true;

    roomScene.onStateChange(() => {
      syncWindowGameState();
      scheduleSaveState(() => roomScene.getRoomData(), 350);
    });

    roomScene.onImmediateSave(() => {
      syncWindowGameState();
      void saveStateImmediate(roomScene.getRoomData());
    });

    registerAutoSave(() => (hasHydrated ? roomScene.getRoomData() : undefined));

    const handleTabHide = () => {
      if (!hasHydrated) return;
      flushPendingSave(() => roomScene.getRoomData());
    };
    window.addEventListener('pagehide', handleTabHide);
    window.addEventListener('beforeunload', handleTabHide);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        handleTabHide();
      }
    });

    syncWindowGameState();
    appUI.render();
  });

  // Title Screen Start CTA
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

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });
}

void boot();
