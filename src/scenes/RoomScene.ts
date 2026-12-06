import Phaser from 'phaser';
import {
  ALL_SPRITE_PRESETS,
  FLOOR_PRESETS,
  WALLPAPER_PRESETS,
  createDefaultRoomData,
  type PresetAsset,
} from '../catalog';
import { AudioManager } from '../audio';
import { formatMsg, getPresetLabel, t } from '../i18n';
import type {
  ActiveExpressionState,
  ExpressionSlotData,
  ExpressionType,
  PartSlot,
  Pg2vSaveData,
  PhotoFrameType,
  RoomItemData,
  RoomSettings,
  StickerData,
  ToolMode,
} from '../types';

interface SpriteEntry {
  data: RoomItemData;
  sprite: Phaser.GameObjects.Image;
  phase: number;
  reactScaleBoost: number;
  reactTimer: number;
  spinAngle: number;
  wanderTargetX: number;
  wanderTargetY: number;
  wanderPauseTimer: number;
  isWanderingMove: boolean;
  walkFlip: boolean;
}

interface StickerEntry {
  data: StickerData;
  textObj: Phaser.GameObjects.Text;
}

interface ActiveFoodState {
  origX: number;
  origY: number;
  origDepth: number;
  phase: 'dragging' | 'eating';
  restoreTimer: number;
}

export class RoomScene extends Phaser.Scene {
  public audio!: AudioManager;

  private settings: RoomSettings = createDefaultRoomData().settings;
  private items: RoomItemData[] = [];
  private stickers: StickerData[] = [];
  private spriteMap = new Map<string, SpriteEntry>();
  private stickerMap = new Map<string, StickerEntry>();

  private mode: ToolMode = 'move';
  private selectedId: string | null = null;
  private photoFrame: PhotoFrameType = 'polaroid';
  private elapsedTime = 0;

  // Emotion expression state
  private activeExpression: ActiveExpressionState | null = null;
  private activeExpressionTimer = 0;
  private photoExpressionOverride: ExpressionType | null = null;
  private lastDisplayedExpression: ExpressionType | 'none' = 'none';

  // Tap-to-walk on floor state
  private tapWalkTarget: { x: number; y: number } | null = null;
  private isTapWalking = false;
  private floorPressStart: { x: number; y: number } | null = null;

  // Drag-and-drop feeding restore state
  private activeFoodState = new Map<string, ActiveFoodState>();

  // Room backdrop layers
  private wallTile?: Phaser.GameObjects.TileSprite;
  private wallImage?: Phaser.GameObjects.Image;
  private floorTile?: Phaser.GameObjects.TileSprite;
  private floorImage?: Phaser.GameObjects.Image;
  private roomTrimGraphics!: Phaser.GameObjects.Graphics;
  private selectionGraphics!: Phaser.GameObjects.Graphics;
  private photoFrameGraphics!: Phaser.GameObjects.Graphics;
  private speechBubbleContainer?: Phaser.GameObjects.Container;
  private speechBubbleTimer = 0;

  // Dragging & rub/tap state
  private draggingItemId: string | null = null;
  private draggingStickerId: string | null = null;
  private dragStartPointer = new Phaser.Math.Vector2();
  private dragInitialPositions = new Map<string, { x: number; y: number }>();
  private dragMoved = false;
  private lastPetSfxAt = 0;
  private lastPetParticleAt = 0;
  private isPointerDown = false;
  private lastRubPointerPos = new Phaser.Math.Vector2(-999, -999);
  private hoverRubItemId: string | null = null;
  private hoverRubLastPos = new Phaser.Math.Vector2();
  private hoverRubLastDx = 0;
  private hoverRubLastDy = 0;
  private hoverRubAccumDist = 0;
  private hoverRubReversals = 0;
  private hoverRubLastMoveAt = 0;
  private hoverRubActiveUntil = 0;

  private stateListeners: Array<() => void> = [];
  private immediateSaveListeners: Array<() => void> = [];
  private expressionListeners: Array<() => void> = [];
  private readyListeners: Array<() => void> = [];
  private isSceneReady = false;
  private trimCache = new Map<string, { x0: number; y0: number; x1: number; y1: number }>();
  private loadedCustomDataUrls = new Map<string, string>();
  private resizeHandler?: () => void;

  constructor() {
    super({ key: 'RoomScene' });
  }

  public preload(): void {
    for (const bg of WALLPAPER_PRESETS) {
      this.load.image(bg.key, bg.path);
    }
    for (const fl of FLOOR_PRESETS) {
      this.load.image(fl.key, fl.path);
    }
    for (const sp of ALL_SPRITE_PRESETS) {
      this.load.image(sp.key, sp.path);
    }

    this.load.audio('bgm_cozy', 'assets/audio/bgm_cozy.mp3');
    this.load.audio('sfx_click', 'assets/audio/sfx_click.wav');
    this.load.audio('sfx_place', 'assets/audio/sfx_place.wav');
    this.load.audio('sfx_pet', 'assets/audio/sfx_pet.wav');
    this.load.audio('sfx_feed', 'assets/audio/sfx_feed.wav');
    this.load.audio('sfx_charge', 'assets/audio/sfx_charge.wav');
    this.load.audio('sfx_shutter', 'assets/audio/sfx_shutter.wav');
    this.load.audio('sfx_swap', 'assets/audio/sfx_swap.wav');
  }

  public create(): void {
    this.audio = new AudioManager(this);
    this.spriteMap.clear();
    this.stickerMap.clear();
    this.activeFoodState.clear();
    this.draggingItemId = null;
    this.draggingStickerId = null;
    this.selectedId = null;
    this.elapsedTime = 0;
    this.activeExpression = null;
    this.activeExpressionTimer = 0;
    this.photoExpressionOverride = null;
    this.lastDisplayedExpression = 'none';
    this.tapWalkTarget = null;
    this.isTapWalking = false;
    this.floorPressStart = null;

    this.roomTrimGraphics = this.add.graphics().setDepth(2);
    this.selectionGraphics = this.add.graphics().setDepth(8000);
    this.photoFrameGraphics = this.add.graphics().setDepth(9000);

    // Load starter room immediately (synchronously for built-in textures!)
    const starter = createDefaultRoomData();
    void this.loadRoomData(starter, true);

    this.bindPointerEvents();

    this.resizeHandler = () => {
      this.layoutRoomBackdrop();
      this.refreshAllTransforms();
      this.redrawPhotoFrame();
    };
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      this.audio?.dispose();
      this.stateListeners = [];
      this.immediateSaveListeners = [];
      this.expressionListeners = [];
      this.readyListeners = [];
    });

    this.isSceneReady = true;
    for (const cb of this.readyListeners) cb();
    this.readyListeners = [];
  }

  public onReady(cb: () => void): void {
    if (this.isSceneReady) {
      cb();
    } else {
      this.readyListeners.push(cb);
    }
  }

  public onStateChange(cb: () => void): void {
    this.stateListeners.push(cb);
  }

  public onImmediateSave(cb: () => void): void {
    this.immediateSaveListeners.push(cb);
  }

  public requestImmediateSave(): void {
    for (const cb of this.immediateSaveListeners) {
      cb();
    }
  }

  public onExpressionChange(cb: () => void): void {
    this.expressionListeners.push(cb);
  }

  private emitStateChange(): void {
    for (const cb of this.stateListeners) {
      cb();
    }
  }

  private emitExpressionChange(): void {
    for (const cb of this.expressionListeners) {
      cb();
    }
  }

  private getRoomMetrics(): {
    w: number;
    h: number;
    wallH: number;
    roomScale: number;
    stageW: number;
    stageH: number;
    dpr: number;
    cssW: number;
    cssH: number;
  } {
    const dpr = this.scale.zoom > 0 ? 1 / this.scale.zoom : 1;
    const w = Math.max(320, this.scale.width || 1280);
    const h = Math.max(320, this.scale.height || 720);
    const cssW = Math.max(320, w / dpr);
    const cssH = Math.max(320, h / dpr);
    const wallH = Math.round(h * 0.44);
    const cssRoomScale = Math.max(0.34, Math.min(1.22, Math.min(cssW / 1280, cssH / 720)));
    const roomScale = cssRoomScale * dpr;
    const stageW = roomScale * 1280;
    const stageH = roomScale * 720;
    return { w, h, wallH, roomScale, stageW, stageH, dpr, cssW, cssH };
  }

  private getViewportNormBounds(): { minX: number; maxX: number; minY: number; maxY: number } {
    const { w, h, dpr } = this.getRoomMetrics();
    const padX = Math.min(24 * dpr, Math.max(12 * dpr, w * 0.03));
    const padTop = Math.min(36 * dpr, Math.max(16 * dpr, h * 0.05));
    const padBottom = Math.min(24 * dpr, Math.max(12 * dpr, h * 0.03));
    const topLeft = this.screenToNorm(padX, padTop);
    const botRight = this.screenToNorm(w - padX, h - padBottom);
    return {
      minX: Math.min(topLeft.x, botRight.x),
      maxX: Math.max(topLeft.x, botRight.x),
      minY: Math.min(topLeft.y, botRight.y),
      maxY: Math.max(topLeft.y, botRight.y),
    };
  }

  private normToScreen(nx: number, ny: number): { x: number; y: number } {
    const { w, h, stageW, stageH } = this.getRoomMetrics();
    return {
      x: w * 0.5 + (nx - 0.5) * stageW,
      y: h * 0.5 + (ny - 0.5) * stageH,
    };
  }

  private screenToNorm(sx: number, sy: number): { x: number; y: number } {
    const { w, h, stageW, stageH } = this.getRoomMetrics();
    return {
      x: 0.5 + (sx - w * 0.5) / stageW,
      y: 0.5 + (sy - h * 0.5) / stageH,
    };
  }

  private async ensureTextureLoaded(key: string, dataUrl?: string): Promise<string> {
    if (!dataUrl) {
      return key && this.textures.exists(key) ? key : 'char_body_chibi';
    }

    let targetKey = key && key.trim() ? key.trim() : `custom_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    if (this.textures.exists(targetKey)) {
      if (this.loadedCustomDataUrls.get(targetKey) === dataUrl) {
        return targetKey;
      }
      targetKey = `${targetKey}_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    }

    return new Promise((resolve) => {
      const img = new Image();
      img.onload = async () => {
        try {
          if (typeof img.decode === 'function') {
            await img.decode();
          }
        } catch {
          // Proceed even if decode() rejects
        }
        if (!this.textures.exists(targetKey)) {
          const w = img.naturalWidth || img.width || 256;
          const h = img.naturalHeight || img.height || 256;
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, w, h);
            this.textures.addCanvas(targetKey, canvas);
          } else {
            this.textures.addImage(targetKey, img);
          }
          if (this.textures.exists(targetKey)) {
            this.textures.get(targetKey).setFilter(Phaser.Textures.FilterMode.LINEAR);
          }
          this.loadedCustomDataUrls.set(targetKey, dataUrl);
          this.trimCache.delete(targetKey);
        }
        resolve(targetKey);
      };
      img.onerror = () => resolve('char_body_chibi');
      img.src = dataUrl;
    });
  }

  private cloneExpressions(
    exprs?: Partial<Record<ExpressionType, ExpressionSlotData>>
  ): Partial<Record<ExpressionType, ExpressionSlotData>> | undefined {
    if (!exprs) return undefined;
    const cloned: Partial<Record<ExpressionType, ExpressionSlotData>> = {};
    for (const [k, v] of Object.entries(exprs) as Array<[ExpressionType, ExpressionSlotData | undefined]>) {
      if (v) {
        cloned[k] = { ...v };
      }
    }
    return cloned;
  }

  public async loadRoomData(data: Pg2vSaveData, silent = false): Promise<void> {
    // Clear existing sprites & stickers and active pointer drag state
    for (const entry of this.spriteMap.values()) {
      entry.sprite.destroy();
    }
    this.spriteMap.clear();
    for (const st of this.stickerMap.values()) {
      st.textObj.destroy();
    }
    this.stickerMap.clear();

    this.draggingItemId = null;
    this.draggingStickerId = null;
    this.dragInitialPositions.clear();
    this.activeFoodState.clear();
    this.tapWalkTarget = null;
    this.isTapWalking = false;
    this.floorPressStart = null;
    this.isPointerDown = false;
    this.speechBubbleContainer?.destroy();
    this.speechBubbleContainer = undefined;
    this.speechBubbleTimer = 0;
    this.activeExpression = null;
    this.activeExpressionTimer = 0;
    this.photoExpressionOverride = null;
    this.lastDisplayedExpression = 'none';

    this.settings = {
      ...createDefaultRoomData().settings,
      ...(data.settings || {}),
    };
    this.audio.setMuted(Boolean(this.settings.muted));
    if (data.photoFrame) {
      this.photoFrame = data.photoFrame;
    }

    if (this.settings.wallpaperCustomUrl) {
      this.settings.wallpaperKey = await this.ensureTextureLoaded(
        this.settings.wallpaperKey || 'custom_wall',
        this.settings.wallpaperCustomUrl
      );
    }
    if (this.settings.floorCustomUrl) {
      this.settings.floorKey = await this.ensureTextureLoaded(
        this.settings.floorKey || 'custom_floor',
        this.settings.floorCustomUrl
      );
    }
    this.layoutRoomBackdrop();

    this.items = (data.items || []).map((item) => {
      const rawCare = item.care || {
        pettable: false,
        feedable: false,
        isFood: false,
        chargeable: false,
        isCharger: false,
      };
      const isCharLike =
        item.slot === 'body' ||
        item.slot === 'face' ||
        item.slot === 'eyes' ||
        item.slot === 'hair' ||
        item.slot === 'part' ||
        item.groupTag === 'character';
      return {
        ...item,
        visible: item.visible !== false,
        motion: { ...(item.motion || { type: 'none', speed: 1, range: 6 }) },
        care: {
          pettable: Boolean(rawCare.pettable),
          feedable: Boolean(rawCare.feedable),
          isFood: Boolean(rawCare.isFood),
          chargeable:
            typeof rawCare.chargeable === 'boolean'
              ? rawCare.chargeable
              : Boolean(rawCare.feedable || (isCharLike && !rawCare.isFood && item.slot !== 'accessory')),
          isCharger:
            typeof rawCare.isCharger === 'boolean' ? rawCare.isCharger : item.slot === 'charger',
        },
        expressions: this.cloneExpressions(item.expressions),
      };
    });

    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      if (item.customDataUrl) {
        item.textureKey = await this.ensureTextureLoaded(
          item.textureKey || `custom_item_${i}`,
          item.customDataUrl
        );
      }
      if (item.expressions) {
        for (const [exprKey, expr] of Object.entries(item.expressions)) {
          if (expr?.customDataUrl) {
            expr.textureKey = await this.ensureTextureLoaded(
              expr.textureKey || `custom_face_${exprKey}_${i}`,
              expr.customDataUrl
            );
          }
        }
        if (item.slot === 'face' && item.expressions.normal?.textureKey) {
          item.textureKey = item.expressions.normal.textureKey;
        }
      }
      this.createSpriteEntry(item, i * 0.7);
    }

    this.stickers = (data.stickers || []).map((s) => ({ ...s }));
    for (const st of this.stickers) {
      this.createStickerEntry(st);
    }

    this.selectedId = this.getCharacterAnchorItem()?.id ?? this.items[0]?.id ?? null;
    this.refreshAllTransforms();
    this.redrawPhotoFrame();
    if (!silent) {
      this.audio.playSfx('swap');
    }
    this.emitStateChange();
  }

  public async resetToDefault(): Promise<void> {
    const def = createDefaultRoomData();
    def.settings.muted = this.settings.muted;
    await this.loadRoomData(def);
    this.requestImmediateSave();
    this.showSpeechBubble(t().bubbleReset, 0.44, 0.34);
  }

  public getRoomData(): Pg2vSaveData {
    return {
      format: 'pg2v',
      version: 1,
      settings: { ...this.settings },
      items: this.items.map((it) => {
        const fs = this.activeFoodState.get(it.id);
        return {
          ...it,
          x: fs ? fs.origX : it.x,
          y: fs ? fs.origY : it.y,
          depth: fs ? fs.origDepth : it.depth,
          motion: { ...it.motion },
          care: { ...it.care },
          expressions: this.cloneExpressions(it.expressions),
        };
      }),
      stickers: this.stickers.map((s) => ({ ...s })),
      photoFrame: this.photoFrame,
    };
  }

  public getSettings(): RoomSettings {
    return { ...this.settings };
  }

  public getItems(): RoomItemData[] {
    return this.items;
  }

  public getStickers(): StickerData[] {
    return this.stickers;
  }

  public getMode(): ToolMode {
    return this.mode;
  }

  public setMode(mode: ToolMode): void {
    this.mode = mode;
    if (mode === 'photo') {
      this.selectedId = null;
      this.tapWalkTarget = null;
      this.isTapWalking = false;
    } else {
      this.photoExpressionOverride = null;
    }
    this.refreshAllTransforms();
    this.redrawPhotoFrame();
    this.redrawSelectionBox();
    this.audio.playSfx('click');
    this.emitStateChange();
  }

  public getSelectedItem(): RoomItemData | null {
    if (!this.selectedId) return null;
    return this.items.find((it) => it.id === this.selectedId) ?? null;
  }

  public selectItem(id: string | null): void {
    this.selectedId = id;
    this.redrawSelectionBox();
    this.emitStateChange();
  }

  private layoutRoomBackdrop(): void {
    const { w, h, wallH, dpr, cssH } = this.getRoomMetrics();
    const floorH = Math.max(1, h - wallH);

    // Clear old wall/floor objects
    this.wallTile?.destroy();
    this.wallTile = undefined;
    this.wallImage?.destroy();
    this.wallImage = undefined;
    this.floorTile?.destroy();
    this.floorTile = undefined;
    this.floorImage?.destroy();
    this.floorImage = undefined;

    const wallKey = this.textures.exists(this.settings.wallpaperKey)
      ? this.settings.wallpaperKey
      : 'wall_pastel_cream';
    const isCustomWall = Boolean(this.settings.wallpaperCustomUrl);

    if (isCustomWall) {
      const img = this.add.image(w / 2, wallH / 2, wallKey).setDepth(0);
      const scaleX = w / Math.max(1, img.width);
      const scaleY = wallH / Math.max(1, img.height);
      const scale = Math.max(scaleX, scaleY);
      img.setScale(scale);
      // Clip wall below wallH using crop or trim graphics
      this.wallImage = img;
    } else {
      const tex = this.textures.get(wallKey).getSourceImage() as HTMLImageElement;
      const texH = Math.max(1, tex?.height || 1024);
      const scale = wallH / texH;
      const tile = this.add.tileSprite(w / 2, wallH / 2, w, wallH, wallKey).setDepth(0);
      tile.tileScaleX = scale;
      tile.tileScaleY = scale;
      this.wallTile = tile;
    }

    const floorKey = this.textures.exists(this.settings.floorKey)
      ? this.settings.floorKey
      : 'floor_warm_wood';
    const isCustomFloor = Boolean(this.settings.floorCustomUrl);

    if (isCustomFloor) {
      const img = this.add.image(w / 2, wallH + floorH / 2, floorKey).setDepth(1);
      const scaleX = w / Math.max(1, img.width);
      const scaleY = floorH / Math.max(1, img.height);
      img.setScale(Math.max(scaleX, scaleY));
      this.floorImage = img;
    } else {
      const scale = Math.max(0.28, Math.min(0.46, cssH / 1700)) * dpr;
      const tile = this.add.tileSprite(w / 2, wallH + floorH / 2, w, floorH, floorKey).setDepth(1);
      tile.tileScaleX = scale;
      tile.tileScaleY = scale;
      this.floorTile = tile;
    }

    // Draw subtle cozy room baseboard shadow and sunlight accent
    this.roomTrimGraphics.clear();
    // Baseboard shadow separating wall and floor
    this.roomTrimGraphics.fillStyle(0x7c5442, 0.14);
    this.roomTrimGraphics.fillRect(0, wallH, w, 10 * dpr);
    this.roomTrimGraphics.lineStyle(2 * dpr, 0x9b715c, 0.35);
    this.roomTrimGraphics.lineBetween(0, wallH, w, wallH);
    // Warm sunlit window glow on upper-left
    this.roomTrimGraphics.fillStyle(0xfff9dc, 0.14);
    this.roomTrimGraphics.fillEllipse(w * 0.28, wallH * 0.65, w * 0.42, h * 0.55);
  }

  public async setWallpaper(key: string, customDataUrl?: string): Promise<void> {
    this.settings.wallpaperKey = key;
    this.settings.wallpaperCustomUrl = customDataUrl;
    if (customDataUrl) {
      await this.ensureTextureLoaded(key, customDataUrl);
    }
    this.layoutRoomBackdrop();
    this.audio.playSfx('swap');
    this.emitStateChange();
  }

  public async setFloor(key: string, customDataUrl?: string): Promise<void> {
    this.settings.floorKey = key;
    this.settings.floorCustomUrl = customDataUrl;
    if (customDataUrl) {
      await this.ensureTextureLoaded(key, customDataUrl);
    }
    this.layoutRoomBackdrop();
    this.audio.playSfx('swap');
    this.emitStateChange();
  }

  public updateSettings(patch: Partial<RoomSettings>): void {
    this.settings = { ...this.settings, ...patch };
    if (typeof patch.muted === 'boolean') {
      this.audio.setMuted(patch.muted);
    }
    this.emitStateChange();
  }

  private createSpriteEntry(item: RoomItemData, phase = 0): SpriteEntry {
    let texKey = this.textures.exists(item.textureKey) ? item.textureKey : 'char_body_chibi';
    if (item.slot === 'face' && !this.textures.exists(item.textureKey) && item.expressions) {
      const firstValid = Object.values(item.expressions).find(
        (ex) => ex && this.textures.exists(ex.textureKey)
      );
      if (firstValid) {
        texKey = firstValid.textureKey;
      }
    }
    const sprite = this.add.image(0, 0, texKey);
    sprite.setDepth(item.depth);
    sprite.setFlipX(item.flipX);
    const usePixelPerfect = item.slot !== 'eyes' && item.slot !== 'accessory';
    sprite.setInteractive(
      usePixelPerfect
        ? { useHandCursor: true, pixelPerfect: true, alphaTolerance: 8 }
        : { useHandCursor: true, pixelPerfect: false }
    );
    sprite.setData('itemId', item.id);

    const initialTarget =
      item.motion.type === 'wander'
        ? this.pickWanderTarget(item.x, item.y, item.motion.range)
        : { x: item.x, y: item.y };

    const entry: SpriteEntry = {
      data: item,
      sprite,
      phase,
      reactScaleBoost: 0,
      reactTimer: 0,
      spinAngle: 0,
      wanderTargetX: initialTarget.x,
      wanderTargetY: initialTarget.y,
      wanderPauseTimer: 0,
      isWanderingMove: false,
      walkFlip: false,
    };
    this.spriteMap.set(item.id, entry);
    return entry;
  }

  private createStickerEntry(st: StickerData): StickerEntry {
    const textObj = this.add
      .text(0, 0, st.emoji, {
        fontSize: '48px',
        fontFamily: 'sans-serif',
      })
      .setOrigin(0.5)
      .setDepth(8500)
      .setInteractive({ useHandCursor: true });
    textObj.setData('stickerId', st.id);

    const entry: StickerEntry = { data: st, textObj };
    this.stickerMap.set(st.id, entry);
    return entry;
  }

  public addPresetItem(preset: PresetAsset): void {
    const slot: PartSlot = preset.slot ?? 'furniture';
    const maxDepth = this.items.reduce((m, it) => Math.max(m, it.depth), 20);
    const jitterX = (Math.random() - 0.5) * 0.08;
    const jitterY = (Math.random() - 0.5) * 0.06;

    const isCharPart =
      slot === 'body' || slot === 'face' || slot === 'eyes' || slot === 'hair' || slot === 'accessory';
    const newItem: RoomItemData = {
      id: `item-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      label: getPresetLabel(preset.key, preset.label),
      slot,
      textureKey: preset.key,
      x: Phaser.Math.Clamp(0.45 + jitterX, 0.12, 0.88),
      y: Phaser.Math.Clamp(
        slot === 'furniture' || slot === 'food' || slot === 'charger' ? 0.68 + jitterY : 0.52 + jitterY,
        0.18,
        0.88
      ),
      depth: maxDepth + 2,
      scale: preset.defaultScale ?? 0.42,
      flipX: false,
      groupTag: isCharPart ? 'character' : undefined,
      motion: {
        type: isCharPart ? 'bob' : slot === 'charger' ? 'bob' : 'none',
        speed: slot === 'charger' ? 0.9 : 1.0,
        range: isCharPart ? 4 : slot === 'charger' ? 2 : 6,
      },
      care: {
        pettable: isCharPart || preset.key === 'furn_plant',
        feedable: slot === 'body' || slot === 'face' || slot === 'eyes' || slot === 'hair',
        isFood: slot === 'food',
        chargeable: slot === 'body' || slot === 'face' || slot === 'eyes' || slot === 'hair',
        isCharger: slot === 'charger',
      },
    };

    this.items.push(newItem);
    this.createSpriteEntry(newItem, Math.random() * Math.PI * 2);
    this.selectedId = newItem.id;
    this.refreshAllTransforms();
    this.audio.playSfx('place');
    this.spawnFloatingEmojis(newItem.x, newItem.y, ['✨'], 2);
    this.emitStateChange();
  }

  public async addCustomItem(label: string, slot: PartSlot, dataUrl: string): Promise<void> {
    if (slot === 'face') {
      await this.setFaceExpression('normal', dataUrl, label);
      return;
    }
    if (slot === 'part') {
      await this.addPartLayer(label, dataUrl);
      return;
    }

    const texKey = `custom_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    await this.ensureTextureLoaded(texKey, dataUrl);

    // Treat 'custom' the same as 'body' (full character replacement)
    const effectiveSlot: PartSlot = slot === 'custom' ? 'body' : slot;
    const isCharBodyImport = effectiveSlot === 'body';

    let inheritedX = 0.44;
    let inheritedY = effectiveSlot === 'eyes' || effectiveSlot === 'hair' ? 0.50 : 0.60;
    let inheritedDepth: number | null = null;

    if (isCharBodyImport) {
      // Remove the original/existing character parts so the imported PNG replaces them cleanly
      const toRemove = this.items.filter(
        (it) =>
          it.groupTag === 'character' ||
          it.slot === 'body' ||
          it.slot === 'face' ||
          (!it.customDataUrl && (it.slot === 'eyes' || it.slot === 'hair' || it.slot === 'accessory'))
      );
      const oldBody = toRemove.find((it) => it.slot === 'body');
      if (oldBody) {
        inheritedX = oldBody.x;
        inheritedY = oldBody.y;
      }
      for (const old of toRemove) {
        const oldEntry = this.spriteMap.get(old.id);
        if (oldEntry) {
          oldEntry.sprite.destroy();
          this.spriteMap.delete(old.id);
        }
      }
      const removeSet = new Set(toRemove.map((it) => it.id));
      this.items = this.items.filter((it) => !removeSet.has(it.id));
    } else if (effectiveSlot === 'eyes' || effectiveSlot === 'hair') {
      // Replace existing matching facial/hair slot so parts don't double up
      const existingSlot =
        this.items.find((it) => it.groupTag === 'character' && it.slot === effectiveSlot) ??
        this.items.find((it) => it.slot === effectiveSlot);
      if (existingSlot) {
        inheritedX = existingSlot.x;
        inheritedY = existingSlot.y;
        inheritedDepth = existingSlot.depth;
        const oldEntry = this.spriteMap.get(existingSlot.id);
        if (oldEntry) {
          oldEntry.sprite.destroy();
          this.spriteMap.delete(existingSlot.id);
        }
        this.items = this.items.filter((it) => it.id !== existingSlot.id);
      } else {
        const body = this.items.find((it) => it.slot === 'body');
        if (body) {
          inheritedX = body.x;
          inheritedY = effectiveSlot === 'eyes' ? body.y - 0.055 : body.y - 0.06;
        }
      }
    } else if (effectiveSlot === 'accessory') {
      const body = this.items.find((it) => it.slot === 'body');
      if (body) {
        inheritedX = body.x;
        inheritedY = Math.max(0.18, body.y - 0.14);
      }
    } else {
      inheritedX = 0.48;
      inheritedY = 0.68;
    }

    const maxDepth = this.items.reduce((m, it) => Math.max(m, it.depth), 20);

    // Compute nice auto-scale so huge custom PNGs fit cleanly in the room
    const tex = this.textures.get(texKey).getSourceImage() as HTMLImageElement;
    const maxDim = Math.max(tex?.width || 256, tex?.height || 256);
    const autoScale = Phaser.Math.Clamp(200 / maxDim, 0.18, 0.85);
    const isCharPart =
      effectiveSlot === 'body' ||
      effectiveSlot === 'eyes' ||
      effectiveSlot === 'hair' ||
      effectiveSlot === 'accessory';

    const newItem: RoomItemData = {
      id: `item-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      label: label || t().customCharDefault,
      slot: effectiveSlot,
      textureKey: texKey,
      customDataUrl: dataUrl,
      x: inheritedX,
      y: inheritedY,
      depth: inheritedDepth ?? Math.max(30, maxDepth + 2),
      scale: Number(autoScale.toFixed(2)),
      flipX: false,
      groupTag: isCharPart ? 'character' : undefined,
      motion: isCharBodyImport
        ? { type: 'wander', speed: 1.0, range: 10 }
        : isCharPart
        ? { type: 'bob', speed: 1.0, range: 4 }
        : effectiveSlot === 'food' || effectiveSlot === 'charger'
        ? { type: 'bob', speed: 0.9, range: 2 }
        : { type: 'none', speed: 1.0, range: 6 },
      care: {
        pettable: isCharPart,
        feedable: effectiveSlot === 'body' || effectiveSlot === 'eyes' || effectiveSlot === 'hair',
        isFood: effectiveSlot === 'food',
        chargeable: effectiveSlot === 'body' || effectiveSlot === 'eyes' || effectiveSlot === 'hair',
        isCharger: effectiveSlot === 'charger',
      },
    };

    this.items.push(newItem);
    const entry = this.createSpriteEntry(newItem, Math.random() * Math.PI * 2);
    if (newItem.motion.type === 'wander') {
      const target = this.pickWanderTarget(newItem.x, newItem.y, newItem.motion.range);
      entry.wanderTargetX = target.x;
      entry.wanderTargetY = target.y;
      entry.wanderPauseTimer = 0;
    }

    this.selectedId = newItem.id;
    this.refreshAllTransforms();
    this.audio.playSfx('place');
    this.spawnFloatingEmojis(newItem.x, newItem.y, ['✨', '🎀', '♪'], 3);
    this.emitStateChange();
  }

  public getFaceLayerItem(): RoomItemData | null {
    return this.items.find((it) => it.slot === 'face') ?? null;
  }

  public getCharacterBodyItem(): RoomItemData | null {
    return (
      this.items.find((it) => it.groupTag === 'character' && it.slot === 'body') ??
      this.items.find((it) => it.slot === 'body') ??
      this.items.find((it) => it.groupTag === 'character' && it.slot === 'part') ??
      this.items.find((it) => it.slot === 'part') ??
      this.items.find((it) => it.groupTag === 'character' && it.slot === 'face') ??
      this.items.find((it) => it.slot === 'face') ??
      this.items.find((it) => it.groupTag === 'character') ??
      null
    );
  }

  public getCharacterAnchorItem(): RoomItemData | null {
    return this.getCharacterBodyItem();
  }

  public getCharacterLayers(): RoomItemData[] {
    return [...this.items].filter((it) => this.isCharacterItem(it)).sort((a, b) => b.depth - a.depth);
  }

  public hasCustomCharacterParts(): boolean {
    return this.items.some(
      (it) =>
        this.isCharacterItem(it) &&
        (it.slot === 'part' || Boolean(it.customDataUrl) || Boolean(it.expressions))
    );
  }

  public hasPresetCharacterEyes(): boolean {
    return this.items.some((it) => it.slot === 'eyes' && !it.customDataUrl);
  }

  private removeBuiltInCharacterParts(): {
    x: number;
    y: number;
    motion: RoomItemData['motion'];
    flipX: boolean;
  } {
    const builtIns = this.items.filter(
      (it) =>
        this.isCharacterItem(it) &&
        !it.customDataUrl &&
        !it.expressions &&
        it.slot !== 'part'
    );
    const oldBody = builtIns.find((it) => it.slot === 'body');
    const inherited = {
      x: oldBody?.x ?? 0.44,
      y: oldBody?.y ?? 0.56,
      motion: oldBody ? { ...oldBody.motion } : { type: 'bob' as const, speed: 1.0, range: 4 },
      flipX: oldBody?.flipX ?? false,
    };

    if (builtIns.length > 0) {
      for (const old of builtIns) {
        const oldEntry = this.spriteMap.get(old.id);
        if (oldEntry) {
          oldEntry.sprite.destroy();
          this.spriteMap.delete(old.id);
        }
      }
      const removeSet = new Set(builtIns.map((it) => it.id));
      this.items = this.items.filter((it) => !removeSet.has(it.id));
    }
    return inherited;
  }

  private getItemSourceDimensions(item: RoomItemData): { width: number; height: number } {
    const texKey =
      item.expressions?.normal?.textureKey ??
      (item.expressions
        ? Object.values(item.expressions).find((ex) => ex && this.textures.exists(ex.textureKey))?.textureKey
        : undefined) ??
      item.textureKey;
    if (!texKey || !this.textures.exists(texKey)) {
      return { width: 0, height: 0 };
    }
    const img = this.textures.get(texKey).getSourceImage() as HTMLImageElement | HTMLCanvasElement;
    return { width: img?.width || 0, height: img?.height || 0 };
  }

  private computeLayerPlacement(
    texKey: string,
    excludeId?: string,
    fallbackPos?: { x: number; y: number; flipX?: boolean }
  ): { x: number; y: number; scale: number; flipX: boolean; sameCanvas: boolean } {
    const newImg = this.textures.exists(texKey)
      ? (this.textures.get(texKey).getSourceImage() as HTMLImageElement | HTMLCanvasElement)
      : undefined;
    const fw = newImg?.width || 256;
    const fh = newImg?.height || 256;

    const candidates = this.items.filter(
      (it) =>
        it.id !== excludeId &&
        this.isCharacterItem(it) &&
        (Boolean(it.customDataUrl) || Boolean(it.expressions))
    );
    const anchor = this.getCharacterAnchorItem();
    const ref =
      (anchor && anchor.id !== excludeId && (anchor.customDataUrl || anchor.expressions)
        ? anchor
        : undefined) ?? candidates[0];

    if (ref) {
      const refDim = this.getItemSourceDimensions(ref);
      const sameCanvas =
        refDim.width > 0 &&
        refDim.height > 0 &&
        Math.abs(fw - refDim.width) <= 8 &&
        Math.abs(fh - refDim.height) <= 8;

      if (sameCanvas) {
        return {
          x: ref.x,
          y: ref.y,
          scale: ref.scale,
          flipX: ref.flipX,
          sameCanvas: true,
        };
      }
      const autoScale = Number(Phaser.Math.Clamp(220 / Math.max(fw, fh), 0.18, 0.85).toFixed(2));
      return {
        x: ref.x,
        y: ref.y,
        scale: autoScale,
        flipX: ref.flipX,
        sameCanvas: false,
      };
    }

    const autoScale = Number(Phaser.Math.Clamp(220 / Math.max(fw, fh), 0.18, 0.85).toFixed(2));
    return {
      x: fallbackPos?.x ?? 0.44,
      y: fallbackPos?.y ?? 0.56,
      scale: autoScale,
      flipX: fallbackPos?.flipX ?? false,
      sameCanvas: false,
    };
  }

  public async addPartLayer(label: string, dataUrl?: string, silent = false): Promise<RoomItemData> {
    const inherited = this.removeBuiltInCharacterParts();
    const existingAnchor = this.getCharacterAnchorItem();

    let texKey = '';
    let placement = {
      x: existingAnchor?.x ?? inherited.x,
      y: existingAnchor?.y ?? inherited.y,
      scale: existingAnchor?.scale ?? 0.45,
      flipX: existingAnchor?.flipX ?? inherited.flipX,
      sameCanvas: true,
    };

    if (dataUrl) {
      texKey = `part_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
      await this.ensureTextureLoaded(texKey, dataUrl);
      placement = this.computeLayerPlacement(texKey, undefined, {
        x: existingAnchor?.x ?? inherited.x,
        y: existingAnchor?.y ?? inherited.y,
        flipX: existingAnchor?.flipX ?? inherited.flipX,
      });
    }

    const maxCharDepth = this.items
      .filter((it) => this.isCharacterItem(it))
      .reduce((m, it) => Math.max(m, it.depth), 28);

    const isFirstAnchor = !existingAnchor;
    const anchorMotion = isFirstAnchor
      ? inherited.motion.type === 'wander'
        ? { ...inherited.motion }
        : { type: 'bob' as const, speed: 1.0, range: 4 }
      : { type: 'none' as const, speed: 1.0, range: 4 };

    const cleanLabel =
      label.trim().slice(0, 24) ||
      formatMsg(t().partNumberedDefault, { n: this.getCharacterLayers().length + 1 });
    const newItem: RoomItemData = {
      id: `part-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      label: cleanLabel,
      slot: 'part',
      textureKey: texKey,
      customDataUrl: dataUrl,
      visible: true,
      x: placement.x,
      y: placement.y,
      depth: maxCharDepth + 2,
      scale: placement.scale,
      flipX: placement.flipX,
      groupTag: 'character',
      motion: anchorMotion,
      care: {
        pettable: true,
        feedable: true,
        isFood: false,
        chargeable: true,
        isCharger: false,
      },
    };

    this.items.push(newItem);
    const entry = this.createSpriteEntry(newItem, 0);
    if (newItem.motion.type === 'wander') {
      const target = this.pickWanderTarget(newItem.x, newItem.y, newItem.motion.range);
      entry.wanderTargetX = target.x;
      entry.wanderTargetY = target.y;
      entry.wanderPauseTimer = 0;
    }

    this.selectedId = newItem.id;
    this.refreshAllTransforms();
    if (!silent) {
      this.audio.playSfx('place');
      if (dataUrl) {
        this.spawnFloatingEmojis(newItem.x, newItem.y, ['✨', '🎀', '♪'], 3);
      }
      this.emitStateChange();
    }
    return newItem;
  }

  public async addPartLayersBatch(entries: Array<{ label: string; dataUrl: string }>): Promise<number> {
    if (entries.length === 0) return 0;
    let lastItem: RoomItemData | null = null;
    for (const item of entries) {
      lastItem = await this.addPartLayer(item.label, item.dataUrl, true);
    }
    if (lastItem) {
      this.audio.playSfx('place');
      this.spawnFloatingEmojis(lastItem.x, lastItem.y, ['✨', '🎀', '♪'], 4);
      this.showSpeechBubble(
        formatMsg(t().bubbleAddedParts, { n: entries.length }),
        lastItem.x,
        lastItem.y - 0.16
      );
      this.emitStateChange();
    }
    return entries.length;
  }

  public async replacePartLayerImage(id: string, dataUrl: string, newLabel?: string): Promise<void> {
    const item = this.items.find((it) => it.id === id);
    if (!item) return;

    if (item.slot === 'face') {
      await this.setFaceExpression('normal', dataUrl, newLabel || item.label);
      return;
    }

    const hadImage = Boolean(item.customDataUrl);
    const texKey = `part_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    await this.ensureTextureLoaded(texKey, dataUrl);

    if (!hadImage) {
      const placement = this.computeLayerPlacement(texKey, item.id, {
        x: item.x,
        y: item.y,
        flipX: item.flipX,
      });
      item.x = placement.x;
      item.y = placement.y;
      item.scale = placement.scale;
      item.flipX = placement.flipX;
    }

    item.textureKey = texKey;
    item.customDataUrl = dataUrl;
    item.visible = true;
    if (newLabel && newLabel.trim()) {
      item.label = newLabel.trim().slice(0, 24);
    }

    const entry = this.spriteMap.get(id);
    if (entry) {
      entry.sprite.setTexture(texKey);
      entry.sprite.setInteractive({ useHandCursor: true, pixelPerfect: true, alphaTolerance: 8 });
      entry.reactTimer = 0.25;
      entry.reactScaleBoost = 0.08;
    }

    this.selectedId = item.id;
    this.refreshAllTransforms();
    this.audio.playSfx('swap');
    this.spawnFloatingEmojis(item.x, item.y - 0.04, ['✨', '♪'], 2);
    this.emitStateChange();
  }

  public clearPartLayerImage(id: string): void {
    const item = this.items.find((it) => it.id === id);
    if (!item || item.slot !== 'part') return;
    item.customDataUrl = undefined;
    item.textureKey = '';
    this.refreshAllTransforms();
    this.audio.playSfx('click');
    this.emitStateChange();
  }

  public renameItem(id: string, newLabel: string): void {
    const item = this.items.find((it) => it.id === id);
    const trimmed = newLabel.trim();
    if (!item || !trimmed) return;
    item.label = trimmed.slice(0, 24);
    this.emitStateChange();
  }

  public toggleItemVisibility(id: string): boolean {
    const item = this.items.find((it) => it.id === id);
    if (!item) return true;
    const nextVisible = item.visible === false;
    item.visible = nextVisible;
    this.refreshAllTransforms();
    this.audio.playSfx('click');
    this.emitStateChange();
    return nextVisible;
  }

  public swapCharacterLayerOrder(id: string, dir: 'up' | 'down'): void {
    const sorted = this.items.filter((it) => this.isCharacterItem(it)).sort((a, b) => a.depth - b.depth);
    const idx = sorted.findIndex((it) => it.id === id);
    if (idx === -1) return;

    const targetIdx = dir === 'up' ? idx + 1 : idx - 1;
    if (targetIdx < 0 || targetIdx >= sorted.length) return;

    const depths = sorted.map((it) => it.depth);
    for (let i = 1; i < depths.length; i++) {
      if (depths[i] <= depths[i - 1]) {
        depths[i] = depths[i - 1] + 1;
      }
    }

    const tmp = sorted[idx];
    sorted[idx] = sorted[targetIdx];
    sorted[targetIdx] = tmp;

    sorted.forEach((it, i) => {
      it.depth = depths[i];
      const entry = this.spriteMap.get(it.id);
      if (entry) entry.sprite.setDepth(it.depth);
    });

    this.audio.playSfx('click');
    this.emitStateChange();
  }

  public nudgeItem(id: string, dx: number, dy: number): void {
    const item = this.items.find((it) => it.id === id);
    if (!item) return;
    const vp = this.getViewportNormBounds();
    item.x = Phaser.Math.Clamp(item.x + dx, vp.minX, vp.maxX);
    item.y = Phaser.Math.Clamp(item.y + dy, vp.minY, vp.maxY);
    this.refreshAllTransforms();
    this.emitStateChange();
  }

  public alignPartToAnchor(id: string): void {
    const item = this.items.find((it) => it.id === id);
    const anchor = this.getCharacterAnchorItem();
    if (!item || !anchor || item.id === anchor.id) return;

    item.x = anchor.x;
    item.y = anchor.y;
    item.flipX = anchor.flipX;

    const itemDim = this.getItemSourceDimensions(item);
    const anchorDim = this.getItemSourceDimensions(anchor);
    if (
      itemDim.width > 0 &&
      anchorDim.width > 0 &&
      Math.abs(itemDim.width - anchorDim.width) <= 8 &&
      Math.abs(itemDim.height - anchorDim.height) <= 8
    ) {
      item.scale = anchor.scale;
    }

    this.refreshAllTransforms();
    this.audio.playSfx('swap');
    this.emitStateChange();
  }

  public scaleCharacterGroup(newScale: number): void {
    const anchor = this.getCharacterAnchorItem();
    if (!anchor) return;
    const oldScale = anchor.scale || 0.4;
    const clamped = Phaser.Math.Clamp(newScale, 0.12, 1.8);
    const ratio = oldScale > 0 ? clamped / oldScale : 1;
    anchor.scale = clamped;
    for (const other of this.items) {
      if (other.id !== anchor.id && other.groupTag === 'character') {
        other.scale = Number(Phaser.Math.Clamp(other.scale * ratio, 0.1, 2.0).toFixed(3));
        other.x = anchor.x + (other.x - anchor.x) * ratio;
        other.y = anchor.y + (other.y - anchor.y) * ratio;
      }
    }
    this.refreshAllTransforms();
    this.emitStateChange();
  }

  public isCharacterWalking(): boolean {
    if (this.isTapWalking) return true;
    const body = this.getCharacterAnchorItem();
    if (body) {
      const entry = this.spriteMap.get(body.id);
      if (entry) return entry.isWanderingMove;
    }
    for (const entry of this.spriteMap.values()) {
      if (entry.data.groupTag === 'character' && entry.isWanderingMove) {
        return true;
      }
    }
    return false;
  }

  public getCharacterWalkFlip(): boolean {
    const body = this.getCharacterAnchorItem();
    if (body) {
      const entry = this.spriteMap.get(body.id);
      if (entry) return entry.walkFlip;
    }
    return false;
  }

  public getTapWalkTarget(): { x: number; y: number } | null {
    if (!this.tapWalkTarget) return null;
    return {
      x: Number(this.tapWalkTarget.x.toFixed(4)),
      y: Number(this.tapWalkTarget.y.toFixed(4)),
    };
  }

  public isFeedingActive(): boolean {
    for (const fs of this.activeFoodState.values()) {
      if (fs.phase === 'eating') return true;
    }
    return false;
  }

  public getFoodDebugInfo(): Array<{
    id: string;
    x: number;
    y: number;
    depth: number;
    spriteDepth: number;
    visible: boolean;
  }> {
    return this.items
      .filter((it) => it.care.isFood)
      .map((it) => {
        const entry = this.spriteMap.get(it.id);
        return {
          id: it.id,
          x: Number(it.x.toFixed(4)),
          y: Number(it.y.toFixed(4)),
          depth: it.depth,
          spriteDepth: entry?.sprite.depth ?? it.depth,
          visible: entry?.sprite.visible ?? it.visible !== false,
        };
      });
  }

  private getFloorNormBounds(): { minX: number; maxX: number; minY: number; maxY: number } {
    const { w, h, wallH, dpr } = this.getRoomMetrics();
    const padX = Math.min(40 * dpr, Math.max(16 * dpr, w * 0.05));
    const padTop = 8 * dpr;
    const padBottom = Math.min(28 * dpr, Math.max(14 * dpr, h * 0.03));
    const topLeft = this.screenToNorm(padX, wallH + padTop);
    const botRight = this.screenToNorm(w - padX, h - padBottom);
    return {
      minX: Math.min(topLeft.x, botRight.x),
      maxX: Math.max(topLeft.x, botRight.x),
      minY: Math.min(topLeft.y, botRight.y),
      maxY: Math.max(topLeft.y, botRight.y),
    };
  }

  private spawnFloorTapIndicator(normX: number, normY: number): void {
    const { dpr } = this.getRoomMetrics();
    const pos = this.normToScreen(normX, normY);
    const ring = this.add.graphics().setDepth(3);
    ring.lineStyle(3 * dpr, 0xf48fb1, 0.85);
    ring.strokeCircle(0, 0, 12 * dpr);
    ring.fillStyle(0xffffff, 0.35);
    ring.fillCircle(0, 0, 8 * dpr);
    ring.setPosition(pos.x, pos.y);
    ring.setScale(0.6);

    this.tweens.add({
      targets: ring,
      scaleX: 1.65,
      scaleY: 1.15,
      alpha: 0,
      duration: 420,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });
  }

  public walkCharacterToScreenPoint(sx: number, sy: number): boolean {
    const anchor = this.getCharacterAnchorItem() ?? this.getFaceLayerItem();
    if (!anchor) return false;
    const { wallH } = this.getRoomMetrics();
    if (sy < wallH) return false;

    const norm = this.screenToNorm(sx, sy);
    const bounds = this.getFloorNormBounds();
    const targetX = Phaser.Math.Clamp(norm.x, bounds.minX, bounds.maxX);
    const targetY = Phaser.Math.Clamp(norm.y, bounds.minY, bounds.maxY);

    this.tapWalkTarget = { x: targetX, y: targetY };
    const anchorEntry = this.spriteMap.get(anchor.id);
    const dist = Math.hypot(targetX - anchor.x, targetY - anchor.y);
    if (anchorEntry) {
      const dx = targetX - anchor.x;
      if (dx < -0.004) {
        anchorEntry.walkFlip = true;
      } else if (dx > 0.004) {
        anchorEntry.walkFlip = false;
      }
      anchorEntry.wanderPauseTimer = 0;
      if (dist >= 0.01) {
        this.isTapWalking = true;
        anchorEntry.isWanderingMove = true;
      }
    }

    this.spawnFloorTapIndicator(targetX, targetY);
    this.audio.playSfx('click');
    this.refreshAllTransforms();
    this.emitStateChange();
    return true;
  }

  private isCharacterItem(item: RoomItemData): boolean {
    return (
      item.groupTag === 'character' ||
      item.slot === 'body' ||
      item.slot === 'face' ||
      item.slot === 'eyes' ||
      item.slot === 'hair' ||
      item.slot === 'accessory' ||
      item.slot === 'part'
    );
  }

  public getCharacterEyesItem(): RoomItemData | null {
    return (
      this.items.find((it) => it.groupTag === 'character' && it.slot === 'eyes') ??
      this.items.find((it) => it.slot === 'eyes') ??
      null
    );
  }

  public getActiveEyeTexture(): string | null {
    const eyes = this.getCharacterEyesItem();
    if (!eyes) return null;
    const entry = this.spriteMap.get(eyes.id);
    return entry?.sprite.texture?.key ?? eyes.textureKey;
  }

  public getActiveFaceTexture(): string | null {
    const face = this.getFaceLayerItem();
    if (!face) return null;
    const entry = this.spriteMap.get(face.id);
    if (!entry) return null;
    return entry.sprite.visible ? entry.sprite.texture?.key ?? null : null;
  }

  private pauseCharacterWanderBriefly(seconds: number): void {
    this.tapWalkTarget = null;
    this.isTapWalking = false;
    const body = this.getCharacterAnchorItem();
    if (body) {
      const entry = this.spriteMap.get(body.id);
      if (entry && entry.data.motion.type === 'wander') {
        entry.wanderPauseTimer = Math.max(entry.wanderPauseTimer, seconds);
        entry.isWanderingMove = false;
      } else if (entry) {
        entry.isWanderingMove = false;
      }
    }
    for (const entry of this.spriteMap.values()) {
      if (entry.data.groupTag === 'character' && entry.data.motion.type === 'wander') {
        entry.wanderPauseTimer = Math.max(entry.wanderPauseTimer, seconds);
        entry.isWanderingMove = false;
      }
    }
  }

  private resolvePresetEyeTexture(baseKey: string, state: ActiveExpressionState): string {
    if (state === 'charge') {
      return baseKey === 'eyes_sparkle' ? 'eyes_wink' : 'eyes_sparkle';
    }
    if (state === 'happy' || state === 'eat') {
      return baseKey === 'eyes_wink' ? 'eyes_cat' : 'eyes_wink';
    }
    if (state === 'tap') {
      return baseKey === 'eyes_cat' ? 'eyes_wink' : 'eyes_cat';
    }
    return baseKey;
  }

  private getDesiredCharacterState(): ActiveExpressionState | null {
    if (this.mode === 'photo' && this.photoExpressionOverride) {
      return this.photoExpressionOverride;
    }
    if (this.activeExpression && this.activeExpressionTimer > 0) {
      return this.activeExpression;
    }
    if (this.isCharacterWalking()) {
      return 'walk';
    }
    return 'normal';
  }

  public getDesiredExpression(faceItem: RoomItemData): ExpressionType | null {
    const exprs = faceItem.expressions;
    if (!exprs) {
      return faceItem.customDataUrl ? 'normal' : null;
    }
    if (this.mode === 'photo' && this.photoExpressionOverride) {
      if (exprs[this.photoExpressionOverride]) return this.photoExpressionOverride;
    }
    if (this.activeExpression && this.activeExpressionTimer > 0) {
      if (this.activeExpression === 'tap') {
        if (exprs.happy) return 'happy';
        if (exprs.eat) return 'eat';
        if (exprs.charge) return 'charge';
        if (exprs.walk) return 'walk';
        if (exprs.normal) return 'normal';
      } else if (exprs[this.activeExpression]) {
        return this.activeExpression;
      } else if (this.activeExpression === 'charge' && exprs.happy) {
        return 'happy';
      } else if (this.activeExpression === 'eat' && exprs.happy) {
        return 'happy';
      } else if (this.activeExpression === 'happy' && exprs.eat) {
        return 'eat';
      }
    }
    if (this.isCharacterWalking() && exprs.walk) {
      return 'walk';
    }
    if (exprs.normal) {
      return 'normal';
    }
    return null;
  }

  public getCurrentExpression(): ExpressionType | 'none' {
    const face = this.getFaceLayerItem();
    if (face) {
      return this.getDesiredExpression(face) ?? 'none';
    }
    const eyes = this.getCharacterEyesItem();
    const body = this.getCharacterAnchorItem();
    if (!eyes && !body) return 'none';

    const state = this.getDesiredCharacterState();
    if (!state) return 'none';
    return state === 'tap' ? 'happy' : state;
  }

  public getPhotoExpression(): ExpressionType | null {
    return this.photoExpressionOverride;
  }

  public setPhotoExpression(expr: ExpressionType | null): void {
    this.photoExpressionOverride = expr;
    this.refreshAllTransforms();
    this.audio.playSfx('swap');
    this.emitStateChange();
  }

  public triggerExpressionPreview(expr: ExpressionType, duration = 1.6): void {
    this.activeExpression = expr;
    this.activeExpressionTimer = duration;
    this.refreshAllTransforms();
    this.emitStateChange();
  }

  public toggleCharacterWander(): boolean {
    const target = this.getCharacterAnchorItem() ?? this.getFaceLayerItem();
    if (!target) return false;
    const isNowWander = target.motion.type !== 'wander';
    if (isNowWander) {
      target.motion = {
        ...target.motion,
        type: 'wander',
        range: Math.max(10, target.motion.range || 10),
      };
      const entry = this.spriteMap.get(target.id);
      if (entry) {
        const next = this.pickWanderTarget(target.x, target.y, target.motion.range);
        entry.wanderTargetX = next.x;
        entry.wanderTargetY = next.y;
        entry.wanderPauseTimer = 0;
      }
    } else {
      target.motion = {
        ...target.motion,
        type: 'bob',
        range: Math.min(8, target.motion.range || 4),
      };
      const entry = this.spriteMap.get(target.id);
      if (entry) {
        entry.isWanderingMove = false;
      }
    }
    this.audio.playSfx('click');
    this.refreshAllTransforms();
    this.emitStateChange();
    return isNowWander;
  }

  public async setFaceExpression(exprType: ExpressionType, dataUrl: string, label?: string): Promise<void> {
    const texKey = `face_${exprType}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    await this.ensureTextureLoaded(texKey, dataUrl);

    let faceItem = this.getFaceLayerItem();
    const anchor = this.getCharacterAnchorItem();

    if (!faceItem) {
      // Remove non-custom preset eyes so they don't overlap a full-face PNG overlay
      const presetEyes = this.items.filter((it) => it.slot === 'eyes' && !it.customDataUrl);
      for (const old of presetEyes) {
        const oldEntry = this.spriteMap.get(old.id);
        if (oldEntry) {
          oldEntry.sprite.destroy();
          this.spriteMap.delete(old.id);
        }
      }
      if (presetEyes.length > 0) {
        const rmSet = new Set(presetEyes.map((e) => e.id));
        this.items = this.items.filter((it) => !rmSet.has(it.id));
      }

      const faceImg = this.textures.get(texKey).getSourceImage() as HTMLImageElement | HTMLCanvasElement;
      const fw = faceImg?.width || 256;
      const fh = faceImg?.height || 256;

      let x = 0.44;
      let y = 0.54;
      let scale = Number(Phaser.Math.Clamp(180 / Math.max(fw, fh), 0.18, 0.85).toFixed(2));
      let depth = this.items.reduce((m, it) => Math.max(m, it.depth), 20) + 2;
      let flipX = false;

      if (anchor) {
        const anchorDim = this.getItemSourceDimensions(anchor);
        const sameCanvas =
          anchorDim.width > 0 &&
          anchorDim.height > 0 &&
          Math.abs(fw - anchorDim.width) <= 8 &&
          Math.abs(fh - anchorDim.height) <= 8;

        if (sameCanvas) {
          x = anchor.x;
          y = anchor.y;
          scale = anchor.scale;
        } else {
          x = anchor.x;
          const offsetY = anchor.customDataUrl ? -0.045 : -0.008;
          y = Math.max(0.16, anchor.y + offsetY);
          scale = Number(Phaser.Math.Clamp(140 / Math.max(fw, fh), 0.16, 0.85).toFixed(2));
        }
        const hasCustomParts = this.items.some((it) => it.slot === 'part');
        const maxCharDepth = this.items
          .filter((it) => this.isCharacterItem(it))
          .reduce((m, it) => Math.max(m, it.depth), anchor.depth);
        depth = hasCustomParts ? maxCharDepth + 2 : anchor.depth + 1;
        flipX = anchor.flipX;
      }

      faceItem = {
        id: `char-face-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        label: t().faceLayerDefaultName,
        slot: 'face',
        textureKey: texKey,
        customDataUrl: exprType === 'normal' ? dataUrl : undefined,
        visible: true,
        x,
        y,
        depth,
        scale,
        flipX,
        groupTag: 'character',
        motion: { type: 'none', speed: 1.0, range: 4 },
        care: { pettable: true, feedable: true, isFood: false, chargeable: true, isCharger: false },
        expressions: {
          [exprType]: { textureKey: texKey, customDataUrl: dataUrl, label: label || exprType },
        },
      };

      this.items.push(faceItem);
      this.createSpriteEntry(faceItem, 0);
    } else {
      faceItem.expressions = {
        ...(faceItem.expressions || {}),
        [exprType]: { textureKey: texKey, customDataUrl: dataUrl, label: label || exprType },
      };
      if (exprType === 'normal') {
        faceItem.textureKey = texKey;
        faceItem.customDataUrl = dataUrl;
      }
      faceItem.visible = true;
    }

    // If user uploaded a walking expression and character anchor is on default bob/none, start wandering so they see it immediately
    if (exprType === 'walk' && anchor && (anchor.motion.type === 'bob' || anchor.motion.type === 'none')) {
      anchor.motion = { ...anchor.motion, type: 'wander', range: Math.max(10, anchor.motion.range || 10) };
      const anchorEntry = this.spriteMap.get(anchor.id);
      if (anchorEntry) {
        const next = this.pickWanderTarget(anchor.x, anchor.y, anchor.motion.range);
        anchorEntry.wanderTargetX = next.x;
        anchorEntry.wanderTargetY = next.y;
        anchorEntry.wanderPauseTimer = 0;
      }
    }

    this.activeExpression = exprType;
    this.activeExpressionTimer = 1.6;
    this.audio.playSfx('place');
    this.spawnFloatingEmojis(faceItem.x, faceItem.y - 0.05, ['✨', '😊', '💖'], 3);
    this.refreshAllTransforms();
    this.emitStateChange();
  }

  public clearFaceExpression(exprType: ExpressionType): void {
    const faceItem = this.getFaceLayerItem();
    if (!faceItem || !faceItem.expressions) return;
    delete faceItem.expressions[exprType];
    if (exprType === 'normal') {
      faceItem.customDataUrl = undefined;
    }

    const remaining = Object.values(faceItem.expressions).filter(Boolean);
    if (remaining.length === 0) {
      this.deleteItem(faceItem.id);
      return;
    }

    if (this.activeExpression === exprType) {
      this.activeExpression = null;
      this.activeExpressionTimer = 0;
    }
    if (this.photoExpressionOverride === exprType) {
      this.photoExpressionOverride = null;
    }
    this.audio.playSfx('click');
    this.refreshAllTransforms();
    this.emitStateChange();
  }

  public flipCharacterGroup(itemId: string): void {
    const item = this.items.find((it) => it.id === itemId);
    if (!item) return;

    if (this.settings.groupMoveCharacter && item.groupTag === 'character') {
      const anchor = this.getCharacterAnchorItem();
      const pivotX = anchor ? anchor.x : item.x;
      for (const it of this.items) {
        if (it.groupTag === 'character') {
          it.flipX = !it.flipX;
          if (it.id !== anchor?.id) {
            it.x = pivotX - (it.x - pivotX);
          }
          const entry = this.spriteMap.get(it.id);
          if (entry) entry.sprite.setFlipX(it.flipX);
        }
      }
    } else {
      item.flipX = !item.flipX;
      const entry = this.spriteMap.get(item.id);
      if (entry) entry.sprite.setFlipX(item.flipX);
    }
    this.refreshAllTransforms();
    this.emitStateChange();
  }

  public scaleItemWithGroup(itemId: string, newScale: number): void {
    const item = this.items.find((it) => it.id === itemId);
    if (!item) return;
    const oldScale = item.scale || 0.4;
    const clamped = Phaser.Math.Clamp(newScale, 0.12, 1.8);
    const ratio = oldScale > 0 ? clamped / oldScale : 1;
    item.scale = clamped;

    const anchor = this.getCharacterAnchorItem();
    if (this.settings.groupMoveCharacter && item.id === anchor?.id && item.groupTag === 'character') {
      for (const other of this.items) {
        if (other.id !== item.id && other.groupTag === 'character') {
          other.scale = Number(Phaser.Math.Clamp(other.scale * ratio, 0.1, 2.0).toFixed(3));
          other.x = item.x + (other.x - item.x) * ratio;
          other.y = item.y + (other.y - item.y) * ratio;
        }
      }
    }
    this.refreshAllTransforms();
    this.emitStateChange();
  }

  public swapCharacterSlot(slot: PartSlot, preset: PresetAsset): void {
    const existing =
      this.items.find((it) => it.groupTag === 'character' && it.slot === slot) ??
      this.items.find((it) => it.slot === slot);

    if (existing) {
      existing.textureKey = preset.key;
      existing.customDataUrl = undefined;
      existing.label = getPresetLabel(preset.key, preset.label);
      existing.visible = true;
      if (preset.defaultScale) {
        existing.scale = preset.defaultScale;
      }
      const entry = this.spriteMap.get(existing.id);
      if (entry) {
        entry.sprite.setTexture(preset.key);
        entry.reactTimer = 0.25;
        entry.reactScaleBoost = 0.14;
      }
      if (slot === 'eyes') {
        this.activeExpression = null;
        this.activeExpressionTimer = 0;
      }
      this.selectedId = existing.id;
      this.refreshAllTransforms();
      this.audio.playSfx('swap');
      this.spawnFloatingEmojis(existing.x, existing.y - 0.04, ['✨', '💕'], 3);
      this.emitStateChange();
      return;
    }

    // If none exists yet, place near anchor
    const anchor = this.getCharacterAnchorItem();
    const baseX = anchor ? anchor.x : 0.44;
    const baseY = anchor ? anchor.y : 0.57;
    const offsetY = slot === 'eyes' ? -0.055 : slot === 'hair' ? -0.06 : slot === 'accessory' ? -0.165 : 0;
    const depthBase = anchor ? anchor.depth : 30;
    const depthOffset = slot === 'eyes' ? 2 : slot === 'hair' ? 4 : slot === 'accessory' ? 6 : 0;

    const newItem: RoomItemData = {
      id: `char-${slot}-${Date.now()}`,
      label: getPresetLabel(preset.key, preset.label),
      slot,
      textureKey: preset.key,
      visible: true,
      x: baseX,
      y: baseY + offsetY,
      depth: depthBase + depthOffset,
      scale: preset.defaultScale ?? 0.42,
      flipX: false,
      groupTag: 'character',
      motion: { type: 'bob', speed: 1.0, range: 4 },
      care: {
        pettable: true,
        feedable: slot !== 'accessory',
        isFood: false,
        chargeable: slot !== 'accessory',
        isCharger: false,
      },
    };
    this.items.push(newItem);
    this.createSpriteEntry(newItem, 0);
    this.selectedId = newItem.id;
    this.refreshAllTransforms();
    this.audio.playSfx('swap');
    this.emitStateChange();
  }

  public updateItem(id: string, patch: Partial<RoomItemData>): void {
    const item = this.items.find((it) => it.id === id);
    if (!item) return;
    const prevMotionType = item.motion.type;
    if (patch.motion) {
      item.motion = { ...item.motion, ...patch.motion };
    }
    if (patch.care) {
      item.care = { ...item.care, ...patch.care };
    }
    Object.assign(item, {
      ...patch,
      motion: item.motion,
      care: item.care,
    });
    const entry = this.spriteMap.get(id);
    if (entry) {
      entry.sprite.setDepth(item.depth);
      entry.sprite.setFlipX(item.flipX);
      if (item.motion.type === 'wander' && prevMotionType !== 'wander') {
        const next = this.pickWanderTarget(item.x, item.y, item.motion.range);
        entry.wanderTargetX = next.x;
        entry.wanderTargetY = next.y;
        entry.wanderPauseTimer = 0;
      }
    }
    this.refreshAllTransforms();
    this.emitStateChange();
  }

  public moveItemLayer(id: string, dir: 'up' | 'down' | 'top' | 'bottom'): void {
    const item = this.items.find((it) => it.id === id);
    if (!item) return;

    const sorted = [...this.items].sort((a, b) => a.depth - b.depth);
    const idx = sorted.findIndex((it) => it.id === id);
    if (idx === -1) return;

    if (dir === 'up' && idx < sorted.length - 1) {
      const next = sorted[idx + 1];
      const tmp = item.depth;
      item.depth = next.depth === tmp ? tmp + 1 : next.depth;
      next.depth = tmp;
    } else if (dir === 'down' && idx > 0) {
      const prev = sorted[idx - 1];
      const tmp = item.depth;
      item.depth = prev.depth === tmp ? Math.max(5, tmp - 1) : prev.depth;
      prev.depth = tmp;
    } else if (dir === 'top') {
      const maxD = sorted[sorted.length - 1].depth;
      item.depth = maxD + 2;
    } else if (dir === 'bottom') {
      const minD = sorted[0].depth;
      item.depth = Math.max(5, minD - 2);
      if (minD <= 5) {
        sorted.forEach((it, i) => {
          it.depth = it.id === id ? 5 : 8 + i * 2;
        });
      }
    }

    for (const it of this.items) {
      const entry = this.spriteMap.get(it.id);
      if (entry) entry.sprite.setDepth(it.depth);
    }
    this.audio.playSfx('click');
    this.emitStateChange();
  }

  public deleteItem(id: string): void {
    const idx = this.items.findIndex((it) => it.id === id);
    if (idx === -1) return;
    const removed = this.items[idx];
    const wasAnchor = this.getCharacterAnchorItem()?.id === id;
    const removedEntry = this.spriteMap.get(id);
    const prevWalkFlip = removedEntry?.walkFlip ?? false;

    this.activeFoodState.delete(id);
    if (wasAnchor) {
      this.tapWalkTarget = null;
      this.isTapWalking = false;
    }

    this.items.splice(idx, 1);
    if (removedEntry) {
      removedEntry.sprite.destroy();
      this.spriteMap.delete(id);
    }

    if (wasAnchor && removed.motion.type === 'wander') {
      const nextAnchor = this.getCharacterAnchorItem();
      if (nextAnchor) {
        nextAnchor.motion = { ...removed.motion };
        const nextEntry = this.spriteMap.get(nextAnchor.id);
        if (nextEntry) {
          nextEntry.walkFlip = prevWalkFlip;
          const next = this.pickWanderTarget(nextAnchor.x, nextAnchor.y, nextAnchor.motion.range);
          nextEntry.wanderTargetX = next.x;
          nextEntry.wanderTargetY = next.y;
          nextEntry.wanderPauseTimer = 0;
        }
      }
    }

    if (this.selectedId === id) {
      this.selectedId = this.getCharacterAnchorItem()?.id ?? this.items[0]?.id ?? null;
    }
    this.audio.playSfx('click');
    this.refreshAllTransforms();
    this.redrawSelectionBox();
    this.emitStateChange();
  }

  public addSticker(emoji: string): void {
    const st: StickerData = {
      id: `st-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      emoji,
      x: Phaser.Math.Clamp(0.45 + (Math.random() - 0.5) * 0.25, 0.12, 0.88),
      y: Phaser.Math.Clamp(0.42 + (Math.random() - 0.5) * 0.25, 0.15, 0.85),
      scale: 1.0,
    };
    this.stickers.push(st);
    this.createStickerEntry(st);
    this.refreshAllTransforms();
    this.audio.playSfx('place');
    this.emitStateChange();
  }

  public clearStickers(): void {
    this.stickers = [];
    for (const st of this.stickerMap.values()) {
      st.textObj.destroy();
    }
    this.stickerMap.clear();
    this.audio.playSfx('click');
    this.emitStateChange();
  }

  public setPhotoFrame(frame: PhotoFrameType): void {
    this.photoFrame = frame;
    this.redrawPhotoFrame();
    this.audio.playSfx('click');
    this.emitStateChange();
  }

  public getPhotoFrame(): PhotoFrameType {
    return this.photoFrame;
  }

  public async captureSnapshot(): Promise<string> {
    this.audio.playSfx('shutter');
    const { w, h } = this.getRoomMetrics();

    return new Promise((resolve) => {
      // Ensure selection outline is hidden before capturing, then flash AFTER snapshot
      this.selectionGraphics.clear();
      this.time.delayedCall(20, () => {
        this.game.renderer.snapshot((image) => {
          const flash = this.add.rectangle(w / 2, h / 2, w, h, 0xffffff, 0.85).setDepth(9500);
          this.tweens.add({
            targets: flash,
            alpha: 0,
            duration: 280,
            onComplete: () => flash.destroy(),
          });
          if (image instanceof HTMLCanvasElement) {
            resolve(image.toDataURL('image/png'));
          } else {
            const el = image as HTMLImageElement | undefined;
            resolve(el?.src || '');
          }
        });
      });
    });
  }

  private pickTopItemFromOver(currentlyOver: Phaser.GameObjects.GameObject[]): RoomItemData | null {
    const hitItems = currentlyOver
      .map((go) => {
        const id = go.getData('itemId') as string | undefined;
        if (!id) return undefined;
        const entry = this.spriteMap.get(id);
        if (!entry || !entry.sprite.visible) return undefined;
        return entry.data;
      })
      .filter((it): it is RoomItemData => Boolean(it))
      .sort((a, b) => b.depth - a.depth);
    return hitItems[0] ?? null;
  }

  private beginFoodDragState(food: RoomItemData): ActiveFoodState {
    let fs = this.activeFoodState.get(food.id);
    if (!fs) {
      fs = {
        origX: food.x,
        origY: food.y,
        origDepth: food.depth,
        phase: 'dragging',
        restoreTimer: 0,
      };
      this.activeFoodState.set(food.id, fs);
    } else {
      fs.phase = 'dragging';
      fs.restoreTimer = 0;
    }
    return fs;
  }

  private restoreFoodState(foodId: string, restorePosition = true, silent = false): void {
    const fs = this.activeFoodState.get(foodId);
    const item = this.items.find((it) => it.id === foodId);
    if (fs && item) {
      if (restorePosition) {
        item.x = fs.origX;
        item.y = fs.origY;
      }
      item.depth = fs.origDepth;
      item.visible = true;
      const entry = this.spriteMap.get(foodId);
      if (entry) {
        entry.sprite.setDepth(item.depth);
        entry.sprite.setVisible(true);
        if (!silent && restorePosition) {
          entry.reactTimer = 0.22;
          entry.reactScaleBoost = 0.08;
        }
      }
    }
    this.activeFoodState.delete(foodId);
    this.refreshAllTransforms();
    if (!silent) {
      this.emitStateChange();
    }
  }

  private bindPointerEvents(): void {
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      this.audio.unlockAndStartBgm();
      this.isPointerDown = true;
      this.dragMoved = false;
      this.dragStartPointer.set(pointer.x, pointer.y);
      this.lastRubPointerPos.set(pointer.x, pointer.y);
      this.floorPressStart = null;

      const { wallH } = this.getRoomMetrics();
      const pNorm = this.screenToNorm(pointer.x, pointer.y);

      // Check stickers first in photo mode
      const stickerGo = currentlyOver.find((go) => go.getData('stickerId'));
      if (stickerGo && this.mode === 'photo') {
        const stId = stickerGo.getData('stickerId') as string;
        const st = this.stickers.find((s) => s.id === stId);
        if (st) {
          this.draggingStickerId = stId;
          this.dragInitialPositions.clear();
          this.dragInitialPositions.set(stId, { x: st.x, y: st.y });
          return;
        }
      }

      const topItem = this.pickTopItemFromOver(currentlyOver);
      if (!topItem) {
        if (this.mode === 'move') {
          this.selectItem(null);
        }
        if (this.mode !== 'photo' && pointer.y >= wallH) {
          this.floorPressStart = { x: pointer.x, y: pointer.y };
        }
        return;
      }

      if (this.mode === 'pet') {
        this.triggerPetReaction(topItem, pNorm.x, pNorm.y, false);
        return;
      }

      if (this.mode === 'feed') {
        if (topItem.care.isFood) {
          // Record original position/depth & elevate food layer while dragging/feeding
          this.beginFoodDragState(topItem);
          this.draggingItemId = topItem.id;
          this.dragInitialPositions.clear();
          this.dragInitialPositions.set(topItem.id, { x: topItem.x, y: topItem.y });
          this.refreshAllTransforms();
        } else {
          this.triggerFeedReaction(topItem);
        }
        return;
      }

      if (this.mode === 'charge') {
        if (topItem.care.isCharger) {
          this.beginFoodDragState(topItem);
          this.draggingItemId = topItem.id;
          this.dragInitialPositions.clear();
          this.dragInitialPositions.set(topItem.id, { x: topItem.x, y: topItem.y });
          this.refreshAllTransforms();
        } else {
          this.triggerChargeReaction(topItem);
        }
        return;
      }

      // Move / Photo arrangement
      this.selectItem(topItem.id);
      this.draggingItemId = topItem.id;
      this.dragInitialPositions.clear();

      if (topItem.care.isFood || topItem.care.isCharger) {
        this.beginFoodDragState(topItem);
        this.refreshAllTransforms();
      }

      if (this.settings.groupMoveCharacter && topItem.groupTag === 'character') {
        for (const it of this.items) {
          if (it.groupTag === 'character') {
            this.dragInitialPositions.set(it.id, { x: it.x, y: it.y });
          }
        }
      } else {
        this.dragInitialPositions.set(topItem.id, { x: topItem.x, y: topItem.y });
      }
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      const { stageW, stageH, dpr } = this.getRoomMetrics();
      const pNorm = this.screenToNorm(pointer.x, pointer.y);
      const hitItem = this.pickTopItemFromOver(currentlyOver);

      if (this.isPointerDown && this.mode === 'pet') {
        if (hitItem && Math.hypot(pointer.x - this.lastRubPointerPos.x, pointer.y - this.lastRubPointerPos.y) >= 2 * dpr) {
          this.lastRubPointerPos.set(pointer.x, pointer.y);
          this.triggerPetReaction(hitItem, pNorm.x, pNorm.y, true);
        }
        return;
      }

      // Pointer pressed on empty space and swiped/rubbed across character in move/photo mode
      if (this.isPointerDown && !this.draggingItemId && !this.draggingStickerId) {
        const distFromPress = Math.hypot(pointer.x - this.dragStartPointer.x, pointer.y - this.dragStartPointer.y);
        if (distFromPress > 12 * dpr) {
          this.dragMoved = true;
          this.floorPressStart = null;
        }
        if (
          (this.mode === 'move' || this.mode === 'photo') &&
          hitItem &&
          this.settings.globalPetEnabled &&
          hitItem.care.pettable &&
          this.isCharacterItem(hitItem) &&
          Math.hypot(pointer.x - this.lastRubPointerPos.x, pointer.y - this.lastRubPointerPos.y) >= 3 * dpr
        ) {
          this.lastRubPointerPos.set(pointer.x, pointer.y);
          this.triggerPetReaction(hitItem, pNorm.x, pNorm.y, true);
        }
        return;
      }

      // Hover-rubbing (なぞる) without clicking in move or pet mode when care/pet is enabled
      if (!this.isPointerDown) {
        if (
          (this.mode === 'move' || this.mode === 'pet') &&
          this.settings.globalPetEnabled &&
          hitItem &&
          hitItem.care.pettable &&
          this.isCharacterItem(hitItem)
        ) {
          const now = this.time.now;
          const targetKey = hitItem.groupTag === 'character' ? 'character' : hitItem.id;
          if (now - this.hoverRubLastMoveAt > 600 || this.hoverRubItemId !== targetKey) {
            this.hoverRubItemId = targetKey;
            this.hoverRubLastPos.set(pointer.x, pointer.y);
            this.hoverRubLastDx = 0;
            this.hoverRubLastDy = 0;
            this.hoverRubAccumDist = 0;
            this.hoverRubReversals = 0;
            this.hoverRubLastMoveAt = now;
            return;
          }

          const dx = pointer.x - this.hoverRubLastPos.x;
          const dy = pointer.y - this.hoverRubLastPos.y;
          const stepDist = Math.hypot(dx, dy);
          if (stepDist < 3 * dpr) return;

          if (
            (this.hoverRubLastDx !== 0 && dx * this.hoverRubLastDx < -6 * dpr * dpr) ||
            (this.hoverRubLastDy !== 0 && dy * this.hoverRubLastDy < -6 * dpr * dpr)
          ) {
            this.hoverRubReversals += 1;
          }
          this.hoverRubAccumDist += stepDist;
          this.hoverRubLastDx = dx;
          this.hoverRubLastDy = dy;
          this.hoverRubLastPos.set(pointer.x, pointer.y);
          this.hoverRubLastMoveAt = now;

          if (this.hoverRubReversals >= 1 && this.hoverRubAccumDist >= 40 * dpr) {
            this.hoverRubActiveUntil = now + 750;
          }
          if (now <= this.hoverRubActiveUntil && Math.hypot(pointer.x - this.lastRubPointerPos.x, pointer.y - this.lastRubPointerPos.y) >= 3 * dpr) {
            this.lastRubPointerPos.set(pointer.x, pointer.y);
            this.triggerPetReaction(hitItem, pNorm.x, pNorm.y, true);
          }
        } else {
          this.hoverRubItemId = null;
        }
        return;
      }

      const moveDist = Math.hypot(pointer.x - this.dragStartPointer.x, pointer.y - this.dragStartPointer.y);
      if (!this.dragMoved && moveDist <= 7 * dpr) {
        return;
      }
      this.dragMoved = true;

      const dxNorm = (pointer.x - this.dragStartPointer.x) / stageW;
      const dyNorm = (pointer.y - this.dragStartPointer.y) / stageH;
      const vp = this.getViewportNormBounds();

      if (this.draggingStickerId) {
        const init = this.dragInitialPositions.get(this.draggingStickerId);
        const st = this.stickers.find((s) => s.id === this.draggingStickerId);
        if (init && st) {
          st.x = Phaser.Math.Clamp(init.x + dxNorm, vp.minX, vp.maxX);
          st.y = Phaser.Math.Clamp(init.y + dyNorm, vp.minY, vp.maxY);
          this.refreshAllTransforms();
        }
        return;
      }

      if (this.draggingItemId) {
        const anchor = this.getCharacterAnchorItem();
        if (anchor && this.dragInitialPositions.has(anchor.id)) {
          this.tapWalkTarget = null;
          this.isTapWalking = false;
        }
        const primaryInit = this.dragInitialPositions.get(this.draggingItemId);
        let appliedDx = dxNorm;
        let appliedDy = dyNorm;
        if (primaryInit) {
          const clampedX = Phaser.Math.Clamp(primaryInit.x + dxNorm, vp.minX, vp.maxX);
          const clampedY = Phaser.Math.Clamp(primaryInit.y + dyNorm, vp.minY, vp.maxY);
          appliedDx = clampedX - primaryInit.x;
          appliedDy = clampedY - primaryInit.y;
        }
        for (const [id, init] of this.dragInitialPositions.entries()) {
          const it = this.items.find((item) => item.id === id);
          if (it) {
            it.x = init.x + appliedDx;
            it.y = init.y + appliedDy;
          }
        }
        this.refreshAllTransforms();
      }
    });

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      const { wallH } = this.getRoomMetrics();
      const pNorm = this.screenToNorm(pointer.x, pointer.y);
      const vp = this.getViewportNormBounds();
      if (this.draggingItemId) {
        const dragged = this.items.find((it) => it.id === this.draggingItemId);
        if (dragged && dragged.care.isFood) {
          const fs = this.activeFoodState.get(dragged.id);
          if (this.mode === 'feed' && !this.dragMoved) {
            // Tapped food in feed mode -> hop food to nearest feedable character, eat, then restore
            const target = this.findNearestFeedable(dragged);
            if (target && this.triggerFeedReaction(target, dragged)) {
              dragged.x = target.x;
              dragged.y = Phaser.Math.Clamp(target.y + 0.03, vp.minY, vp.maxY);
              if (fs) {
                fs.phase = 'eating';
                fs.restoreTimer = 1.6;
              }
              this.refreshAllTransforms();
              this.emitStateChange();
            } else {
              this.restoreFoodState(dragged.id, true, false);
            }
          } else if (this.dragMoved) {
            // Dropped food after dragging (works in both feed mode and move mode)
            const target = this.findFeedTargetForFood(dragged, pointer.x, pointer.y);
            if (target) {
              if (this.triggerFeedReaction(target, dragged)) {
                if (fs) {
                  fs.phase = 'eating';
                  fs.restoreTimer = 1.6;
                }
                this.refreshAllTransforms();
                this.emitStateChange();
              } else {
                this.restoreFoodState(dragged.id, true, false);
              }
            } else if (this.mode === 'feed') {
              // Dropped away from character in feed mode -> restore to original position & layer
              this.restoreFoodState(dragged.id, true, false);
            } else {
              // Dropped away from character in move mode -> keep new position, restore original layer order
              this.restoreFoodState(dragged.id, false, false);
              this.audio.playSfx('place');
            }
          } else {
            // Simple tap on food in move mode -> keep position & restore layer order
            this.restoreFoodState(dragged.id, false, true);
          }
        } else if (dragged && dragged.care.isCharger) {
          const fs = this.activeFoodState.get(dragged.id);
          if (this.mode === 'charge' && !this.dragMoved) {
            // Tapped charger in charge mode -> hop charger to nearest chargeable character, charge, then restore
            const target = this.findNearestChargeable(dragged);
            if (target && this.triggerChargeReaction(target, dragged)) {
              dragged.x = target.x;
              dragged.y = Phaser.Math.Clamp(target.y + 0.03, vp.minY, vp.maxY);
              if (fs) {
                fs.phase = 'eating';
                fs.restoreTimer = 1.6;
              }
              this.refreshAllTransforms();
              this.emitStateChange();
            } else {
              this.restoreFoodState(dragged.id, true, false);
            }
          } else if (this.dragMoved) {
            // Dropped charger after dragging (works in both charge mode and move mode)
            const target = this.findChargeTargetForCharger(dragged, pointer.x, pointer.y);
            if (target) {
              if (this.triggerChargeReaction(target, dragged)) {
                if (fs) {
                  fs.phase = 'eating';
                  fs.restoreTimer = 1.6;
                }
                this.refreshAllTransforms();
                this.emitStateChange();
              } else {
                this.restoreFoodState(dragged.id, true, false);
              }
            } else if (this.mode === 'charge') {
              this.restoreFoodState(dragged.id, true, false);
            } else {
              this.restoreFoodState(dragged.id, false, false);
              this.audio.playSfx('place');
            }
          } else {
            this.restoreFoodState(dragged.id, false, true);
          }
        } else if (dragged && !this.dragMoved) {
          if (this.mode === 'move' || (this.mode === 'photo' && this.photoExpressionOverride === null)) {
            if (this.isCharacterItem(dragged)) {
              this.triggerTapReaction(dragged, pNorm.x, pNorm.y);
            } else if (dragged.care.pettable && this.settings.globalPetEnabled) {
              this.triggerPetReaction(dragged, pNorm.x, pNorm.y, false);
            }
          }
        }
        if (this.dragMoved && !(dragged && (dragged.care.isFood || dragged.care.isCharger))) {
          for (const id of this.dragInitialPositions.keys()) {
            const entry = this.spriteMap.get(id);
            if (entry && entry.data.motion.type === 'wander') {
              entry.wanderTargetX = entry.data.x;
              entry.wanderTargetY = entry.data.y;
              entry.wanderPauseTimer = 0.6;
              entry.isWanderingMove = false;
            }
          }
          this.audio.playSfx('place');
          this.emitStateChange();
        }
      } else if (
        this.floorPressStart &&
        !this.draggingStickerId &&
        !this.dragMoved &&
        this.mode !== 'photo' &&
        pointer.y >= wallH
      ) {
        this.walkCharacterToScreenPoint(pointer.x, pointer.y);
      }

      this.floorPressStart = null;
      this.isPointerDown = false;
      this.draggingItemId = null;
      this.draggingStickerId = null;
      this.dragInitialPositions.clear();
    });
  }

  private findNearestFeedable(food: RoomItemData): RoomItemData | null {
    let best: RoomItemData | null = null;
    let bestDist = Infinity;
    for (const it of this.items) {
      if (!it.care.feedable || it.id === food.id) continue;
      const d = Math.hypot(it.x - food.x, it.y - food.y);
      if (d < bestDist) {
        bestDist = d;
        best = it;
      }
    }
    return best;
  }

  private findFeedTargetForFood(
    food: RoomItemData,
    pointerScreenX?: number,
    pointerScreenY?: number
  ): RoomItemData | null {
    const { dpr } = this.getRoomMetrics();
    const foodEntry = this.spriteMap.get(food.id);
    const foodBounds = foodEntry?.sprite.getBounds();
    const feedableFallback = this.findNearestFeedable(food);
    const charAnchor = this.getCharacterAnchorItem();
    const isCharacterFeedable = this.items.some((it) => this.isCharacterItem(it) && it.care.feedable);

    for (const it of [...this.items].sort((a, b) => b.depth - a.depth)) {
      if (it.id === food.id || it.visible === false) continue;
      const canFeedThis = it.care.feedable || (this.isCharacterItem(it) && isCharacterFeedable);
      if (!canFeedThis) continue;

      const entry = this.spriteMap.get(it.id);
      if (!entry || !entry.sprite.visible) continue;
      const b = entry.sprite.getBounds();
      const pad = 18 * dpr;
      const expanded = new Phaser.Geom.Rectangle(
        b.x - pad,
        b.y - pad,
        b.width + pad * 2,
        b.height + pad * 2
      );
      const pointerHit =
        typeof pointerScreenX === 'number' &&
        typeof pointerScreenY === 'number' &&
        expanded.contains(pointerScreenX, pointerScreenY);
      const foodCenterHit = foodBounds
        ? expanded.contains(foodBounds.centerX, foodBounds.centerY)
        : false;
      const rectOverlap = foodBounds
        ? Phaser.Geom.Intersects.RectangleToRectangle(foodBounds, expanded)
        : false;

      if (pointerHit || foodCenterHit || rectOverlap) {
        if (it.care.feedable) return it;
        if (charAnchor?.care.feedable) return charAnchor;
        return feedableFallback ?? it;
      }
    }

    if (feedableFallback) {
      const dist = Math.hypot(food.x - feedableFallback.x, food.y - feedableFallback.y);
      if (dist < 0.2) {
        return feedableFallback;
      }
    }
    return null;
  }

  private findNearestChargeable(charger: RoomItemData): RoomItemData | null {
    let best: RoomItemData | null = null;
    let bestDist = Infinity;
    for (const it of this.items) {
      if (!it.care.chargeable || it.id === charger.id) continue;
      const d = Math.hypot(it.x - charger.x, it.y - charger.y);
      if (d < bestDist) {
        bestDist = d;
        best = it;
      }
    }
    return best;
  }

  private findChargeTargetForCharger(
    charger: RoomItemData,
    pointerScreenX?: number,
    pointerScreenY?: number
  ): RoomItemData | null {
    const { dpr } = this.getRoomMetrics();
    const chargerEntry = this.spriteMap.get(charger.id);
    const chargerBounds = chargerEntry?.sprite.getBounds();
    const chargeableFallback = this.findNearestChargeable(charger);
    const charAnchor = this.getCharacterAnchorItem();
    const isCharacterChargeable = this.items.some((it) => this.isCharacterItem(it) && it.care.chargeable);

    for (const it of [...this.items].sort((a, b) => b.depth - a.depth)) {
      if (it.id === charger.id || it.visible === false) continue;
      const canChargeThis = it.care.chargeable || (this.isCharacterItem(it) && isCharacterChargeable);
      if (!canChargeThis) continue;

      const entry = this.spriteMap.get(it.id);
      if (!entry || !entry.sprite.visible) continue;
      const b = entry.sprite.getBounds();
      const pad = 18 * dpr;
      const expanded = new Phaser.Geom.Rectangle(
        b.x - pad,
        b.y - pad,
        b.width + pad * 2,
        b.height + pad * 2
      );
      const pointerHit =
        typeof pointerScreenX === 'number' &&
        typeof pointerScreenY === 'number' &&
        expanded.contains(pointerScreenX, pointerScreenY);
      const chargerCenterHit = chargerBounds
        ? expanded.contains(chargerBounds.centerX, chargerBounds.centerY)
        : false;
      const rectOverlap = chargerBounds
        ? Phaser.Geom.Intersects.RectangleToRectangle(chargerBounds, expanded)
        : false;

      if (pointerHit || chargerCenterHit || rectOverlap) {
        if (it.care.chargeable) return it;
        if (charAnchor?.care.chargeable) return charAnchor;
        return chargeableFallback ?? it;
      }
    }

    if (chargeableFallback) {
      const dist = Math.hypot(charger.x - chargeableFallback.x, charger.y - chargeableFallback.y);
      if (dist < 0.2) {
        return chargeableFallback;
      }
    }
    return null;
  }

  private triggerTapReaction(item: RoomItemData, normX: number, normY: number): void {
    const canAffection = this.settings.globalPetEnabled && item.care.pettable;
    this.audio.playSfx(canAffection ? 'pet' : 'swap');
    if (canAffection) {
      this.settings.affection += 1;
    }

    this.spawnFloatingEmojis(normX, normY - 0.04, ['✨', '💕', '♪'], 3);

    const reactIds =
      item.groupTag === 'character'
        ? this.items.filter((it) => it.groupTag === 'character').map((it) => it.id)
        : [item.id];
    for (const id of reactIds) {
      const entry = this.spriteMap.get(id);
      if (entry) {
        entry.reactTimer = 0.28;
        entry.reactScaleBoost = 0.11;
      }
    }

    this.pauseCharacterWanderBriefly(0.9);
    this.activeExpression = 'tap';
    this.activeExpressionTimer = 1.7;
    this.refreshAllTransforms();
    this.emitStateChange();
  }

  private triggerPetReaction(item: RoomItemData, normX: number, normY: number, isRub = false): void {
    if (!this.settings.globalPetEnabled || !item.care.pettable) {
      if (!isRub) {
        this.showSpeechBubble(t().bubblePetOff, normX, normY - 0.08);
      }
      return;
    }

    const now = this.time.now;
    if (!isRub || now - this.lastPetSfxAt > 260) {
      this.lastPetSfxAt = now;
      this.audio.playSfx('pet');
      this.settings.affection += 1;
      this.emitStateChange();
    }

    if (!isRub || now - this.lastPetParticleAt > 140) {
      this.lastPetParticleAt = now;
      this.spawnFloatingEmojis(normX, normY - 0.03, ['💖', '✨', '🌸', '♪'], isRub ? 2 : 4);
    }

    // Bounce reacting item (and its character group if applicable)
    const reactIds =
      item.groupTag === 'character'
        ? this.items.filter((it) => it.groupTag === 'character').map((it) => it.id)
        : [item.id];
    for (const id of reactIds) {
      const entry = this.spriteMap.get(id);
      if (entry) {
        entry.reactTimer = 0.25;
        entry.reactScaleBoost = 0.09;
      }
    }

    if (this.isCharacterItem(item)) {
      this.pauseCharacterWanderBriefly(isRub ? 0.6 : 1.0);
      this.activeExpression = 'happy';
      this.activeExpressionTimer = isRub ? 1.4 : 1.8;
      this.refreshAllTransforms();
    }
  }

  private triggerFeedReaction(target: RoomItemData, food?: RoomItemData): boolean {
    if (!this.settings.globalFeedEnabled || !target.care.feedable) {
      this.showSpeechBubble(t().bubbleFeedOff, target.x, target.y - 0.14);
      return false;
    }

    this.audio.playSfx('feed');
    this.settings.affection += 2;
    this.emitStateChange();

    const emojis = food?.textureKey === 'food_pudding'
      ? ['🍮', '💖', '✨']
      : food?.textureKey === 'food_pancake'
      ? ['🥞', '💖', '🍓', '✨']
      : ['🍰', '💖', '✨'];

    this.spawnFloatingEmojis(target.x, target.y - 0.08, emojis, 5);

    const reactIds =
      target.groupTag === 'character'
        ? this.items.filter((it) => it.groupTag === 'character').map((it) => it.id)
        : [target.id];
    for (const id of reactIds) {
      const entry = this.spriteMap.get(id);
      if (entry) {
        entry.reactTimer = 0.36;
        entry.reactScaleBoost = 0.14;
      }
    }

    if (this.isCharacterItem(target)) {
      this.pauseCharacterWanderBriefly(1.2);
      this.activeExpression = 'eat';
      this.activeExpressionTimer = 2.0;
      this.refreshAllTransforms();
    }

    return true;
  }

  private triggerChargeReaction(target: RoomItemData, _charger?: RoomItemData): boolean {
    if (!this.settings.globalChargeEnabled || !target.care.chargeable) {
      this.showSpeechBubble(t().bubbleChargeOff, target.x, target.y - 0.14);
      return false;
    }

    this.audio.playSfx('charge');
    this.settings.affection += 2;
    this.emitStateChange();

    this.spawnFloatingEmojis(target.x, target.y - 0.08, ['⚡', '🔋', '✨', '💡'], 5);
    this.spawnChargePulse(target.x, target.y);

    const reactIds =
      target.groupTag === 'character'
        ? this.items.filter((it) => it.groupTag === 'character').map((it) => it.id)
        : [target.id];
    for (const id of reactIds) {
      const entry = this.spriteMap.get(id);
      if (entry) {
        entry.reactTimer = 0.36;
        entry.reactScaleBoost = 0.14;
      }
    }

    if (this.isCharacterItem(target)) {
      this.pauseCharacterWanderBriefly(1.2);
      this.activeExpression = 'charge';
      this.activeExpressionTimer = 2.0;
      this.refreshAllTransforms();
    }

    return true;
  }

  private spawnChargePulse(normX: number, normY: number): void {
    const { dpr } = this.getRoomMetrics();
    const pos = this.normToScreen(normX, normY);
    const ring = this.add.graphics().setDepth(8180);
    ring.lineStyle(4 * dpr, 0xffd54f, 0.92);
    ring.strokeCircle(0, 0, 26 * dpr);
    ring.lineStyle(2 * dpr, 0x80deea, 0.85);
    ring.strokeCircle(0, 0, 18 * dpr);
    ring.setPosition(pos.x, pos.y);
    ring.setScale(0.5);

    this.tweens.add({
      targets: ring,
      scale: 2.35,
      alpha: 0,
      duration: 620,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });
  }

  private spawnFloatingEmojis(normX: number, normY: number, pool: string[], count: number): void {
    const { dpr } = this.getRoomMetrics();
    const pos = this.normToScreen(normX, normY);
    const baseX = pos.x;
    const baseY = pos.y;

    for (let i = 0; i < count; i++) {
      const emoji = pool[Math.floor(Math.random() * pool.length)];
      const offsetX = (Math.random() - 0.5) * 70 * dpr;
      const offsetY = (Math.random() - 0.5) * 24 * dpr;
      const txt = this.add
        .text(baseX + offsetX, baseY + offsetY, emoji, {
          fontSize: `${Math.round((22 + Math.floor(Math.random() * 10)) * dpr)}px`,
          fontFamily: 'sans-serif',
        })
        .setOrigin(0.5)
        .setDepth(8200);

      this.tweens.add({
        targets: txt,
        y: txt.y - (55 + Math.random() * 45) * dpr,
        x: txt.x + (Math.random() - 0.5) * 28 * dpr,
        alpha: 0,
        scale: 1.25,
        duration: 850 + Math.random() * 350,
        ease: 'Cubic.easeOut',
        onComplete: () => txt.destroy(),
      });
    }
  }

  private showSpeechBubble(message: string, normX: number, normY: number): void {
    this.speechBubbleContainer?.destroy();
    const { w, h, dpr } = this.getRoomMetrics();
    const pos = this.normToScreen(normX, normY);
    const bx = Phaser.Math.Clamp(pos.x, 120 * dpr, w - 120 * dpr);
    const by = Phaser.Math.Clamp(pos.y, 70 * dpr, h - 60 * dpr);

    const text = this.add
      .text(0, 0, message, {
        fontSize: `${Math.round(13 * dpr)}px`,
        fontFamily:
          'VarelaRound, "Hiragino Maru Gothic ProN", "Yu Gothic UI", "Apple SD Gothic Neo", "Malgun Gothic", "PingFang SC", "PingFang TC", "Microsoft YaHei", "Noto Sans Thai", sans-serif',
        color: '#593e34',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    const padX = 14 * dpr;
    const padY = 8 * dpr;
    const bw = text.width + padX * 2;
    const bh = text.height + padY * 2;

    const bg = this.add.graphics();
    bg.fillStyle(0xfffaf4, 0.96);
    bg.lineStyle(2 * dpr, 0xd9b8a6, 1);
    bg.fillRoundedRect(-bw / 2, -bh / 2, bw, bh, 14 * dpr);
    bg.strokeRoundedRect(-bw / 2, -bh / 2, bw, bh, 14 * dpr);

    const container = this.add.container(bx, by, [bg, text]).setDepth(8300);
    this.speechBubbleContainer = container;
    this.speechBubbleTimer = 2.0;

    container.setScale(0.8);
    this.tweens.add({
      targets: container,
      scale: 1,
      duration: 160,
      ease: 'Back.easeOut',
    });
  }

  public update(_time: number, delta: number): void {
    this.simAdvance(delta / 1000);
  }

  public simAdvance(dt: number): void {
    if (!Number.isFinite(dt) || dt <= 0) return;
    let remaining = Math.min(dt, 60);
    while (remaining > 0) {
      const step = Math.min(0.05, remaining);
      this.stepSimulation(step);
      remaining -= step;
    }
    this.refreshAllTransforms();
  }

  private pickWanderTarget(curX: number, curY: number, range: number): { x: number; y: number } {
    const floor = this.getFloorNormBounds();
    const minX = Phaser.Math.Linear(floor.minX, floor.maxX, 0.1);
    const maxX = Phaser.Math.Linear(floor.minX, floor.maxX, 0.9);
    const minY = Phaser.Math.Linear(floor.minY, floor.maxY, 0.08);
    const maxY = Phaser.Math.Linear(floor.minY, floor.maxY, 0.85);
    const spreadX = Phaser.Math.Clamp(0.08 + range * 0.014, 0.1, 0.36);
    const spreadY = Phaser.Math.Clamp(0.04 + range * 0.006, 0.05, 0.24);

    let tx = curX;
    let ty = curY;
    for (let attempt = 0; attempt < 6; attempt++) {
      const candX = Phaser.Math.Clamp(curX + (Math.random() * 2 - 1) * spreadX, minX, maxX);
      const candY = Phaser.Math.Clamp(curY + (Math.random() * 2 - 1) * spreadY, minY, maxY);
      if (Math.hypot(candX - curX, candY - curY) >= 0.06 || attempt === 5) {
        tx = candX;
        ty = candY;
        break;
      }
    }
    return { x: tx, y: ty };
  }

  private stepSimulation(dt: number): void {
    this.elapsedTime += dt;

    if (this.activeExpressionTimer > 0) {
      this.activeExpressionTimer = Math.max(0, this.activeExpressionTimer - dt);
      if (this.activeExpressionTimer === 0) {
        this.activeExpression = null;
      }
    }

    if (this.speechBubbleTimer > 0 && this.speechBubbleContainer) {
      this.speechBubbleTimer -= dt;
      if (this.speechBubbleTimer <= 0) {
        this.speechBubbleContainer.destroy();
        this.speechBubbleContainer = undefined;
      }
    }

    // Advance eating timers and restore food to original position & layer order when finished
    const finishedFoods: string[] = [];
    for (const [foodId, fs] of this.activeFoodState.entries()) {
      if (fs.phase === 'eating') {
        fs.restoreTimer = Math.max(0, fs.restoreTimer - dt);
        if (fs.restoreTimer === 0) {
          finishedFoods.push(foodId);
        }
      }
    }
    for (const foodId of finishedFoods) {
      this.restoreFoodState(foodId, true, false);
    }

    const anchorItem = this.getCharacterAnchorItem();
    const hasCharAnchorWander = Boolean(anchorItem && anchorItem.motion.type === 'wander');
    const vpBounds = this.getViewportNormBounds();

    // Handle floor tap-to-walk destination (takes priority over random wandering until arrival)
    let handledTapWalk = false;
    if (this.tapWalkTarget && anchorItem) {
      const anchorEntry = this.spriteMap.get(anchorItem.id);
      const isDragged =
        this.draggingItemId !== null && this.dragInitialPositions.has(anchorItem.id);
      if (!anchorEntry || isDragged || this.mode === 'photo') {
        this.tapWalkTarget = null;
        this.isTapWalking = false;
        if (anchorEntry && anchorEntry.data.motion.type !== 'wander') {
          anchorEntry.isWanderingMove = false;
        }
      } else {
        handledTapWalk = true;
        const dx = this.tapWalkTarget.x - anchorItem.x;
        const dy = this.tapWalkTarget.y - anchorItem.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 0.01) {
          const stepX = dx;
          const stepY = dy;
          anchorItem.x = this.tapWalkTarget.x;
          anchorItem.y = this.tapWalkTarget.y;
          if (anchorItem.groupTag === 'character') {
            for (const other of this.items) {
              if (other.id === anchorItem.id || other.groupTag !== 'character') continue;
              const shouldFollow =
                this.settings.groupMoveCharacter ||
                other.slot === 'face' ||
                other.slot === 'part';
              if (shouldFollow) {
                other.x += stepX;
                other.y += stepY;
              }
            }
          }
          this.tapWalkTarget = null;
          this.isTapWalking = false;
          anchorEntry.isWanderingMove = false;
          if (anchorItem.motion.type === 'wander') {
            anchorEntry.wanderPauseTimer = 1.2;
            anchorEntry.wanderTargetX = anchorItem.x;
            anchorEntry.wanderTargetY = anchorItem.y;
          }
          this.emitStateChange();
        } else {
          this.isTapWalking = true;
          anchorEntry.isWanderingMove = true;
          if (dx < -0.004) {
            anchorEntry.walkFlip = true;
          } else if (dx > 0.004) {
            anchorEntry.walkFlip = false;
          }
          const walkSpeed = Math.max(
            0.16,
            (0.04 + Math.max(10, anchorItem.motion.range) * 0.004) * Math.max(0.6, anchorItem.motion.speed)
          );
          const step = Math.min(dist, walkSpeed * dt);
          const prevX = anchorItem.x;
          const prevY = anchorItem.y;
          const stepXRaw = (dx / dist) * step;
          const stepYRaw = (dy / dist) * step;

          anchorItem.x = Phaser.Math.Clamp(prevX + stepXRaw, vpBounds.minX, vpBounds.maxX);
          anchorItem.y = Phaser.Math.Clamp(prevY + stepYRaw, vpBounds.minY, vpBounds.maxY);
          const actualStepX = anchorItem.x - prevX;
          const actualStepY = anchorItem.y - prevY;
          if (anchorItem.groupTag === 'character') {
            for (const other of this.items) {
              if (other.id === anchorItem.id || other.groupTag !== 'character') continue;
              const shouldFollow =
                this.settings.groupMoveCharacter ||
                other.slot === 'face' ||
                other.slot === 'part';
              if (shouldFollow) {
                other.x += actualStepX;
                other.y += actualStepY;
              }
            }
          }
        }
      }
    }

    for (const entry of this.spriteMap.values()) {
      if (entry.reactTimer > 0) {
        entry.reactTimer = Math.max(0, entry.reactTimer - dt);
        if (entry.reactTimer === 0) entry.reactScaleBoost = 0;
      }
      if (entry.data.motion.type === 'cw' && entry.data.motion.range > 0) {
        entry.spinAngle = (entry.spinAngle + dt * entry.data.motion.speed * entry.data.motion.range * 5) % 360;
      } else if (entry.data.motion.type === 'ccw' && entry.data.motion.range > 0) {
        entry.spinAngle = (entry.spinAngle - dt * entry.data.motion.speed * entry.data.motion.range * 5) % 360;
      } else {
        entry.spinAngle = 0;
      }

      if (handledTapWalk && entry.data.groupTag === 'character') {
        if (entry.data.id !== anchorItem?.id) {
          entry.isWanderingMove = false;
        }
        continue;
      }

      if (entry.data.motion.type === 'wander') {
        const isGroupFollower =
          hasCharAnchorWander &&
          entry.data.groupTag === 'character' &&
          entry.data.id !== anchorItem!.id &&
          (entry.data.slot === 'face' || entry.data.slot === 'part' || this.settings.groupMoveCharacter);
        const isDragged =
          this.draggingItemId !== null && this.dragInitialPositions.has(entry.data.id);

        if (
          isGroupFollower ||
          isDragged ||
          this.mode === 'photo' ||
          entry.data.motion.range <= 0 ||
          entry.data.motion.speed <= 0
        ) {
          entry.isWanderingMove = false;
          continue;
        }

        if (entry.wanderPauseTimer > 0) {
          entry.isWanderingMove = false;
          entry.wanderPauseTimer = Math.max(0, entry.wanderPauseTimer - dt);
          if (entry.wanderPauseTimer === 0) {
            const next = this.pickWanderTarget(entry.data.x, entry.data.y, entry.data.motion.range);
            entry.wanderTargetX = next.x;
            entry.wanderTargetY = next.y;
          }
          continue;
        }

        const dx = entry.wanderTargetX - entry.data.x;
        const dy = entry.wanderTargetY - entry.data.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 0.012) {
          entry.isWanderingMove = false;
          entry.wanderPauseTimer = 0.8 + Math.random() * 1.4;
        } else {
          entry.isWanderingMove = true;
          if (dx < -0.008) {
            entry.walkFlip = true;
          } else if (dx > 0.008) {
            entry.walkFlip = false;
          }

          const speedNorm = (0.04 + entry.data.motion.range * 0.004) * entry.data.motion.speed;
          const step = Math.min(dist, speedNorm * dt);
          const prevX = entry.data.x;
          const prevY = entry.data.y;
          const stepXRaw = (dx / dist) * step;
          const stepYRaw = (dy / dist) * step;

          entry.data.x = Phaser.Math.Clamp(prevX + stepXRaw, vpBounds.minX, vpBounds.maxX);
          entry.data.y = Phaser.Math.Clamp(prevY + stepYRaw, vpBounds.minY, vpBounds.maxY);
          const actualStepX = entry.data.x - prevX;
          const actualStepY = entry.data.y - prevY;

          if (entry.data.groupTag === 'character') {
            for (const other of this.items) {
              if (other.id === entry.data.id || other.groupTag !== 'character') continue;
              const shouldFollow =
                this.settings.groupMoveCharacter ||
                (entry.data.id === anchorItem?.id && (other.slot === 'face' || other.slot === 'part'));
              if (shouldFollow) {
                other.x += actualStepX;
                other.y += actualStepY;
              }
            }
          }
        }
      } else {
        entry.isWanderingMove = false;
      }
    }
  }

  private computeEntryMotion(
    entry: SpriteEntry,
    roomScale: number,
    t: number,
    walkFlipOverride?: boolean,
    isTapWalkingAnchor = false
  ): { ox: number; oy: number; angle: number; reactPulse: number } {
    const { data, phase } = entry;
    const m = data.motion;
    const dirSign = (walkFlipOverride ?? entry.walkFlip) ? -1 : 1;

    let ox = 0;
    let oy = 0;
    let angle = 0;

    if (isTapWalkingAnchor) {
      const walkSpeed = Math.max(0.8, m.speed);
      const walkRange = Math.max(8, m.range);
      const walkPhase = t * walkSpeed * 8.0 + phase;
      oy = -Math.abs(Math.sin(walkPhase)) * Math.min(12, 3 + walkRange * 0.45) * roomScale;
      angle = dirSign * Math.sin(walkPhase) * Math.min(8, 2.5 + walkRange * 0.25);
    } else if (m.type === 'bob') {
      oy = Math.sin(t * m.speed * 2.5 + phase) * m.range * roomScale;
    } else if (m.type === 'sway') {
      ox = dirSign * Math.sin(t * m.speed * 2.1 + phase) * m.range * roomScale;
      angle = dirSign * Math.sin(t * m.speed * 2.1 + phase) * Math.min(8, m.range * 0.45);
    } else if (m.type === 'cw' || m.type === 'ccw') {
      angle = dirSign * entry.spinAngle;
    } else if (m.type === 'wander' && m.range > 0) {
      if (entry.isWanderingMove) {
        const walkPhase = t * m.speed * 8.0 + phase;
        oy = -Math.abs(Math.sin(walkPhase)) * Math.min(12, 3 + m.range * 0.45) * roomScale;
        angle = dirSign * Math.sin(walkPhase) * Math.min(8, 2.5 + m.range * 0.25);
      } else {
        const idlePhase = t * m.speed * 2.5 + phase;
        oy = Math.sin(idlePhase) * Math.min(6, 1.5 + m.range * 0.25) * roomScale;
        angle = dirSign * Math.sin(idlePhase * 0.6) * Math.min(3, m.range * 0.15);
      }
    }

    const foodState = this.activeFoodState.get(data.id);
    if (foodState?.phase === 'eating') {
      oy += Math.sin(t * 14 + phase) * 3.5 * roomScale;
      angle += Math.sin(t * 11 + phase) * 6;
    }

    const reactPulse =
      entry.reactTimer > 0 ? Math.sin((entry.reactTimer / 0.3) * Math.PI) * entry.reactScaleBoost : 0;

    return { ox, oy, angle, reactPulse };
  }

  private refreshAllTransforms(): void {
    const { roomScale } = this.getRoomMetrics();
    const t = this.elapsedTime;

    const bodyItem = this.getCharacterAnchorItem();
    const bodyEntry = bodyItem ? this.spriteMap.get(bodyItem.id) : undefined;
    const bodyMotion = bodyEntry
      ? this.computeEntryMotion(bodyEntry, roomScale, t, undefined, this.isTapWalking)
      : null;
    const bodyBase = bodyEntry ? this.normToScreen(bodyEntry.data.x, bodyEntry.data.y) : null;
    const activeFace = this.getFaceLayerItem();
    const faceShowsExpression = Boolean(
      activeFace && activeFace.visible !== false && this.getDesiredExpression(activeFace) !== null
    );
    const charState = this.getDesiredCharacterState() ?? 'normal';

    for (const entry of this.spriteMap.values()) {
      const { data, sprite } = entry;
      const basePos = this.normToScreen(data.x, data.y);

      let finalX = basePos.x;
      let finalY = basePos.y;
      let finalAngle = 0;
      let finalScale = data.scale * roomScale;
      let finalFlipX = Boolean(data.flipX) !== entry.walkFlip;

      const lockToBody =
        Boolean(bodyEntry && bodyMotion && bodyBase) &&
        entry !== bodyEntry &&
        data.groupTag === 'character' &&
        (data.slot === 'face' ||
          data.slot === 'part' ||
          (this.settings.groupMoveCharacter &&
            (bodyEntry!.data.motion.type === 'wander' ||
              this.isTapWalking ||
              bodyEntry!.walkFlip ||
              bodyEntry!.reactTimer > 0)));

      if (lockToBody && bodyEntry && bodyMotion && bodyBase) {
        const bodyWalkFlip = bodyEntry.walkFlip;
        const relXRaw = basePos.x - bodyBase.x;
        const relYRaw = basePos.y - bodyBase.y;
        const relX = bodyWalkFlip ? -relXRaw : relXRaw;
        const relY = relYRaw;
        const rad = (bodyMotion.angle * Math.PI) / 180;
        const cosA = Math.cos(rad);
        const sinA = Math.sin(rad);
        const scaleFactor = 1 + bodyMotion.reactPulse;
        const rotX = (relX * cosA - relY * sinA) * scaleFactor;
        const rotY = (relX * sinA + relY * cosA) * scaleFactor;

        finalX = bodyBase.x + bodyMotion.ox + rotX;
        finalY = bodyBase.y + bodyMotion.oy + rotY;
        finalAngle = bodyMotion.angle;
        finalScale = data.scale * roomScale * scaleFactor;
        finalFlipX = Boolean(data.flipX) !== bodyWalkFlip;

        if (data.slot === 'part' && data.motion.type !== 'none' && data.motion.type !== 'wander') {
          const localOwn = this.computeEntryMotion(entry, roomScale, t, bodyWalkFlip);
          finalX += localOwn.ox;
          finalY += localOwn.oy;
          finalAngle += localOwn.angle;
        }
      } else {
        const isAnchorTapWalk = Boolean(bodyEntry && entry === bodyEntry && this.isTapWalking);
        const own = this.computeEntryMotion(entry, roomScale, t, undefined, isAnchorTapWalk);
        finalX = basePos.x + own.ox;
        finalY = basePos.y + own.oy;
        finalAngle = own.angle;
        finalScale = data.scale * roomScale * (1 + own.reactPulse);
      }

      const isEmptyPart = data.slot === 'part' && !data.customDataUrl;
      const isHiddenLayer = data.visible === false || isEmptyPart;

      if (data.slot === 'face') {
        if (isHiddenLayer) {
          sprite.setVisible(false);
        } else {
          const desired = this.getDesiredExpression(data);
          if (desired) {
            const texKey = data.expressions?.[desired]?.textureKey ?? data.textureKey;
            if (this.textures.exists(texKey)) {
              if (sprite.texture.key !== texKey) {
                sprite.setTexture(texKey);
              }
              sprite.setVisible(true);
            } else {
              sprite.setVisible(false);
            }
          } else {
            sprite.setVisible(false);
          }
        }
      } else {
        if (data.slot === 'eyes' && !data.customDataUrl && !faceShowsExpression) {
          const displayKey = this.resolvePresetEyeTexture(data.textureKey, charState);
          if (this.textures.exists(displayKey) && sprite.texture.key !== displayKey) {
            sprite.setTexture(displayKey);
          }
        }
        sprite.setVisible(!isHiddenLayer);
      }

      sprite.setPosition(finalX, finalY);
      sprite.setScale(finalScale);
      sprite.setAngle(finalAngle);
      sprite.setFlipX(finalFlipX);
      const isFoodElevated = this.activeFoodState.has(data.id);
      sprite.setDepth(isFoodElevated ? Math.max(data.depth, 4500) : data.depth);
    }

    const curExpr = this.getCurrentExpression();
    if (curExpr !== this.lastDisplayedExpression) {
      this.lastDisplayedExpression = curExpr;
      this.emitExpressionChange();
    }

    for (const st of this.stickerMap.values()) {
      const stPos = this.normToScreen(st.data.x, st.data.y);
      st.textObj.setPosition(stPos.x, stPos.y);
      st.textObj.setScale(st.data.scale * roomScale);
    }

    this.redrawSelectionBox();
  }

  private getOpaqueTrimNorm(texKey: string): { x0: number; y0: number; x1: number; y1: number } {
    const cached = this.trimCache.get(texKey);
    if (cached) return cached;
    const fallback = { x0: 0, y0: 0, x1: 1, y1: 1 };
    if (!this.textures.exists(texKey)) return fallback;

    const src = this.textures.get(texKey).getSourceImage() as HTMLImageElement | HTMLCanvasElement;
    const w = src?.width || 0;
    const h = src?.height || 0;
    if (!w || !h) return fallback;

    try {
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return fallback;
      ctx.drawImage(src, 0, 0);
      const data = ctx.getImageData(0, 0, w, h).data;
      let minX = w, minY = h, maxX = -1, maxY = -1;
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          if (data[(y * w + x) * 4 + 3] > 20) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX < minX || maxY < minY) return fallback;
      const norm = {
        x0: minX / w,
        y0: minY / h,
        x1: (maxX + 2) / w,
        y1: (maxY + 2) / h,
      };
      this.trimCache.set(texKey, norm);
      return norm;
    } catch {
      return fallback;
    }
  }

  private showSelectionBox = false;

  public setShowSelectionBox(show: boolean): void {
    this.showSelectionBox = show;
    this.redrawSelectionBox();
  }

  private redrawSelectionBox(): void {
    if (!this.selectionGraphics) return;
    this.selectionGraphics.clear();
    if (!this.showSelectionBox || this.mode !== 'move' || !this.selectedId) return;
    const entry = this.spriteMap.get(this.selectedId);
    if (!entry || !entry.sprite.visible) return;

    const { dpr } = this.getRoomMetrics();
    const bounds = entry.sprite.getBounds();
    const activeTexKey = entry.sprite.texture?.key || entry.data.textureKey;
    const trim = this.getOpaqueTrimNorm(activeTexKey);
    const isFlipped = entry.sprite.flipX;
    const x0 = isFlipped ? bounds.x + (1 - trim.x1) * bounds.width : bounds.x + trim.x0 * bounds.width;
    const x1 = isFlipped ? bounds.x + (1 - trim.x0) * bounds.width : bounds.x + trim.x1 * bounds.width;
    const y0 = bounds.y + trim.y0 * bounds.height;
    const y1 = bounds.y + trim.y1 * bounds.height;

    const pad = 6 * dpr;
    const rx = x0 - pad;
    const ry = y0 - pad;
    const rw = Math.max(16 * dpr, x1 - x0 + pad * 2);
    const rh = Math.max(16 * dpr, y1 - y0 + pad * 2);

    this.selectionGraphics.lineStyle(2.5 * dpr, 0xf06292, 0.95);
    this.selectionGraphics.strokeRoundedRect(rx, ry, rw, rh, 12 * dpr);
    this.selectionGraphics.fillStyle(0xffffff, 0.95);
    const corners = [
      [rx, ry],
      [rx + rw, ry],
      [rx, ry + rh],
      [rx + rw, ry + rh],
    ];
    for (const [cx, cy] of corners) {
      this.selectionGraphics.fillCircle(cx, cy, 4 * dpr);
      this.selectionGraphics.strokeCircle(cx, cy, 4 * dpr);
    }
  }

  private redrawPhotoFrame(): void {
    if (!this.photoFrameGraphics) return;
    this.photoFrameGraphics.clear();
    if (this.mode !== 'photo' || this.photoFrame === 'none') return;
    const { w, h, dpr } = this.getRoomMetrics();

    if (this.photoFrame === 'polaroid') {
      this.photoFrameGraphics.lineStyle(26 * dpr, 0xfffaf4, 1);
      this.photoFrameGraphics.strokeRect(13 * dpr, 13 * dpr, w - 26 * dpr, h - 26 * dpr);
      this.photoFrameGraphics.fillStyle(0xfffaf4, 1);
      this.photoFrameGraphics.fillRect(0, h - 54 * dpr, w, 54 * dpr);
      this.photoFrameGraphics.lineStyle(3 * dpr, 0xd9b8a6, 0.9);
      this.photoFrameGraphics.strokeRect(26 * dpr, 26 * dpr, w - 52 * dpr, h - 80 * dpr);
    } else if (this.photoFrame === 'ribbon') {
      this.photoFrameGraphics.lineStyle(18 * dpr, 0xffd3e2, 0.95);
      this.photoFrameGraphics.strokeRoundedRect(9 * dpr, 9 * dpr, w - 18 * dpr, h - 18 * dpr, 28 * dpr);
      this.photoFrameGraphics.lineStyle(4 * dpr, 0xf48fb1, 0.95);
      this.photoFrameGraphics.strokeRoundedRect(20 * dpr, 20 * dpr, w - 40 * dpr, h - 40 * dpr, 22 * dpr);
    } else if (this.photoFrame === 'sparkle') {
      this.photoFrameGraphics.lineStyle(14 * dpr, 0xfff0b8, 0.95);
      this.photoFrameGraphics.strokeRoundedRect(7 * dpr, 7 * dpr, w - 14 * dpr, h - 14 * dpr, 24 * dpr);
      this.photoFrameGraphics.fillStyle(0xffd54f, 0.9);
      const pts = [
        [36 * dpr, 36 * dpr],
        [w - 36 * dpr, 36 * dpr],
        [36 * dpr, h - 36 * dpr],
        [w - 36 * dpr, h - 36 * dpr],
      ];
      for (const [px, py] of pts) {
        this.photoFrameGraphics.fillCircle(px, py, 8 * dpr);
      }
    }
  }
}
