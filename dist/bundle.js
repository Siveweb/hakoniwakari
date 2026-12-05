(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-0UVe66/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-0UVe66/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/platform.ts
  var memoryFallback = /* @__PURE__ */ new Map();
  var STORAGE_KEY = "hakoniwa_friends_v1";
  async function loadSavedState(defaultValue) {
    const storage = window.pillowfort?.storage;
    if (storage) {
      try {
        const res = await Promise.race([
          storage.get(STORAGE_KEY, defaultValue),
          new Promise((resolve) => setTimeout(() => resolve(null), 600))
        ]);
        if (res && typeof res === "object") {
          return res;
        }
      } catch {
      }
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch {
    }
    const mem = memoryFallback.get(STORAGE_KEY);
    if (mem) {
      try {
        return JSON.parse(mem);
      } catch {
        return defaultValue;
      }
    }
    return defaultValue;
  }
  async function saveState(value) {
    const storage = window.pillowfort?.storage;
    if (storage) {
      try {
        await storage.set(STORAGE_KEY, value);
        return;
      } catch {
      }
    }
    const serialized = JSON.stringify(value);
    memoryFallback.set(STORAGE_KEY, serialized);
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
    }
  }
  function registerAutoSave(getSnapshot) {
    const storage = window.pillowfort?.storage;
    if (storage?.onAutoSave) {
      return storage.onAutoSave(
        () => ({ [STORAGE_KEY]: getSnapshot() }),
        { intervalMs: 1e4 }
      );
    }
    return () => {
    };
  }

  // src/scenes/RoomScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/catalog.ts
  var EXPRESSION_SLOTS = [
    { type: "normal", label: "\u901A\u5E38", hint: "\u3044\u3064\u3082\u306E\u9854", emoji: "\u{1F610}" },
    { type: "walk", label: "\u6B69\u304D", hint: "\u304A\u3055\u3093\u307D\u4E2D", emoji: "\u{1F6B6}" },
    { type: "happy", label: "\u559C\u3073", hint: "\u306A\u3067\u3089\u308C\u6642", emoji: "\u{1F970}" },
    { type: "eat", label: "\u3082\u3050\u3082\u3050", hint: "\u3054\u306F\u3093\u6642", emoji: "\u{1F60B}" }
  ];
  var WALLPAPER_PRESETS = [
    { key: "wall_pastel_cream", label: "\u30D1\u30B9\u30C6\u30EB\u30AF\u30EA\u30FC\u30E0", path: "assets/backgrounds/wall_pastel_cream.png" },
    { key: "wall_mint_clouds", label: "\u30DF\u30F3\u30C8\u304F\u3082\u7A7A", path: "assets/backgrounds/wall_mint_clouds.png" },
    { key: "wall_sakura_check", label: "\u3055\u304F\u3089\u30C1\u30A7\u30C3\u30AF", path: "assets/backgrounds/wall_sakura_check.png" },
    { key: "wall_lavender_night", label: "\u30E9\u30D9\u30F3\u30C0\u30FC\u591C\u7A7A", path: "assets/backgrounds/wall_lavender_night.png" }
  ];
  var FLOOR_PRESETS = [
    { key: "floor_warm_wood", label: "\u3042\u305F\u305F\u304B\u6728\u76EE", path: "assets/backgrounds/floor_warm_wood.png" },
    { key: "floor_pastel_tile", label: "\u30D1\u30B9\u30C6\u30EB\u30BF\u30A4\u30EB", path: "assets/backgrounds/floor_pastel_tile.png" },
    { key: "floor_fluffy_rug", label: "\u3075\u308F\u3075\u308F\u30E9\u30B0", path: "assets/backgrounds/floor_fluffy_rug.png" }
  ];
  var BODY_PRESETS = [
    { key: "char_body_chibi", label: "\u30C9\u30EC\u30B9\u3061\u3083\u3093", path: "assets/sprites/char_body_chibi.png", slot: "body", defaultScale: 0.62 },
    { key: "char_body_plush", label: "\u304A\u3059\u308F\u308A\u3061\u3083\u3093", path: "assets/sprites/char_body_plush.png", slot: "body", defaultScale: 0.62 }
  ];
  var EYES_PRESETS = [
    { key: "eyes_sparkle", label: "\u304D\u3089\u304D\u3089", path: "assets/sprites/eyes_sparkle.png", slot: "eyes", defaultScale: 0.31 },
    { key: "eyes_wink", label: "\u30A6\u30A4\u30F3\u30AF", path: "assets/sprites/eyes_wink.png", slot: "eyes", defaultScale: 0.31 },
    { key: "eyes_sleepy", label: "\u306D\u3080\u306D\u3080", path: "assets/sprites/eyes_sleepy.png", slot: "eyes", defaultScale: 0.31 },
    { key: "eyes_cat", label: "\u306D\u3053\u3081", path: "assets/sprites/eyes_cat.png", slot: "eyes", defaultScale: 0.31 }
  ];
  var HAIR_PRESETS = [
    { key: "hair_bob_pink", label: "\u30D4\u30F3\u30AF\u30DC\u30D6", path: "assets/sprites/hair_bob_pink.png", slot: "hair", defaultScale: 0.56 },
    { key: "hair_twintails_mint", label: "\u30DF\u30F3\u30C8\u30C4\u30A4\u30F3\u30C6", path: "assets/sprites/hair_twintails_mint.png", slot: "hair", defaultScale: 0.56 },
    { key: "hair_fluffy_honey", label: "\u30CF\u30CB\u30FC\u30A6\u30A7\u30FC\u30D6", path: "assets/sprites/hair_fluffy_honey.png", slot: "hair", defaultScale: 0.56 }
  ];
  var ACCESSORY_PRESETS = [
    { key: "acc_ribbon", label: "\u30B5\u30C6\u30F3\u30EA\u30DC\u30F3", path: "assets/sprites/acc_ribbon.png", slot: "accessory", defaultScale: 0.22 },
    { key: "acc_catears", label: "\u306D\u3053\u307F\u307F", path: "assets/sprites/acc_catears.png", slot: "accessory", defaultScale: 0.44 }
  ];
  var FURNITURE_PRESETS = [
    { key: "furn_cushion", label: "\u4E38\u30AF\u30C3\u30B7\u30E7\u30F3", path: "assets/sprites/furn_cushion.png", slot: "furniture", defaultScale: 0.46 },
    { key: "furn_table", label: "\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB", path: "assets/sprites/furn_table.png", slot: "furniture", defaultScale: 0.45 },
    { key: "furn_plant", label: "\u306B\u3063\u3053\u308A\u9262\u690D\u3048", path: "assets/sprites/furn_plant.png", slot: "furniture", defaultScale: 0.36 },
    { key: "furn_bed", label: "\u3082\u3053\u3082\u3053\u30D9\u30C3\u30C9", path: "assets/sprites/furn_bed.png", slot: "furniture", defaultScale: 0.44 }
  ];
  var FOOD_PRESETS = [
    { key: "food_bowl", label: "\u661F\u30AF\u30C3\u30AD\u30FC\u76BF", path: "assets/sprites/food_bowl.png", slot: "food", defaultScale: 0.34 },
    { key: "food_pancake", label: "\u30D1\u30F3\u30B1\u30FC\u30AD", path: "assets/sprites/food_pancake.png", slot: "food", defaultScale: 0.34 },
    { key: "food_pudding", label: "\u30D7\u30EA\u30F3\u30A2\u30E9\u30E2\u30FC\u30C9", path: "assets/sprites/food_pudding.png", slot: "food", defaultScale: 0.34 }
  ];
  var ALL_SPRITE_PRESETS = [
    ...BODY_PRESETS,
    ...EYES_PRESETS,
    ...HAIR_PRESETS,
    ...ACCESSORY_PRESETS,
    ...FURNITURE_PRESETS,
    ...FOOD_PRESETS
  ];
  var PHOTO_STICKERS = ["\u{1F496}", "\u2728", "\u{1F338}", "\u{1F380}", "\u{1F43E}", "\u{1F353}", "\u2B50", "\u{1F3B5}"];
  var PART_LAYER_NAME_PRESETS = [
    "\u5DE6\u8DB3",
    "\u53F3\u8DB3",
    "\u80F4\u4F53",
    "\u5DE6\u8155",
    "\u53F3\u8155",
    "\u9854",
    "\u9AEA\u306E\u6BDB(1)",
    "\u9AEA\u306E\u6BDB(2)"
  ];
  var MOTION_LABELS = {
    wander: "\u81EA\u52D5\u3067\u304A\u3055\u3093\u307D",
    bob: "\u4E0A\u4E0B\u306B\u3086\u308C\u308B",
    sway: "\u5DE6\u53F3\u306B\u3086\u308C\u308B",
    cw: "\u6642\u8A08\u56DE\u308A",
    ccw: "\u53CD\u6642\u8A08\u56DE\u308A",
    none: "\u306A\u3057"
  };
  function createDefaultRoomData() {
    return {
      format: "pg2v",
      version: 1,
      settings: {
        wallpaperKey: "wall_pastel_cream",
        floorKey: "floor_warm_wood",
        globalPetEnabled: true,
        globalFeedEnabled: true,
        groupMoveCharacter: true,
        muted: false,
        affection: 3
      },
      items: [
        {
          id: "furn-bed-1",
          label: "\u3082\u3053\u3082\u3053\u30D9\u30C3\u30C9",
          slot: "furniture",
          textureKey: "furn_bed",
          x: 0.2,
          y: 0.65,
          depth: 10,
          scale: 0.44,
          flipX: false,
          motion: { type: "none", speed: 1, range: 6 },
          care: { pettable: false, feedable: false, isFood: false }
        },
        {
          id: "furn-cushion-1",
          label: "\u4E38\u30AF\u30C3\u30B7\u30E7\u30F3",
          slot: "furniture",
          textureKey: "furn_cushion",
          x: 0.44,
          y: 0.74,
          depth: 12,
          scale: 0.48,
          flipX: false,
          motion: { type: "none", speed: 1, range: 6 },
          care: { pettable: false, feedable: false, isFood: false }
        },
        {
          id: "furn-plant-1",
          label: "\u306B\u3063\u3053\u308A\u9262\u690D\u3048",
          slot: "furniture",
          textureKey: "furn_plant",
          x: 0.16,
          y: 0.47,
          depth: 14,
          scale: 0.35,
          flipX: false,
          motion: { type: "sway", speed: 0.8, range: 3 },
          care: { pettable: true, feedable: false, isFood: false }
        },
        {
          id: "furn-table-1",
          label: "\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB",
          slot: "furniture",
          textureKey: "furn_table",
          x: 0.66,
          y: 0.7,
          depth: 16,
          scale: 0.46,
          flipX: false,
          motion: { type: "none", speed: 1, range: 6 },
          care: { pettable: false, feedable: false, isFood: false }
        },
        {
          id: "food-pancake-1",
          label: "\u30D1\u30F3\u30B1\u30FC\u30AD",
          slot: "food",
          textureKey: "food_pancake",
          x: 0.66,
          y: 0.62,
          depth: 20,
          scale: 0.32,
          flipX: false,
          motion: { type: "bob", speed: 0.9, range: 2 },
          care: { pettable: false, feedable: false, isFood: true }
        },
        {
          id: "char-body-1",
          label: "\u30AD\u30E3\u30E9\u672C\u4F53",
          slot: "body",
          textureKey: "char_body_chibi",
          x: 0.44,
          y: 0.57,
          depth: 30,
          scale: 0.62,
          flipX: false,
          groupTag: "character",
          motion: { type: "bob", speed: 1, range: 4 },
          care: { pettable: true, feedable: true, isFood: false }
        },
        {
          id: "char-eyes-1",
          label: "\u76EE\u30D1\u30FC\u30C4",
          slot: "eyes",
          textureKey: "eyes_sparkle",
          x: 0.44,
          y: 0.562,
          depth: 32,
          scale: 0.31,
          flipX: false,
          groupTag: "character",
          motion: { type: "bob", speed: 1, range: 4 },
          care: { pettable: true, feedable: true, isFood: false }
        },
        {
          id: "char-hair-1",
          label: "\u9AEA\u30D1\u30FC\u30C4",
          slot: "hair",
          textureKey: "hair_bob_pink",
          x: 0.44,
          y: 0.448,
          depth: 34,
          scale: 0.56,
          flipX: false,
          groupTag: "character",
          motion: { type: "bob", speed: 1, range: 4 },
          care: { pettable: true, feedable: true, isFood: false }
        },
        {
          id: "char-acc-1",
          label: "\u30EA\u30DC\u30F3",
          slot: "accessory",
          textureKey: "acc_ribbon",
          x: 0.495,
          y: 0.435,
          depth: 36,
          scale: 0.21,
          flipX: false,
          groupTag: "character",
          motion: { type: "bob", speed: 1, range: 4 },
          care: { pettable: true, feedable: false, isFood: false }
        }
      ],
      stickers: []
    };
  }

  // src/audio.ts
  var AudioManager = class {
    scene;
    bgm;
    muted = false;
    started = false;
    constructor(scene) {
      this.scene = scene;
    }
    unlockAndStartBgm() {
      if (this.started) {
        if (this.bgm && !this.bgm.isPlaying && !this.muted) {
          this.bgm.play({ loop: true, volume: 0.34 });
        }
        return;
      }
      this.started = true;
      try {
        if (this.scene.cache.audio.exists("bgm_cozy")) {
          this.bgm = this.scene.sound.add("bgm_cozy", { loop: true, volume: 0.34 });
          if (!this.muted) {
            this.bgm.play();
          }
        }
      } catch {
      }
    }
    setMuted(muted) {
      this.muted = muted;
      try {
        this.scene.sound.mute = muted;
        if (!muted && this.started && this.bgm && !this.bgm.isPlaying) {
          this.bgm.play({ loop: true, volume: 0.34 });
        }
      } catch {
      }
    }
    isMuted() {
      return this.muted;
    }
    playSfx(name) {
      if (this.muted) return;
      try {
        const key = `sfx_${name}`;
        if (this.scene.cache.audio.exists(key)) {
          const vol = name === "click" ? 0.35 : name === "pet" || name === "feed" ? 0.52 : 0.45;
          this.scene.sound.play(key, { volume: vol });
        }
      } catch {
      }
    }
  };

  // src/scenes/RoomScene.ts
  var RoomScene = class extends import_phaser.default.Scene {
    audio;
    settings = createDefaultRoomData().settings;
    items = [];
    stickers = [];
    spriteMap = /* @__PURE__ */ new Map();
    stickerMap = /* @__PURE__ */ new Map();
    mode = "move";
    selectedId = null;
    photoFrame = "polaroid";
    elapsedTime = 0;
    // Emotion expression state
    activeExpression = null;
    activeExpressionTimer = 0;
    photoExpressionOverride = null;
    lastDisplayedExpression = "none";
    // Room backdrop layers
    wallTile;
    wallImage;
    floorTile;
    floorImage;
    roomTrimGraphics;
    selectionGraphics;
    photoFrameGraphics;
    speechBubbleContainer;
    speechBubbleTimer = 0;
    // Dragging & rub/tap state
    draggingItemId = null;
    draggingStickerId = null;
    dragStartPointer = new import_phaser.default.Math.Vector2();
    dragInitialPositions = /* @__PURE__ */ new Map();
    dragMoved = false;
    lastPetSfxAt = 0;
    lastPetParticleAt = 0;
    isPointerDown = false;
    lastRubPointerPos = new import_phaser.default.Math.Vector2(-999, -999);
    hoverRubItemId = null;
    hoverRubLastPos = new import_phaser.default.Math.Vector2();
    hoverRubLastDx = 0;
    hoverRubLastDy = 0;
    hoverRubAccumDist = 0;
    hoverRubReversals = 0;
    hoverRubLastMoveAt = 0;
    hoverRubActiveUntil = 0;
    stateListeners = [];
    expressionListeners = [];
    readyListeners = [];
    isSceneReady = false;
    trimCache = /* @__PURE__ */ new Map();
    loadedCustomDataUrls = /* @__PURE__ */ new Map();
    resizeHandler;
    constructor() {
      super({ key: "RoomScene" });
    }
    preload() {
      for (const bg of WALLPAPER_PRESETS) {
        this.load.image(bg.key, bg.path);
      }
      for (const fl of FLOOR_PRESETS) {
        this.load.image(fl.key, fl.path);
      }
      for (const sp of ALL_SPRITE_PRESETS) {
        this.load.image(sp.key, sp.path);
      }
      this.load.audio("bgm_cozy", "assets/audio/bgm_cozy.mp3");
      this.load.audio("sfx_click", "assets/audio/sfx_click.wav");
      this.load.audio("sfx_place", "assets/audio/sfx_place.wav");
      this.load.audio("sfx_pet", "assets/audio/sfx_pet.wav");
      this.load.audio("sfx_feed", "assets/audio/sfx_feed.wav");
      this.load.audio("sfx_shutter", "assets/audio/sfx_shutter.wav");
      this.load.audio("sfx_swap", "assets/audio/sfx_swap.wav");
    }
    create() {
      this.audio = new AudioManager(this);
      this.spriteMap.clear();
      this.stickerMap.clear();
      this.draggingItemId = null;
      this.draggingStickerId = null;
      this.selectedId = null;
      this.elapsedTime = 0;
      this.activeExpression = null;
      this.activeExpressionTimer = 0;
      this.photoExpressionOverride = null;
      this.lastDisplayedExpression = "none";
      this.roomTrimGraphics = this.add.graphics().setDepth(2);
      this.selectionGraphics = this.add.graphics().setDepth(8e3);
      this.photoFrameGraphics = this.add.graphics().setDepth(9e3);
      const starter = createDefaultRoomData();
      void this.loadRoomData(starter, true);
      this.bindPointerEvents();
      this.resizeHandler = () => {
        this.layoutRoomBackdrop();
        this.refreshAllTransforms();
        this.redrawPhotoFrame();
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        this.stateListeners = [];
        this.expressionListeners = [];
        this.readyListeners = [];
      });
      this.isSceneReady = true;
      for (const cb of this.readyListeners) cb();
      this.readyListeners = [];
    }
    onReady(cb) {
      if (this.isSceneReady) {
        cb();
      } else {
        this.readyListeners.push(cb);
      }
    }
    onStateChange(cb) {
      this.stateListeners.push(cb);
    }
    onExpressionChange(cb) {
      this.expressionListeners.push(cb);
    }
    emitStateChange() {
      for (const cb of this.stateListeners) {
        cb();
      }
    }
    emitExpressionChange() {
      for (const cb of this.expressionListeners) {
        cb();
      }
    }
    getRoomMetrics() {
      const w = Math.max(320, this.scale.width || 1280);
      const h = Math.max(320, this.scale.height || 720);
      const wallH = Math.round(h * 0.44);
      const roomScale = Math.max(0.34, Math.min(1.22, Math.min(w / 1280, h / 720)));
      const stageW = roomScale * 1280;
      const stageH = roomScale * 720;
      return { w, h, wallH, roomScale, stageW, stageH };
    }
    normToScreen(nx, ny) {
      const { w, h, stageW, stageH } = this.getRoomMetrics();
      return {
        x: w * 0.5 + (nx - 0.5) * stageW,
        y: h * 0.5 + (ny - 0.5) * stageH
      };
    }
    screenToNorm(sx, sy) {
      const { w, h, stageW, stageH } = this.getRoomMetrics();
      return {
        x: 0.5 + (sx - w * 0.5) / stageW,
        y: 0.5 + (sy - h * 0.5) / stageH
      };
    }
    async ensureTextureLoaded(key, dataUrl) {
      if (!dataUrl) {
        return key && this.textures.exists(key) ? key : "char_body_chibi";
      }
      let targetKey = key && key.trim() ? key.trim() : `custom_${Date.now()}_${Math.floor(Math.random() * 1e4)}`;
      if (this.textures.exists(targetKey)) {
        if (this.loadedCustomDataUrls.get(targetKey) === dataUrl) {
          return targetKey;
        }
        targetKey = `${targetKey}_${Date.now()}_${Math.floor(Math.random() * 1e4)}`;
      }
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = async () => {
          try {
            if (typeof img.decode === "function") {
              await img.decode();
            }
          } catch {
          }
          if (!this.textures.exists(targetKey)) {
            const w = img.naturalWidth || img.width || 256;
            const h = img.naturalHeight || img.height || 256;
            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext("2d");
            if (ctx) {
              ctx.drawImage(img, 0, 0, w, h);
              this.textures.addCanvas(targetKey, canvas);
            } else {
              this.textures.addImage(targetKey, img);
            }
            this.loadedCustomDataUrls.set(targetKey, dataUrl);
            this.trimCache.delete(targetKey);
          }
          resolve(targetKey);
        };
        img.onerror = () => resolve("char_body_chibi");
        img.src = dataUrl;
      });
    }
    cloneExpressions(exprs) {
      if (!exprs) return void 0;
      const cloned = {};
      for (const [k, v] of Object.entries(exprs)) {
        if (v) {
          cloned[k] = { ...v };
        }
      }
      return cloned;
    }
    async loadRoomData(data, silent = false) {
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
      this.isPointerDown = false;
      this.speechBubbleContainer?.destroy();
      this.speechBubbleContainer = void 0;
      this.speechBubbleTimer = 0;
      this.activeExpression = null;
      this.activeExpressionTimer = 0;
      this.photoExpressionOverride = null;
      this.lastDisplayedExpression = "none";
      this.settings = {
        ...createDefaultRoomData().settings,
        ...data.settings || {}
      };
      this.audio.setMuted(Boolean(this.settings.muted));
      if (data.photoFrame) {
        this.photoFrame = data.photoFrame;
      }
      if (this.settings.wallpaperCustomUrl) {
        this.settings.wallpaperKey = await this.ensureTextureLoaded(
          this.settings.wallpaperKey || "custom_wall",
          this.settings.wallpaperCustomUrl
        );
      }
      if (this.settings.floorCustomUrl) {
        this.settings.floorKey = await this.ensureTextureLoaded(
          this.settings.floorKey || "custom_floor",
          this.settings.floorCustomUrl
        );
      }
      this.layoutRoomBackdrop();
      this.items = (data.items || []).map((item) => ({
        ...item,
        visible: item.visible !== false,
        motion: { ...item.motion || { type: "none", speed: 1, range: 6 } },
        care: { ...item.care || { pettable: false, feedable: false, isFood: false } },
        expressions: this.cloneExpressions(item.expressions)
      }));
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
          if (item.slot === "face" && item.expressions.normal?.textureKey) {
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
        this.audio.playSfx("swap");
      }
      this.emitStateChange();
    }
    async resetToDefault() {
      const def = createDefaultRoomData();
      def.settings.muted = this.settings.muted;
      await this.loadRoomData(def);
      this.showSpeechBubble("\u304A\u90E8\u5C4B\u3092\u521D\u671F\u72B6\u614B\u306B\u3082\u3069\u3057\u305F\u3088\u266A", 0.44, 0.34);
    }
    getRoomData() {
      return {
        format: "pg2v",
        version: 1,
        settings: { ...this.settings },
        items: this.items.map((it) => ({
          ...it,
          motion: { ...it.motion },
          care: { ...it.care },
          expressions: this.cloneExpressions(it.expressions)
        })),
        stickers: this.stickers.map((s) => ({ ...s })),
        photoFrame: this.photoFrame
      };
    }
    getSettings() {
      return { ...this.settings };
    }
    getItems() {
      return this.items;
    }
    getStickers() {
      return this.stickers;
    }
    getMode() {
      return this.mode;
    }
    setMode(mode) {
      this.mode = mode;
      if (mode === "photo") {
        this.selectedId = null;
      } else {
        this.photoExpressionOverride = null;
      }
      this.refreshAllTransforms();
      this.redrawPhotoFrame();
      this.redrawSelectionBox();
      this.audio.playSfx("click");
      this.emitStateChange();
    }
    getSelectedItem() {
      if (!this.selectedId) return null;
      return this.items.find((it) => it.id === this.selectedId) ?? null;
    }
    selectItem(id) {
      this.selectedId = id;
      this.redrawSelectionBox();
      this.emitStateChange();
    }
    layoutRoomBackdrop() {
      const { w, h, wallH } = this.getRoomMetrics();
      const floorH = Math.max(1, h - wallH);
      this.wallTile?.destroy();
      this.wallTile = void 0;
      this.wallImage?.destroy();
      this.wallImage = void 0;
      this.floorTile?.destroy();
      this.floorTile = void 0;
      this.floorImage?.destroy();
      this.floorImage = void 0;
      const wallKey = this.textures.exists(this.settings.wallpaperKey) ? this.settings.wallpaperKey : "wall_pastel_cream";
      const isCustomWall = Boolean(this.settings.wallpaperCustomUrl);
      if (isCustomWall) {
        const img = this.add.image(w / 2, wallH / 2, wallKey).setDepth(0);
        const scaleX = w / Math.max(1, img.width);
        const scaleY = wallH / Math.max(1, img.height);
        const scale = Math.max(scaleX, scaleY);
        img.setScale(scale);
        this.wallImage = img;
      } else {
        const tex = this.textures.get(wallKey).getSourceImage();
        const texH = Math.max(1, tex?.height || 1024);
        const scale = wallH / texH;
        const tile = this.add.tileSprite(w / 2, wallH / 2, w, wallH, wallKey).setDepth(0);
        tile.tileScaleX = scale;
        tile.tileScaleY = scale;
        this.wallTile = tile;
      }
      const floorKey = this.textures.exists(this.settings.floorKey) ? this.settings.floorKey : "floor_warm_wood";
      const isCustomFloor = Boolean(this.settings.floorCustomUrl);
      if (isCustomFloor) {
        const img = this.add.image(w / 2, wallH + floorH / 2, floorKey).setDepth(1);
        const scaleX = w / Math.max(1, img.width);
        const scaleY = floorH / Math.max(1, img.height);
        img.setScale(Math.max(scaleX, scaleY));
        this.floorImage = img;
      } else {
        const scale = Math.max(0.28, Math.min(0.46, h / 1700));
        const tile = this.add.tileSprite(w / 2, wallH + floorH / 2, w, floorH, floorKey).setDepth(1);
        tile.tileScaleX = scale;
        tile.tileScaleY = scale;
        this.floorTile = tile;
      }
      this.roomTrimGraphics.clear();
      this.roomTrimGraphics.fillStyle(8148034, 0.14);
      this.roomTrimGraphics.fillRect(0, wallH, w, 10);
      this.roomTrimGraphics.lineStyle(2, 10187100, 0.35);
      this.roomTrimGraphics.lineBetween(0, wallH, w, wallH);
      this.roomTrimGraphics.fillStyle(16775644, 0.14);
      this.roomTrimGraphics.fillEllipse(w * 0.28, wallH * 0.65, w * 0.42, h * 0.55);
    }
    async setWallpaper(key, customDataUrl) {
      this.settings.wallpaperKey = key;
      this.settings.wallpaperCustomUrl = customDataUrl;
      if (customDataUrl) {
        await this.ensureTextureLoaded(key, customDataUrl);
      }
      this.layoutRoomBackdrop();
      this.audio.playSfx("swap");
      this.emitStateChange();
    }
    async setFloor(key, customDataUrl) {
      this.settings.floorKey = key;
      this.settings.floorCustomUrl = customDataUrl;
      if (customDataUrl) {
        await this.ensureTextureLoaded(key, customDataUrl);
      }
      this.layoutRoomBackdrop();
      this.audio.playSfx("swap");
      this.emitStateChange();
    }
    updateSettings(patch) {
      this.settings = { ...this.settings, ...patch };
      if (typeof patch.muted === "boolean") {
        this.audio.setMuted(patch.muted);
      }
      this.emitStateChange();
    }
    createSpriteEntry(item, phase = 0) {
      let texKey = this.textures.exists(item.textureKey) ? item.textureKey : "char_body_chibi";
      if (item.slot === "face" && !this.textures.exists(item.textureKey) && item.expressions) {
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
      const usePixelPerfect = item.slot === "part" || Boolean(item.customDataUrl || item.expressions) && (item.slot === "face" || item.slot === "body");
      sprite.setInteractive(
        usePixelPerfect ? { useHandCursor: true, pixelPerfect: true, alphaTolerance: 8 } : { useHandCursor: true, pixelPerfect: false }
      );
      sprite.setData("itemId", item.id);
      const initialTarget = item.motion.type === "wander" ? this.pickWanderTarget(item.x, item.y, item.motion.range) : { x: item.x, y: item.y };
      const entry = {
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
        walkFlip: false
      };
      this.spriteMap.set(item.id, entry);
      return entry;
    }
    createStickerEntry(st) {
      const textObj = this.add.text(0, 0, st.emoji, {
        fontSize: "48px",
        fontFamily: "sans-serif"
      }).setOrigin(0.5).setDepth(8500).setInteractive({ useHandCursor: true });
      textObj.setData("stickerId", st.id);
      const entry = { data: st, textObj };
      this.stickerMap.set(st.id, entry);
      return entry;
    }
    addPresetItem(preset) {
      const slot = preset.slot ?? "furniture";
      const maxDepth = this.items.reduce((m, it) => Math.max(m, it.depth), 20);
      const jitterX = (Math.random() - 0.5) * 0.08;
      const jitterY = (Math.random() - 0.5) * 0.06;
      const isCharPart = slot === "body" || slot === "face" || slot === "eyes" || slot === "hair" || slot === "accessory";
      const newItem = {
        id: `item-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
        label: preset.label,
        slot,
        textureKey: preset.key,
        x: import_phaser.default.Math.Clamp(0.45 + jitterX, 0.12, 0.88),
        y: import_phaser.default.Math.Clamp(slot === "furniture" || slot === "food" ? 0.68 + jitterY : 0.52 + jitterY, 0.18, 0.88),
        depth: maxDepth + 2,
        scale: preset.defaultScale ?? 0.42,
        flipX: false,
        groupTag: isCharPart ? "character" : void 0,
        motion: {
          type: isCharPart ? "bob" : "none",
          speed: 1,
          range: isCharPart ? 4 : 6
        },
        care: {
          pettable: isCharPart || preset.key === "furn_plant",
          feedable: slot === "body" || slot === "face" || slot === "eyes" || slot === "hair",
          isFood: slot === "food"
        }
      };
      this.items.push(newItem);
      this.createSpriteEntry(newItem, Math.random() * Math.PI * 2);
      this.selectedId = newItem.id;
      this.refreshAllTransforms();
      this.audio.playSfx("place");
      this.spawnFloatingEmojis(newItem.x, newItem.y, ["\u2728"], 2);
      this.emitStateChange();
    }
    async addCustomItem(label, slot, dataUrl) {
      if (slot === "face") {
        await this.setFaceExpression("normal", dataUrl, label);
        return;
      }
      if (slot === "part") {
        await this.addPartLayer(label, dataUrl);
        return;
      }
      const texKey = `custom_${Date.now()}_${Math.floor(Math.random() * 1e3)}`;
      await this.ensureTextureLoaded(texKey, dataUrl);
      const effectiveSlot = slot === "custom" ? "body" : slot;
      const isCharBodyImport = effectiveSlot === "body";
      let inheritedX = 0.44;
      let inheritedY = effectiveSlot === "eyes" || effectiveSlot === "hair" ? 0.5 : 0.6;
      let inheritedDepth = null;
      if (isCharBodyImport) {
        const toRemove = this.items.filter(
          (it) => it.groupTag === "character" || it.slot === "body" || it.slot === "face" || !it.customDataUrl && (it.slot === "eyes" || it.slot === "hair" || it.slot === "accessory")
        );
        const oldBody = toRemove.find((it) => it.slot === "body");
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
      } else if (effectiveSlot === "eyes" || effectiveSlot === "hair") {
        const existingSlot = this.items.find((it) => it.groupTag === "character" && it.slot === effectiveSlot) ?? this.items.find((it) => it.slot === effectiveSlot);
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
          const body = this.items.find((it) => it.slot === "body");
          if (body) {
            inheritedX = body.x;
            inheritedY = effectiveSlot === "eyes" ? body.y - 0.055 : body.y - 0.06;
          }
        }
      } else if (effectiveSlot === "accessory") {
        const body = this.items.find((it) => it.slot === "body");
        if (body) {
          inheritedX = body.x;
          inheritedY = Math.max(0.18, body.y - 0.14);
        }
      } else {
        inheritedX = 0.48;
        inheritedY = 0.68;
      }
      const maxDepth = this.items.reduce((m, it) => Math.max(m, it.depth), 20);
      const tex = this.textures.get(texKey).getSourceImage();
      const maxDim = Math.max(tex?.width || 256, tex?.height || 256);
      const autoScale = import_phaser.default.Math.Clamp(200 / maxDim, 0.18, 0.85);
      const isCharPart = effectiveSlot === "body" || effectiveSlot === "eyes" || effectiveSlot === "hair" || effectiveSlot === "accessory";
      const newItem = {
        id: `item-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
        label: label || "\u30AB\u30B9\u30BF\u30E0\u30AD\u30E3\u30E9",
        slot: effectiveSlot,
        textureKey: texKey,
        customDataUrl: dataUrl,
        x: inheritedX,
        y: inheritedY,
        depth: inheritedDepth ?? Math.max(30, maxDepth + 2),
        scale: Number(autoScale.toFixed(2)),
        flipX: false,
        groupTag: isCharPart ? "character" : void 0,
        motion: isCharBodyImport ? { type: "wander", speed: 1, range: 10 } : isCharPart ? { type: "bob", speed: 1, range: 4 } : effectiveSlot === "food" ? { type: "bob", speed: 0.9, range: 2 } : { type: "none", speed: 1, range: 6 },
        care: {
          pettable: isCharPart,
          feedable: effectiveSlot === "body" || effectiveSlot === "eyes" || effectiveSlot === "hair",
          isFood: effectiveSlot === "food"
        }
      };
      this.items.push(newItem);
      const entry = this.createSpriteEntry(newItem, Math.random() * Math.PI * 2);
      if (newItem.motion.type === "wander") {
        const target = this.pickWanderTarget(newItem.x, newItem.y, newItem.motion.range);
        entry.wanderTargetX = target.x;
        entry.wanderTargetY = target.y;
        entry.wanderPauseTimer = 0;
      }
      this.selectedId = newItem.id;
      this.refreshAllTransforms();
      this.audio.playSfx("place");
      this.spawnFloatingEmojis(newItem.x, newItem.y, ["\u2728", "\u{1F380}", "\u266A"], 3);
      if (isCharBodyImport) {
        this.showSpeechBubble("\u3088\u308D\u3057\u304F\u306D\u266A \u304A\u3055\u3093\u307D\u3059\u308B\u3088\u301C\uFF01", newItem.x, newItem.y - 0.16);
      }
      this.emitStateChange();
    }
    getFaceLayerItem() {
      return this.items.find((it) => it.slot === "face") ?? null;
    }
    getCharacterBodyItem() {
      return this.items.find((it) => it.groupTag === "character" && it.slot === "body") ?? this.items.find((it) => it.slot === "body") ?? this.items.find((it) => it.groupTag === "character" && it.slot === "part") ?? this.items.find((it) => it.slot === "part") ?? this.items.find((it) => it.groupTag === "character" && it.slot === "face") ?? this.items.find((it) => it.slot === "face") ?? this.items.find((it) => it.groupTag === "character") ?? null;
    }
    getCharacterAnchorItem() {
      return this.getCharacterBodyItem();
    }
    getCharacterLayers() {
      return [...this.items].filter((it) => this.isCharacterItem(it)).sort((a, b) => b.depth - a.depth);
    }
    hasCustomCharacterParts() {
      return this.items.some(
        (it) => this.isCharacterItem(it) && (it.slot === "part" || Boolean(it.customDataUrl) || Boolean(it.expressions))
      );
    }
    hasPresetCharacterEyes() {
      return this.items.some((it) => it.slot === "eyes" && !it.customDataUrl);
    }
    removeBuiltInCharacterParts() {
      const builtIns = this.items.filter(
        (it) => this.isCharacterItem(it) && !it.customDataUrl && !it.expressions && it.slot !== "part"
      );
      const oldBody = builtIns.find((it) => it.slot === "body");
      const inherited = {
        x: oldBody?.x ?? 0.44,
        y: oldBody?.y ?? 0.56,
        motion: oldBody ? { ...oldBody.motion } : { type: "bob", speed: 1, range: 4 },
        flipX: oldBody?.flipX ?? false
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
    getItemSourceDimensions(item) {
      const texKey = item.expressions?.normal?.textureKey ?? (item.expressions ? Object.values(item.expressions).find((ex) => ex && this.textures.exists(ex.textureKey))?.textureKey : void 0) ?? item.textureKey;
      if (!texKey || !this.textures.exists(texKey)) {
        return { width: 0, height: 0 };
      }
      const img = this.textures.get(texKey).getSourceImage();
      return { width: img?.width || 0, height: img?.height || 0 };
    }
    computeLayerPlacement(texKey, excludeId, fallbackPos) {
      const newImg = this.textures.exists(texKey) ? this.textures.get(texKey).getSourceImage() : void 0;
      const fw = newImg?.width || 256;
      const fh = newImg?.height || 256;
      const candidates = this.items.filter(
        (it) => it.id !== excludeId && this.isCharacterItem(it) && (Boolean(it.customDataUrl) || Boolean(it.expressions))
      );
      const anchor = this.getCharacterAnchorItem();
      const ref = (anchor && anchor.id !== excludeId && (anchor.customDataUrl || anchor.expressions) ? anchor : void 0) ?? candidates[0];
      if (ref) {
        const refDim = this.getItemSourceDimensions(ref);
        const sameCanvas = refDim.width > 0 && refDim.height > 0 && Math.abs(fw - refDim.width) <= 8 && Math.abs(fh - refDim.height) <= 8;
        if (sameCanvas) {
          return {
            x: ref.x,
            y: ref.y,
            scale: ref.scale,
            flipX: ref.flipX,
            sameCanvas: true
          };
        }
        const autoScale2 = Number(import_phaser.default.Math.Clamp(220 / Math.max(fw, fh), 0.18, 0.85).toFixed(2));
        return {
          x: ref.x,
          y: ref.y,
          scale: autoScale2,
          flipX: ref.flipX,
          sameCanvas: false
        };
      }
      const autoScale = Number(import_phaser.default.Math.Clamp(220 / Math.max(fw, fh), 0.18, 0.85).toFixed(2));
      return {
        x: fallbackPos?.x ?? 0.44,
        y: fallbackPos?.y ?? 0.56,
        scale: autoScale,
        flipX: fallbackPos?.flipX ?? false,
        sameCanvas: false
      };
    }
    async addPartLayer(label, dataUrl, silent = false) {
      const inherited = this.removeBuiltInCharacterParts();
      const existingAnchor = this.getCharacterAnchorItem();
      let texKey = "";
      let placement = {
        x: existingAnchor?.x ?? inherited.x,
        y: existingAnchor?.y ?? inherited.y,
        scale: existingAnchor?.scale ?? 0.45,
        flipX: existingAnchor?.flipX ?? inherited.flipX,
        sameCanvas: true
      };
      if (dataUrl) {
        texKey = `part_${Date.now()}_${Math.floor(Math.random() * 1e4)}`;
        await this.ensureTextureLoaded(texKey, dataUrl);
        placement = this.computeLayerPlacement(texKey, void 0, {
          x: existingAnchor?.x ?? inherited.x,
          y: existingAnchor?.y ?? inherited.y,
          flipX: existingAnchor?.flipX ?? inherited.flipX
        });
      }
      const maxCharDepth = this.items.filter((it) => this.isCharacterItem(it)).reduce((m, it) => Math.max(m, it.depth), 28);
      const isFirstAnchor = !existingAnchor;
      const anchorMotion = isFirstAnchor ? inherited.motion.type === "wander" ? { ...inherited.motion } : { type: "bob", speed: 1, range: 4 } : { type: "none", speed: 1, range: 4 };
      const cleanLabel = label.trim().slice(0, 24) || `\u30D1\u30FC\u30C4${this.getCharacterLayers().length + 1}`;
      const newItem = {
        id: `part-${Date.now()}-${Math.floor(Math.random() * 1e4)}`,
        label: cleanLabel,
        slot: "part",
        textureKey: texKey,
        customDataUrl: dataUrl,
        visible: true,
        x: placement.x,
        y: placement.y,
        depth: maxCharDepth + 2,
        scale: placement.scale,
        flipX: placement.flipX,
        groupTag: "character",
        motion: anchorMotion,
        care: {
          pettable: true,
          feedable: true,
          isFood: false
        }
      };
      this.items.push(newItem);
      const entry = this.createSpriteEntry(newItem, 0);
      if (newItem.motion.type === "wander") {
        const target = this.pickWanderTarget(newItem.x, newItem.y, newItem.motion.range);
        entry.wanderTargetX = target.x;
        entry.wanderTargetY = target.y;
        entry.wanderPauseTimer = 0;
      }
      this.selectedId = newItem.id;
      this.refreshAllTransforms();
      if (!silent) {
        this.audio.playSfx("place");
        if (dataUrl) {
          this.spawnFloatingEmojis(newItem.x, newItem.y, ["\u2728", "\u{1F380}", "\u266A"], 3);
        }
        this.emitStateChange();
      }
      return newItem;
    }
    async addPartLayersBatch(entries) {
      if (entries.length === 0) return 0;
      let lastItem = null;
      for (const item of entries) {
        lastItem = await this.addPartLayer(item.label, item.dataUrl, true);
      }
      if (lastItem) {
        this.audio.playSfx("place");
        this.spawnFloatingEmojis(lastItem.x, lastItem.y, ["\u2728", "\u{1F380}", "\u266A"], 4);
        this.showSpeechBubble(`${entries.length}\u500B\u306E\u30D1\u30FC\u30C4\u3092\u8FFD\u52A0\u3057\u305F\u3088\u266A`, lastItem.x, lastItem.y - 0.16);
        this.emitStateChange();
      }
      return entries.length;
    }
    async replacePartLayerImage(id, dataUrl, newLabel) {
      const item = this.items.find((it) => it.id === id);
      if (!item) return;
      if (item.slot === "face") {
        await this.setFaceExpression("normal", dataUrl, newLabel || item.label);
        return;
      }
      const hadImage = Boolean(item.customDataUrl);
      const texKey = `part_${Date.now()}_${Math.floor(Math.random() * 1e4)}`;
      await this.ensureTextureLoaded(texKey, dataUrl);
      if (!hadImage) {
        const placement = this.computeLayerPlacement(texKey, item.id, {
          x: item.x,
          y: item.y,
          flipX: item.flipX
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
      this.audio.playSfx("swap");
      this.spawnFloatingEmojis(item.x, item.y - 0.04, ["\u2728", "\u266A"], 2);
      this.emitStateChange();
    }
    clearPartLayerImage(id) {
      const item = this.items.find((it) => it.id === id);
      if (!item || item.slot !== "part") return;
      item.customDataUrl = void 0;
      item.textureKey = "";
      this.refreshAllTransforms();
      this.audio.playSfx("click");
      this.emitStateChange();
    }
    renameItem(id, newLabel) {
      const item = this.items.find((it) => it.id === id);
      const trimmed = newLabel.trim();
      if (!item || !trimmed) return;
      item.label = trimmed.slice(0, 24);
      this.emitStateChange();
    }
    toggleItemVisibility(id) {
      const item = this.items.find((it) => it.id === id);
      if (!item) return true;
      const nextVisible = item.visible === false;
      item.visible = nextVisible;
      this.refreshAllTransforms();
      this.audio.playSfx("click");
      this.emitStateChange();
      return nextVisible;
    }
    swapCharacterLayerOrder(id, dir) {
      const sorted = this.items.filter((it) => this.isCharacterItem(it)).sort((a, b) => a.depth - b.depth);
      const idx = sorted.findIndex((it) => it.id === id);
      if (idx === -1) return;
      const targetIdx = dir === "up" ? idx + 1 : idx - 1;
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
      this.audio.playSfx("click");
      this.emitStateChange();
    }
    nudgeItem(id, dx, dy) {
      const item = this.items.find((it) => it.id === id);
      if (!item) return;
      item.x = import_phaser.default.Math.Clamp(item.x + dx, 0.06, 0.94);
      item.y = import_phaser.default.Math.Clamp(item.y + dy, 0.12, 0.92);
      this.refreshAllTransforms();
      this.emitStateChange();
    }
    alignPartToAnchor(id) {
      const item = this.items.find((it) => it.id === id);
      const anchor = this.getCharacterAnchorItem();
      if (!item || !anchor || item.id === anchor.id) return;
      item.x = anchor.x;
      item.y = anchor.y;
      item.flipX = anchor.flipX;
      const itemDim = this.getItemSourceDimensions(item);
      const anchorDim = this.getItemSourceDimensions(anchor);
      if (itemDim.width > 0 && anchorDim.width > 0 && Math.abs(itemDim.width - anchorDim.width) <= 8 && Math.abs(itemDim.height - anchorDim.height) <= 8) {
        item.scale = anchor.scale;
      }
      this.refreshAllTransforms();
      this.audio.playSfx("swap");
      this.emitStateChange();
    }
    scaleCharacterGroup(newScale) {
      const anchor = this.getCharacterAnchorItem();
      if (!anchor) return;
      const oldScale = anchor.scale || 0.4;
      const clamped = import_phaser.default.Math.Clamp(newScale, 0.12, 1.8);
      const ratio = oldScale > 0 ? clamped / oldScale : 1;
      anchor.scale = clamped;
      for (const other of this.items) {
        if (other.id !== anchor.id && other.groupTag === "character") {
          other.scale = Number(import_phaser.default.Math.Clamp(other.scale * ratio, 0.1, 2).toFixed(3));
          other.x = import_phaser.default.Math.Clamp(anchor.x + (other.x - anchor.x) * ratio, 0.08, 0.92);
          other.y = import_phaser.default.Math.Clamp(anchor.y + (other.y - anchor.y) * ratio, 0.12, 0.92);
        }
      }
      this.refreshAllTransforms();
      this.emitStateChange();
    }
    isCharacterWalking() {
      const body = this.getCharacterAnchorItem();
      if (body) {
        const entry = this.spriteMap.get(body.id);
        if (entry) return entry.isWanderingMove;
      }
      for (const entry of this.spriteMap.values()) {
        if (entry.data.groupTag === "character" && entry.isWanderingMove) {
          return true;
        }
      }
      return false;
    }
    getCharacterWalkFlip() {
      const body = this.getCharacterAnchorItem();
      if (body) {
        const entry = this.spriteMap.get(body.id);
        if (entry) return entry.walkFlip;
      }
      return false;
    }
    isCharacterItem(item) {
      return item.groupTag === "character" || item.slot === "body" || item.slot === "face" || item.slot === "eyes" || item.slot === "hair" || item.slot === "accessory" || item.slot === "part";
    }
    getCharacterEyesItem() {
      return this.items.find((it) => it.groupTag === "character" && it.slot === "eyes") ?? this.items.find((it) => it.slot === "eyes") ?? null;
    }
    getActiveEyeTexture() {
      const eyes = this.getCharacterEyesItem();
      if (!eyes) return null;
      const entry = this.spriteMap.get(eyes.id);
      return entry?.sprite.texture?.key ?? eyes.textureKey;
    }
    getActiveFaceTexture() {
      const face = this.getFaceLayerItem();
      if (!face) return null;
      const entry = this.spriteMap.get(face.id);
      if (!entry) return null;
      return entry.sprite.visible ? entry.sprite.texture?.key ?? null : null;
    }
    pauseCharacterWanderBriefly(seconds) {
      const body = this.getCharacterAnchorItem();
      if (body) {
        const entry = this.spriteMap.get(body.id);
        if (entry && entry.data.motion.type === "wander") {
          entry.wanderPauseTimer = Math.max(entry.wanderPauseTimer, seconds);
          entry.isWanderingMove = false;
        }
      }
      for (const entry of this.spriteMap.values()) {
        if (entry.data.groupTag === "character" && entry.data.motion.type === "wander") {
          entry.wanderPauseTimer = Math.max(entry.wanderPauseTimer, seconds);
          entry.isWanderingMove = false;
        }
      }
    }
    resolvePresetEyeTexture(baseKey, state) {
      if (state === "happy" || state === "eat") {
        return baseKey === "eyes_wink" ? "eyes_cat" : "eyes_wink";
      }
      if (state === "tap") {
        return baseKey === "eyes_cat" ? "eyes_wink" : "eyes_cat";
      }
      return baseKey;
    }
    getDesiredCharacterState() {
      if (this.mode === "photo" && this.photoExpressionOverride) {
        return this.photoExpressionOverride;
      }
      if (this.activeExpression && this.activeExpressionTimer > 0) {
        return this.activeExpression;
      }
      if (this.isCharacterWalking()) {
        return "walk";
      }
      return "normal";
    }
    getDesiredExpression(faceItem) {
      const exprs = faceItem.expressions;
      if (!exprs) {
        return faceItem.customDataUrl ? "normal" : null;
      }
      if (this.mode === "photo" && this.photoExpressionOverride) {
        if (exprs[this.photoExpressionOverride]) return this.photoExpressionOverride;
      }
      if (this.activeExpression && this.activeExpressionTimer > 0) {
        if (this.activeExpression === "tap") {
          if (exprs.happy) return "happy";
          if (exprs.eat) return "eat";
          if (exprs.walk) return "walk";
          if (exprs.normal) return "normal";
        } else if (exprs[this.activeExpression]) {
          return this.activeExpression;
        } else if (this.activeExpression === "eat" && exprs.happy) {
          return "happy";
        } else if (this.activeExpression === "happy" && exprs.eat) {
          return "eat";
        }
      }
      if (this.isCharacterWalking() && exprs.walk) {
        return "walk";
      }
      if (exprs.normal) {
        return "normal";
      }
      return null;
    }
    getCurrentExpression() {
      const face = this.getFaceLayerItem();
      if (face) {
        return this.getDesiredExpression(face) ?? "none";
      }
      const eyes = this.getCharacterEyesItem();
      const body = this.getCharacterAnchorItem();
      if (!eyes && !body) return "none";
      const state = this.getDesiredCharacterState();
      if (!state) return "none";
      return state === "tap" ? "happy" : state;
    }
    getPhotoExpression() {
      return this.photoExpressionOverride;
    }
    setPhotoExpression(expr) {
      this.photoExpressionOverride = expr;
      this.refreshAllTransforms();
      this.audio.playSfx("swap");
      this.emitStateChange();
    }
    triggerExpressionPreview(expr, duration = 1.6) {
      this.activeExpression = expr;
      this.activeExpressionTimer = duration;
      this.refreshAllTransforms();
      this.emitStateChange();
    }
    toggleCharacterWander() {
      const target = this.getCharacterAnchorItem() ?? this.getFaceLayerItem();
      if (!target) return false;
      const isNowWander = target.motion.type !== "wander";
      if (isNowWander) {
        target.motion = {
          ...target.motion,
          type: "wander",
          range: Math.max(10, target.motion.range || 10)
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
          type: "bob",
          range: Math.min(8, target.motion.range || 4)
        };
        const entry = this.spriteMap.get(target.id);
        if (entry) {
          entry.isWanderingMove = false;
        }
      }
      this.audio.playSfx("click");
      this.refreshAllTransforms();
      this.emitStateChange();
      return isNowWander;
    }
    async setFaceExpression(exprType, dataUrl, label) {
      const texKey = `face_${exprType}_${Date.now()}_${Math.floor(Math.random() * 1e3)}`;
      await this.ensureTextureLoaded(texKey, dataUrl);
      let faceItem = this.getFaceLayerItem();
      const anchor = this.getCharacterAnchorItem();
      if (!faceItem) {
        const presetEyes = this.items.filter((it) => it.slot === "eyes" && !it.customDataUrl);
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
        const faceImg = this.textures.get(texKey).getSourceImage();
        const fw = faceImg?.width || 256;
        const fh = faceImg?.height || 256;
        let x = 0.44;
        let y = 0.54;
        let scale = Number(import_phaser.default.Math.Clamp(180 / Math.max(fw, fh), 0.18, 0.85).toFixed(2));
        let depth = this.items.reduce((m, it) => Math.max(m, it.depth), 20) + 2;
        let flipX = false;
        if (anchor) {
          const anchorDim = this.getItemSourceDimensions(anchor);
          const sameCanvas = anchorDim.width > 0 && anchorDim.height > 0 && Math.abs(fw - anchorDim.width) <= 8 && Math.abs(fh - anchorDim.height) <= 8;
          if (sameCanvas) {
            x = anchor.x;
            y = anchor.y;
            scale = anchor.scale;
          } else {
            x = anchor.x;
            const offsetY = anchor.customDataUrl ? -0.045 : -8e-3;
            y = Math.max(0.16, anchor.y + offsetY);
            scale = Number(import_phaser.default.Math.Clamp(140 / Math.max(fw, fh), 0.16, 0.85).toFixed(2));
          }
          const hasCustomParts = this.items.some((it) => it.slot === "part");
          const maxCharDepth = this.items.filter((it) => this.isCharacterItem(it)).reduce((m, it) => Math.max(m, it.depth), anchor.depth);
          depth = hasCustomParts ? maxCharDepth + 2 : anchor.depth + 1;
          flipX = anchor.flipX;
        }
        faceItem = {
          id: `char-face-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
          label: "\u9854\uFF08\u611F\u60C5\u5DEE\u5206\uFF09",
          slot: "face",
          textureKey: texKey,
          customDataUrl: exprType === "normal" ? dataUrl : void 0,
          visible: true,
          x,
          y,
          depth,
          scale,
          flipX,
          groupTag: "character",
          motion: { type: "none", speed: 1, range: 4 },
          care: { pettable: true, feedable: true, isFood: false },
          expressions: {
            [exprType]: { textureKey: texKey, customDataUrl: dataUrl, label: label || exprType }
          }
        };
        this.items.push(faceItem);
        this.createSpriteEntry(faceItem, 0);
      } else {
        faceItem.expressions = {
          ...faceItem.expressions || {},
          [exprType]: { textureKey: texKey, customDataUrl: dataUrl, label: label || exprType }
        };
        if (exprType === "normal") {
          faceItem.textureKey = texKey;
          faceItem.customDataUrl = dataUrl;
        }
        faceItem.visible = true;
      }
      if (exprType === "walk" && anchor && (anchor.motion.type === "bob" || anchor.motion.type === "none")) {
        anchor.motion = { ...anchor.motion, type: "wander", range: Math.max(10, anchor.motion.range || 10) };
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
      this.audio.playSfx("place");
      this.spawnFloatingEmojis(faceItem.x, faceItem.y - 0.05, ["\u2728", "\u{1F60A}", "\u{1F496}"], 3);
      this.refreshAllTransforms();
      this.emitStateChange();
    }
    clearFaceExpression(exprType) {
      const faceItem = this.getFaceLayerItem();
      if (!faceItem || !faceItem.expressions) return;
      delete faceItem.expressions[exprType];
      if (exprType === "normal") {
        faceItem.customDataUrl = void 0;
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
      this.audio.playSfx("click");
      this.refreshAllTransforms();
      this.emitStateChange();
    }
    flipCharacterGroup(itemId) {
      const item = this.items.find((it) => it.id === itemId);
      if (!item) return;
      if (this.settings.groupMoveCharacter && item.groupTag === "character") {
        const anchor = this.getCharacterAnchorItem();
        const pivotX = anchor ? anchor.x : item.x;
        for (const it of this.items) {
          if (it.groupTag === "character") {
            it.flipX = !it.flipX;
            if (it.id !== anchor?.id) {
              it.x = import_phaser.default.Math.Clamp(pivotX - (it.x - pivotX), 0.08, 0.92);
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
    scaleItemWithGroup(itemId, newScale) {
      const item = this.items.find((it) => it.id === itemId);
      if (!item) return;
      const oldScale = item.scale || 0.4;
      const clamped = import_phaser.default.Math.Clamp(newScale, 0.12, 1.8);
      const ratio = oldScale > 0 ? clamped / oldScale : 1;
      item.scale = clamped;
      const anchor = this.getCharacterAnchorItem();
      if (this.settings.groupMoveCharacter && item.id === anchor?.id && item.groupTag === "character") {
        for (const other of this.items) {
          if (other.id !== item.id && other.groupTag === "character") {
            other.scale = Number(import_phaser.default.Math.Clamp(other.scale * ratio, 0.1, 2).toFixed(3));
            other.x = import_phaser.default.Math.Clamp(item.x + (other.x - item.x) * ratio, 0.08, 0.92);
            other.y = import_phaser.default.Math.Clamp(item.y + (other.y - item.y) * ratio, 0.12, 0.92);
          }
        }
      }
      this.refreshAllTransforms();
      this.emitStateChange();
    }
    swapCharacterSlot(slot, preset) {
      const existing = this.items.find((it) => it.groupTag === "character" && it.slot === slot) ?? this.items.find((it) => it.slot === slot);
      if (existing) {
        existing.textureKey = preset.key;
        existing.customDataUrl = void 0;
        existing.label = preset.label;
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
        if (slot === "eyes") {
          this.activeExpression = null;
          this.activeExpressionTimer = 0;
        }
        this.selectedId = existing.id;
        this.refreshAllTransforms();
        this.audio.playSfx("swap");
        this.spawnFloatingEmojis(existing.x, existing.y - 0.04, ["\u2728", "\u{1F495}"], 3);
        this.emitStateChange();
        return;
      }
      const anchor = this.getCharacterAnchorItem();
      const baseX = anchor ? anchor.x : 0.44;
      const baseY = anchor ? anchor.y : 0.57;
      const offsetY = slot === "eyes" ? -0.055 : slot === "hair" ? -0.06 : slot === "accessory" ? -0.165 : 0;
      const depthBase = anchor ? anchor.depth : 30;
      const depthOffset = slot === "eyes" ? 2 : slot === "hair" ? 4 : slot === "accessory" ? 6 : 0;
      const newItem = {
        id: `char-${slot}-${Date.now()}`,
        label: preset.label,
        slot,
        textureKey: preset.key,
        visible: true,
        x: baseX,
        y: baseY + offsetY,
        depth: depthBase + depthOffset,
        scale: preset.defaultScale ?? 0.42,
        flipX: false,
        groupTag: "character",
        motion: { type: "bob", speed: 1, range: 4 },
        care: {
          pettable: true,
          feedable: slot !== "accessory",
          isFood: false
        }
      };
      this.items.push(newItem);
      this.createSpriteEntry(newItem, 0);
      this.selectedId = newItem.id;
      this.refreshAllTransforms();
      this.audio.playSfx("swap");
      this.emitStateChange();
    }
    updateItem(id, patch) {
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
        care: item.care
      });
      const entry = this.spriteMap.get(id);
      if (entry) {
        entry.sprite.setDepth(item.depth);
        entry.sprite.setFlipX(item.flipX);
        if (item.motion.type === "wander" && prevMotionType !== "wander") {
          const next = this.pickWanderTarget(item.x, item.y, item.motion.range);
          entry.wanderTargetX = next.x;
          entry.wanderTargetY = next.y;
          entry.wanderPauseTimer = 0;
        }
      }
      this.refreshAllTransforms();
      this.emitStateChange();
    }
    moveItemLayer(id, dir) {
      const item = this.items.find((it) => it.id === id);
      if (!item) return;
      const sorted = [...this.items].sort((a, b) => a.depth - b.depth);
      const idx = sorted.findIndex((it) => it.id === id);
      if (idx === -1) return;
      if (dir === "up" && idx < sorted.length - 1) {
        const next = sorted[idx + 1];
        const tmp = item.depth;
        item.depth = next.depth === tmp ? tmp + 1 : next.depth;
        next.depth = tmp;
      } else if (dir === "down" && idx > 0) {
        const prev = sorted[idx - 1];
        const tmp = item.depth;
        item.depth = prev.depth === tmp ? Math.max(5, tmp - 1) : prev.depth;
        prev.depth = tmp;
      } else if (dir === "top") {
        const maxD = sorted[sorted.length - 1].depth;
        item.depth = maxD + 2;
      } else if (dir === "bottom") {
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
      this.audio.playSfx("click");
      this.emitStateChange();
    }
    deleteItem(id) {
      const idx = this.items.findIndex((it) => it.id === id);
      if (idx === -1) return;
      const removed = this.items[idx];
      const wasAnchor = this.getCharacterAnchorItem()?.id === id;
      const removedEntry = this.spriteMap.get(id);
      const prevWalkFlip = removedEntry?.walkFlip ?? false;
      this.items.splice(idx, 1);
      if (removedEntry) {
        removedEntry.sprite.destroy();
        this.spriteMap.delete(id);
      }
      if (wasAnchor && removed.motion.type === "wander") {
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
      this.audio.playSfx("click");
      this.refreshAllTransforms();
      this.redrawSelectionBox();
      this.emitStateChange();
    }
    addSticker(emoji) {
      const st = {
        id: `st-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
        emoji,
        x: import_phaser.default.Math.Clamp(0.45 + (Math.random() - 0.5) * 0.25, 0.12, 0.88),
        y: import_phaser.default.Math.Clamp(0.42 + (Math.random() - 0.5) * 0.25, 0.15, 0.85),
        scale: 1
      };
      this.stickers.push(st);
      this.createStickerEntry(st);
      this.refreshAllTransforms();
      this.audio.playSfx("place");
      this.emitStateChange();
    }
    clearStickers() {
      this.stickers = [];
      for (const st of this.stickerMap.values()) {
        st.textObj.destroy();
      }
      this.stickerMap.clear();
      this.audio.playSfx("click");
      this.emitStateChange();
    }
    setPhotoFrame(frame) {
      this.photoFrame = frame;
      this.redrawPhotoFrame();
      this.audio.playSfx("click");
      this.emitStateChange();
    }
    getPhotoFrame() {
      return this.photoFrame;
    }
    async captureSnapshot() {
      this.audio.playSfx("shutter");
      const { w, h } = this.getRoomMetrics();
      return new Promise((resolve) => {
        this.selectionGraphics.clear();
        this.time.delayedCall(20, () => {
          this.game.renderer.snapshot((image) => {
            const el = image;
            const flash = this.add.rectangle(w / 2, h / 2, w, h, 16777215, 0.85).setDepth(9500);
            this.tweens.add({
              targets: flash,
              alpha: 0,
              duration: 280,
              onComplete: () => flash.destroy()
            });
            resolve(el?.src || "");
          });
        });
      });
    }
    pickTopItemFromOver(currentlyOver) {
      const hitItems = currentlyOver.map((go) => {
        const id = go.getData("itemId");
        if (!id) return void 0;
        const entry = this.spriteMap.get(id);
        if (!entry || !entry.sprite.visible) return void 0;
        return entry.data;
      }).filter((it) => Boolean(it)).sort((a, b) => b.depth - a.depth);
      return hitItems[0] ?? null;
    }
    bindPointerEvents() {
      this.input.on("pointerdown", (pointer, currentlyOver) => {
        this.audio.unlockAndStartBgm();
        this.isPointerDown = true;
        this.dragMoved = false;
        this.dragStartPointer.set(pointer.x, pointer.y);
        this.lastRubPointerPos.set(pointer.x, pointer.y);
        const { w, h } = this.getRoomMetrics();
        const stickerGo = currentlyOver.find((go) => go.getData("stickerId"));
        if (stickerGo && this.mode === "photo") {
          const stId = stickerGo.getData("stickerId");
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
          if (this.mode === "move") {
            this.selectItem(null);
          }
          return;
        }
        if (this.mode === "pet") {
          this.triggerPetReaction(topItem, pointer.x / w, pointer.y / h, false);
          return;
        }
        if (this.mode === "feed") {
          if (topItem.care.isFood) {
            this.draggingItemId = topItem.id;
            this.dragInitialPositions.clear();
            this.dragInitialPositions.set(topItem.id, { x: topItem.x, y: topItem.y });
          } else {
            this.triggerFeedReaction(topItem);
          }
          return;
        }
        this.selectItem(topItem.id);
        this.draggingItemId = topItem.id;
        this.dragInitialPositions.clear();
        if (this.settings.groupMoveCharacter && topItem.groupTag === "character") {
          for (const it of this.items) {
            if (it.groupTag === "character") {
              this.dragInitialPositions.set(it.id, { x: it.x, y: it.y });
            }
          }
        } else {
          this.dragInitialPositions.set(topItem.id, { x: topItem.x, y: topItem.y });
        }
      });
      this.input.on("pointermove", (pointer, currentlyOver) => {
        const { w, h } = this.getRoomMetrics();
        const hitItem = this.pickTopItemFromOver(currentlyOver);
        if (this.isPointerDown && this.mode === "pet") {
          if (hitItem && Math.hypot(pointer.x - this.lastRubPointerPos.x, pointer.y - this.lastRubPointerPos.y) >= 2) {
            this.lastRubPointerPos.set(pointer.x, pointer.y);
            this.triggerPetReaction(hitItem, pointer.x / w, pointer.y / h, true);
          }
          return;
        }
        if (this.isPointerDown && !this.draggingItemId && !this.draggingStickerId) {
          if ((this.mode === "move" || this.mode === "photo") && hitItem && this.settings.globalPetEnabled && hitItem.care.pettable && this.isCharacterItem(hitItem) && Math.hypot(pointer.x - this.lastRubPointerPos.x, pointer.y - this.lastRubPointerPos.y) >= 3) {
            this.lastRubPointerPos.set(pointer.x, pointer.y);
            this.triggerPetReaction(hitItem, pointer.x / w, pointer.y / h, true);
          }
          return;
        }
        if (!this.isPointerDown) {
          if ((this.mode === "move" || this.mode === "pet") && this.settings.globalPetEnabled && hitItem && hitItem.care.pettable && this.isCharacterItem(hitItem)) {
            const now = this.time.now;
            const targetKey = hitItem.groupTag === "character" ? "character" : hitItem.id;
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
            if (stepDist < 3) return;
            if (this.hoverRubLastDx !== 0 && dx * this.hoverRubLastDx < -6 || this.hoverRubLastDy !== 0 && dy * this.hoverRubLastDy < -6) {
              this.hoverRubReversals += 1;
            }
            this.hoverRubAccumDist += stepDist;
            this.hoverRubLastDx = dx;
            this.hoverRubLastDy = dy;
            this.hoverRubLastPos.set(pointer.x, pointer.y);
            this.hoverRubLastMoveAt = now;
            if (this.hoverRubReversals >= 1 && this.hoverRubAccumDist >= 40) {
              this.hoverRubActiveUntil = now + 750;
            }
            if (now <= this.hoverRubActiveUntil && Math.hypot(pointer.x - this.lastRubPointerPos.x, pointer.y - this.lastRubPointerPos.y) >= 3) {
              this.lastRubPointerPos.set(pointer.x, pointer.y);
              this.triggerPetReaction(hitItem, pointer.x / w, pointer.y / h, true);
            }
          } else {
            this.hoverRubItemId = null;
          }
          return;
        }
        const moveDist = Math.hypot(pointer.x - this.dragStartPointer.x, pointer.y - this.dragStartPointer.y);
        if (!this.dragMoved && moveDist <= 7) {
          return;
        }
        this.dragMoved = true;
        const dxNorm = (pointer.x - this.dragStartPointer.x) / w;
        const dyNorm = (pointer.y - this.dragStartPointer.y) / h;
        if (this.draggingStickerId) {
          const init = this.dragInitialPositions.get(this.draggingStickerId);
          const st = this.stickers.find((s) => s.id === this.draggingStickerId);
          if (init && st) {
            st.x = import_phaser.default.Math.Clamp(init.x + dxNorm, 0.06, 0.94);
            st.y = import_phaser.default.Math.Clamp(init.y + dyNorm, 0.08, 0.92);
            this.refreshAllTransforms();
          }
          return;
        }
        if (this.draggingItemId) {
          for (const [id, init] of this.dragInitialPositions.entries()) {
            const it = this.items.find((item) => item.id === id);
            if (it) {
              it.x = import_phaser.default.Math.Clamp(init.x + dxNorm, 0.06, 0.94);
              it.y = import_phaser.default.Math.Clamp(init.y + dyNorm, 0.12, 0.92);
            }
          }
          this.refreshAllTransforms();
        }
      });
      this.input.on("pointerup", (pointer) => {
        const { w, h } = this.getRoomMetrics();
        if (this.draggingItemId) {
          const dragged = this.items.find((it) => it.id === this.draggingItemId);
          if (dragged && dragged.care.isFood) {
            const target = this.findNearestFeedable(dragged);
            if (target && (this.mode === "feed" || this.dragMoved)) {
              if (this.mode === "feed" && !this.dragMoved) {
                this.triggerFeedReaction(target, dragged);
              } else {
                const dist = Math.hypot(dragged.x - target.x, dragged.y - target.y);
                if (dist < 0.16) {
                  this.triggerFeedReaction(target, dragged);
                  const init = this.dragInitialPositions.get(dragged.id);
                  if (init) {
                    dragged.x = init.x;
                    dragged.y = init.y;
                  }
                }
              }
            }
          } else if (dragged && !this.dragMoved) {
            if (this.mode === "move" || this.mode === "photo" && this.photoExpressionOverride === null) {
              if (this.isCharacterItem(dragged)) {
                this.triggerTapReaction(dragged, pointer.x / w, pointer.y / h);
              } else if (dragged.care.pettable && this.settings.globalPetEnabled) {
                this.triggerPetReaction(dragged, pointer.x / w, pointer.y / h, false);
              }
            }
          }
          if (this.dragMoved) {
            for (const id of this.dragInitialPositions.keys()) {
              const entry = this.spriteMap.get(id);
              if (entry && entry.data.motion.type === "wander") {
                entry.wanderTargetX = entry.data.x;
                entry.wanderTargetY = entry.data.y;
                entry.wanderPauseTimer = 0.6;
                entry.isWanderingMove = false;
              }
            }
            this.audio.playSfx("place");
            this.emitStateChange();
          }
        }
        this.isPointerDown = false;
        this.draggingItemId = null;
        this.draggingStickerId = null;
        this.dragInitialPositions.clear();
      });
    }
    findNearestFeedable(food) {
      let best = null;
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
    triggerTapReaction(item, normX, normY) {
      const canAffection = this.settings.globalPetEnabled && item.care.pettable;
      this.audio.playSfx(canAffection ? "pet" : "swap");
      if (canAffection) {
        this.settings.affection += 1;
      }
      this.spawnFloatingEmojis(normX, normY - 0.04, ["\u2728", "\u{1F495}", "\u266A", "\u{1F60A}"], 3);
      const reactIds = item.groupTag === "character" ? this.items.filter((it) => it.groupTag === "character").map((it) => it.id) : [item.id];
      for (const id of reactIds) {
        const entry = this.spriteMap.get(id);
        if (entry) {
          entry.reactTimer = 0.28;
          entry.reactScaleBoost = 0.11;
        }
      }
      this.pauseCharacterWanderBriefly(0.9);
      this.activeExpression = "tap";
      this.activeExpressionTimer = 1.7;
      this.refreshAllTransforms();
      const lines = ["\u3048\u3078\u3078\u266A", "\u306A\u3042\u306B\uFF1F\u2728", "\u3075\u3075\u3063\u2661", "\u308F\u3041\u3001\u3088\u3093\u3060\uFF1F\u266A"];
      const msg = lines[Math.floor(Math.random() * lines.length)];
      this.showSpeechBubble(msg, item.x, item.y - 0.16);
      this.emitStateChange();
    }
    triggerPetReaction(item, normX, normY, isRub = false) {
      if (!this.settings.globalPetEnabled || !item.care.pettable) {
        if (!isRub) {
          this.showSpeechBubble("\u3053\u306E\u30D1\u30FC\u30C4\u306F\u300C\u306A\u3067\u308B\u300D\u30AA\u30D5\u4E2D\u3060\u3088", normX, normY - 0.08);
        }
        return;
      }
      const now = this.time.now;
      if (!isRub || now - this.lastPetSfxAt > 260) {
        this.lastPetSfxAt = now;
        this.audio.playSfx("pet");
        this.settings.affection += 1;
        this.emitStateChange();
      }
      if (!isRub || now - this.lastPetParticleAt > 140) {
        this.lastPetParticleAt = now;
        this.spawnFloatingEmojis(normX, normY - 0.03, ["\u{1F496}", "\u2728", "\u{1F60A}", "\u{1F338}", "\u266A"], isRub ? 2 : 4);
      }
      const reactIds = item.groupTag === "character" ? this.items.filter((it) => it.groupTag === "character").map((it) => it.id) : [item.id];
      for (const id of reactIds) {
        const entry = this.spriteMap.get(id);
        if (entry) {
          entry.reactTimer = 0.25;
          entry.reactScaleBoost = 0.09;
        }
      }
      if (this.isCharacterItem(item)) {
        this.pauseCharacterWanderBriefly(isRub ? 0.6 : 1);
        this.activeExpression = "happy";
        this.activeExpressionTimer = isRub ? 1.4 : 1.8;
        this.refreshAllTransforms();
      }
      if (!isRub) {
        const lines = ["\u306A\u3067\u306A\u3067\u3046\u308C\u3057\u3044\u266A", "\u3048\u3078\u3078\u3001\u307D\u304B\u307D\u304B\u2661", "\u308F\u3041\u3001\u306A\u3067\u3066\u304F\u308C\u305F\uFF01", "\u3054\u304D\u3052\u3093\u301C\u2728"];
        const msg = lines[Math.floor(Math.random() * lines.length)];
        this.showSpeechBubble(msg, item.x, item.y - 0.16);
      }
    }
    triggerFeedReaction(target, food) {
      if (!this.settings.globalFeedEnabled || !target.care.feedable) {
        this.showSpeechBubble("\u300C\u3054\u306F\u3093\u300D\u53CD\u5FDC\u306F\u30AA\u30D5\u4E2D\u3060\u3088", target.x, target.y - 0.14);
        return;
      }
      this.audio.playSfx("feed");
      this.settings.affection += 2;
      this.emitStateChange();
      const emojis = food?.textureKey === "food_pudding" ? ["\u{1F36E}", "\u{1F496}", "\u{1F60B}", "\u2728"] : food?.textureKey === "food_pancake" ? ["\u{1F95E}", "\u{1F496}", "\u{1F60B}", "\u{1F353}"] : ["\u{1F370}", "\u{1F496}", "\u{1F60B}", "\u2728"];
      this.spawnFloatingEmojis(target.x, target.y - 0.08, emojis, 5);
      const reactIds = target.groupTag === "character" ? this.items.filter((it) => it.groupTag === "character").map((it) => it.id) : [target.id];
      for (const id of reactIds) {
        const entry = this.spriteMap.get(id);
        if (entry) {
          entry.reactTimer = 0.36;
          entry.reactScaleBoost = 0.14;
        }
      }
      if (this.isCharacterItem(target)) {
        this.pauseCharacterWanderBriefly(1.2);
        this.activeExpression = "eat";
        this.activeExpressionTimer = 2;
        this.refreshAllTransforms();
      }
      const lines = ["\u3082\u3050\u3082\u3050\u2026\u304A\u3044\u3057\u3044\uFF01", "\u3042\u307E\u304F\u3066\u3057\u3042\u308F\u305B\u301C\u266A", "\u3054\u3061\u305D\u3046\u3055\u307E\u2661", "\u307B\u3063\u307A\u304C\u843D\u3061\u305D\u3046\u2728"];
      this.showSpeechBubble(lines[Math.floor(Math.random() * lines.length)], target.x, target.y - 0.18);
    }
    spawnFloatingEmojis(normX, normY, pool, count) {
      const pos = this.normToScreen(normX, normY);
      const baseX = pos.x;
      const baseY = pos.y;
      for (let i = 0; i < count; i++) {
        const emoji = pool[Math.floor(Math.random() * pool.length)];
        const offsetX = (Math.random() - 0.5) * 70;
        const offsetY = (Math.random() - 0.5) * 24;
        const txt = this.add.text(baseX + offsetX, baseY + offsetY, emoji, {
          fontSize: `${22 + Math.floor(Math.random() * 10)}px`,
          fontFamily: "sans-serif"
        }).setOrigin(0.5).setDepth(8200);
        this.tweens.add({
          targets: txt,
          y: txt.y - (55 + Math.random() * 45),
          x: txt.x + (Math.random() - 0.5) * 28,
          alpha: 0,
          scale: 1.25,
          duration: 850 + Math.random() * 350,
          ease: "Cubic.easeOut",
          onComplete: () => txt.destroy()
        });
      }
    }
    showSpeechBubble(message, normX, normY) {
      this.speechBubbleContainer?.destroy();
      const { w, h } = this.getRoomMetrics();
      const pos = this.normToScreen(normX, normY);
      const bx = import_phaser.default.Math.Clamp(pos.x, 120, w - 120);
      const by = import_phaser.default.Math.Clamp(pos.y, 70, h - 60);
      const text = this.add.text(0, 0, message, {
        fontSize: "13px",
        fontFamily: 'VarelaRound, "Hiragino Maru Gothic ProN", "IPA P\u30B4\u30B7\u30C3\u30AF", sans-serif',
        color: "#593e34",
        fontStyle: "bold"
      }).setOrigin(0.5);
      const padX = 14;
      const padY = 8;
      const bw = text.width + padX * 2;
      const bh = text.height + padY * 2;
      const bg = this.add.graphics();
      bg.fillStyle(16775924, 0.96);
      bg.lineStyle(2, 14268582, 1);
      bg.fillRoundedRect(-bw / 2, -bh / 2, bw, bh, 14);
      bg.strokeRoundedRect(-bw / 2, -bh / 2, bw, bh, 14);
      const container = this.add.container(bx, by, [bg, text]).setDepth(8300);
      this.speechBubbleContainer = container;
      this.speechBubbleTimer = 2;
      container.setScale(0.8);
      this.tweens.add({
        targets: container,
        scale: 1,
        duration: 160,
        ease: "Back.easeOut"
      });
    }
    update(_time, delta) {
      this.simAdvance(delta / 1e3);
    }
    simAdvance(dt) {
      if (!Number.isFinite(dt) || dt <= 0) return;
      let remaining = Math.min(dt, 60);
      while (remaining > 0) {
        const step = Math.min(0.05, remaining);
        this.stepSimulation(step);
        remaining -= step;
      }
      this.refreshAllTransforms();
    }
    pickWanderTarget(curX, curY, range) {
      const minX = 0.16;
      const maxX = 0.84;
      const minY = 0.48;
      const maxY = 0.8;
      const spreadX = import_phaser.default.Math.Clamp(0.08 + range * 0.014, 0.1, 0.36);
      const spreadY = import_phaser.default.Math.Clamp(0.04 + range * 6e-3, 0.05, 0.16);
      let tx = curX;
      let ty = curY;
      for (let attempt = 0; attempt < 6; attempt++) {
        const candX = import_phaser.default.Math.Clamp(curX + (Math.random() * 2 - 1) * spreadX, minX, maxX);
        const candY = import_phaser.default.Math.Clamp(curY + (Math.random() * 2 - 1) * spreadY, minY, maxY);
        if (Math.hypot(candX - curX, candY - curY) >= 0.06 || attempt === 5) {
          tx = candX;
          ty = candY;
          break;
        }
      }
      return { x: tx, y: ty };
    }
    stepSimulation(dt) {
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
          this.speechBubbleContainer = void 0;
        }
      }
      const anchorItem = this.getCharacterAnchorItem();
      const hasCharAnchorWander = Boolean(anchorItem && anchorItem.motion.type === "wander");
      for (const entry of this.spriteMap.values()) {
        if (entry.reactTimer > 0) {
          entry.reactTimer = Math.max(0, entry.reactTimer - dt);
          if (entry.reactTimer === 0) entry.reactScaleBoost = 0;
        }
        if (entry.data.motion.type === "cw" && entry.data.motion.range > 0) {
          entry.spinAngle = (entry.spinAngle + dt * entry.data.motion.speed * entry.data.motion.range * 5) % 360;
        } else if (entry.data.motion.type === "ccw" && entry.data.motion.range > 0) {
          entry.spinAngle = (entry.spinAngle - dt * entry.data.motion.speed * entry.data.motion.range * 5) % 360;
        } else {
          entry.spinAngle = 0;
        }
        if (entry.data.motion.type === "wander") {
          const isGroupFollower = hasCharAnchorWander && entry.data.groupTag === "character" && entry.data.id !== anchorItem.id && (entry.data.slot === "face" || entry.data.slot === "part" || this.settings.groupMoveCharacter);
          const isDragged = this.draggingItemId !== null && this.dragInitialPositions.has(entry.data.id);
          if (isGroupFollower || isDragged || this.mode === "photo" || entry.data.motion.range <= 0 || entry.data.motion.speed <= 0) {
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
            if (dx < -8e-3) {
              entry.walkFlip = true;
            } else if (dx > 8e-3) {
              entry.walkFlip = false;
            }
            const speedNorm = (0.04 + entry.data.motion.range * 4e-3) * entry.data.motion.speed;
            const step = Math.min(dist, speedNorm * dt);
            const stepX = dx / dist * step;
            const stepY = dy / dist * step;
            entry.data.x = import_phaser.default.Math.Clamp(entry.data.x + stepX, 0.12, 0.88);
            entry.data.y = import_phaser.default.Math.Clamp(entry.data.y + stepY, 0.18, 0.88);
            if (entry.data.groupTag === "character") {
              for (const other of this.items) {
                if (other.id === entry.data.id || other.groupTag !== "character") continue;
                const shouldFollow = this.settings.groupMoveCharacter || entry.data.id === anchorItem?.id && (other.slot === "face" || other.slot === "part");
                if (shouldFollow) {
                  other.x = import_phaser.default.Math.Clamp(other.x + stepX, 0.08, 0.92);
                  other.y = import_phaser.default.Math.Clamp(other.y + stepY, 0.12, 0.92);
                }
              }
            }
          }
        } else {
          entry.isWanderingMove = false;
        }
      }
    }
    computeEntryMotion(entry, roomScale, t, walkFlipOverride) {
      const { data, phase } = entry;
      const m = data.motion;
      const dirSign = walkFlipOverride ?? entry.walkFlip ? -1 : 1;
      let ox = 0;
      let oy = 0;
      let angle = 0;
      if (m.type === "bob") {
        oy = Math.sin(t * m.speed * 2.5 + phase) * m.range * roomScale;
      } else if (m.type === "sway") {
        ox = dirSign * Math.sin(t * m.speed * 2.1 + phase) * m.range * roomScale;
        angle = dirSign * Math.sin(t * m.speed * 2.1 + phase) * Math.min(8, m.range * 0.45);
      } else if (m.type === "cw" || m.type === "ccw") {
        angle = dirSign * entry.spinAngle;
      } else if (m.type === "wander" && m.range > 0) {
        if (entry.isWanderingMove) {
          const walkPhase = t * m.speed * 8 + phase;
          oy = -Math.abs(Math.sin(walkPhase)) * Math.min(12, 3 + m.range * 0.45) * roomScale;
          angle = dirSign * Math.sin(walkPhase) * Math.min(8, 2.5 + m.range * 0.25);
        } else {
          const idlePhase = t * m.speed * 2.5 + phase;
          oy = Math.sin(idlePhase) * Math.min(6, 1.5 + m.range * 0.25) * roomScale;
          angle = dirSign * Math.sin(idlePhase * 0.6) * Math.min(3, m.range * 0.15);
        }
      }
      const reactPulse = entry.reactTimer > 0 ? Math.sin(entry.reactTimer / 0.3 * Math.PI) * entry.reactScaleBoost : 0;
      return { ox, oy, angle, reactPulse };
    }
    refreshAllTransforms() {
      const { roomScale } = this.getRoomMetrics();
      const t = this.elapsedTime;
      const bodyItem = this.getCharacterAnchorItem();
      const bodyEntry = bodyItem ? this.spriteMap.get(bodyItem.id) : void 0;
      const bodyMotion = bodyEntry ? this.computeEntryMotion(bodyEntry, roomScale, t) : null;
      const bodyBase = bodyEntry ? this.normToScreen(bodyEntry.data.x, bodyEntry.data.y) : null;
      const activeFace = this.getFaceLayerItem();
      const faceShowsExpression = Boolean(
        activeFace && activeFace.visible !== false && this.getDesiredExpression(activeFace) !== null
      );
      const charState = this.getDesiredCharacterState() ?? "normal";
      for (const entry of this.spriteMap.values()) {
        const { data, sprite } = entry;
        const basePos = this.normToScreen(data.x, data.y);
        let finalX = basePos.x;
        let finalY = basePos.y;
        let finalAngle = 0;
        let finalScale = data.scale * roomScale;
        let finalFlipX = Boolean(data.flipX) !== entry.walkFlip;
        const lockToBody = Boolean(bodyEntry && bodyMotion && bodyBase) && entry !== bodyEntry && data.groupTag === "character" && (data.slot === "face" || data.slot === "part" || this.settings.groupMoveCharacter && (bodyEntry.data.motion.type === "wander" || bodyEntry.walkFlip || bodyEntry.reactTimer > 0));
        if (lockToBody && bodyEntry && bodyMotion && bodyBase) {
          const bodyWalkFlip = bodyEntry.walkFlip;
          const relXRaw = basePos.x - bodyBase.x;
          const relYRaw = basePos.y - bodyBase.y;
          const relX = bodyWalkFlip ? -relXRaw : relXRaw;
          const relY = relYRaw;
          const rad = bodyMotion.angle * Math.PI / 180;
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
          if (data.slot === "part" && data.motion.type !== "none" && data.motion.type !== "wander") {
            const localOwn = this.computeEntryMotion(entry, roomScale, t, bodyWalkFlip);
            finalX += localOwn.ox;
            finalY += localOwn.oy;
            finalAngle += localOwn.angle;
          }
        } else {
          const own = this.computeEntryMotion(entry, roomScale, t);
          finalX = basePos.x + own.ox;
          finalY = basePos.y + own.oy;
          finalAngle = own.angle;
          finalScale = data.scale * roomScale * (1 + own.reactPulse);
        }
        const isEmptyPart = data.slot === "part" && !data.customDataUrl;
        const isHiddenLayer = data.visible === false || isEmptyPart;
        if (data.slot === "face") {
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
          if (data.slot === "eyes" && !data.customDataUrl && !faceShowsExpression) {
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
        sprite.setDepth(data.depth);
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
    getOpaqueTrimNorm(texKey) {
      const cached = this.trimCache.get(texKey);
      if (cached) return cached;
      const fallback = { x0: 0, y0: 0, x1: 1, y1: 1 };
      if (!this.textures.exists(texKey)) return fallback;
      const src = this.textures.get(texKey).getSourceImage();
      const w = src?.width || 0;
      const h = src?.height || 0;
      if (!w || !h) return fallback;
      try {
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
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
          y1: (maxY + 2) / h
        };
        this.trimCache.set(texKey, norm);
        return norm;
      } catch {
        return fallback;
      }
    }
    showSelectionBox = false;
    setShowSelectionBox(show) {
      this.showSelectionBox = show;
      this.redrawSelectionBox();
    }
    redrawSelectionBox() {
      this.selectionGraphics.clear();
      if (!this.showSelectionBox || this.mode !== "move" || !this.selectedId) return;
      const entry = this.spriteMap.get(this.selectedId);
      if (!entry || !entry.sprite.visible) return;
      const bounds = entry.sprite.getBounds();
      const activeTexKey = entry.sprite.texture?.key || entry.data.textureKey;
      const trim = this.getOpaqueTrimNorm(activeTexKey);
      const isFlipped = entry.sprite.flipX;
      const x0 = isFlipped ? bounds.x + (1 - trim.x1) * bounds.width : bounds.x + trim.x0 * bounds.width;
      const x1 = isFlipped ? bounds.x + (1 - trim.x0) * bounds.width : bounds.x + trim.x1 * bounds.width;
      const y0 = bounds.y + trim.y0 * bounds.height;
      const y1 = bounds.y + trim.y1 * bounds.height;
      const pad = 6;
      const rx = x0 - pad;
      const ry = y0 - pad;
      const rw = Math.max(16, x1 - x0 + pad * 2);
      const rh = Math.max(16, y1 - y0 + pad * 2);
      this.selectionGraphics.lineStyle(2.5, 15753874, 0.95);
      this.selectionGraphics.strokeRoundedRect(rx, ry, rw, rh, 12);
      this.selectionGraphics.fillStyle(16777215, 0.95);
      const corners = [
        [rx, ry],
        [rx + rw, ry],
        [rx, ry + rh],
        [rx + rw, ry + rh]
      ];
      for (const [cx, cy] of corners) {
        this.selectionGraphics.fillCircle(cx, cy, 4);
        this.selectionGraphics.strokeCircle(cx, cy, 4);
      }
    }
    redrawPhotoFrame() {
      this.photoFrameGraphics.clear();
      if (this.mode !== "photo" || this.photoFrame === "none") return;
      const { w, h } = this.getRoomMetrics();
      if (this.photoFrame === "polaroid") {
        this.photoFrameGraphics.lineStyle(26, 16775924, 1);
        this.photoFrameGraphics.strokeRect(13, 13, w - 26, h - 26);
        this.photoFrameGraphics.fillStyle(16775924, 1);
        this.photoFrameGraphics.fillRect(0, h - 54, w, 54);
        this.photoFrameGraphics.lineStyle(3, 14268582, 0.9);
        this.photoFrameGraphics.strokeRect(26, 26, w - 52, h - 80);
      } else if (this.photoFrame === "ribbon") {
        this.photoFrameGraphics.lineStyle(18, 16765922, 0.95);
        this.photoFrameGraphics.strokeRoundedRect(9, 9, w - 18, h - 18, 28);
        this.photoFrameGraphics.lineStyle(4, 16027569, 0.95);
        this.photoFrameGraphics.strokeRoundedRect(20, 20, w - 40, h - 40, 22);
      } else if (this.photoFrame === "sparkle") {
        this.photoFrameGraphics.lineStyle(14, 16773304, 0.95);
        this.photoFrameGraphics.strokeRoundedRect(7, 7, w - 14, h - 14, 24);
        this.photoFrameGraphics.fillStyle(16766287, 0.9);
        const pts = [
          [36, 36],
          [w - 36, 36],
          [36, h - 36],
          [w - 36, h - 36]
        ];
        for (const [px, py] of pts) {
          this.photoFrameGraphics.fillCircle(px, py, 8);
        }
      }
    }
  };

  // src/pg2v.ts
  var VALID_SLOTS = /* @__PURE__ */ new Set([
    "body",
    "face",
    "eyes",
    "hair",
    "accessory",
    "part",
    "furniture",
    "food",
    "custom"
  ]);
  var VALID_MOTIONS = /* @__PURE__ */ new Set(["none", "bob", "sway", "cw", "ccw", "wander"]);
  var VALID_EXPRESSIONS = ["normal", "walk", "happy", "eat"];
  var VALID_PHOTO_FRAMES = /* @__PURE__ */ new Set(["none", "polaroid", "ribbon", "sparkle"]);
  function getDefaultPg2vBaseName() {
    return `hakoniwa_chara_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`;
  }
  function formatPg2vFilename(rawInput, fallbackBase) {
    let name = String(rawInput ?? "").trim();
    name = name.replace(/(\.pg2v)+$/i, "").trim();
    name = name.replace(/[\\/:*?"<>|\x00-\x1f]/g, "_").trim();
    name = name.replace(/^\.+|\.+$/g, "").replace(/(\.pg2v)+$/i, "").trim();
    if (!name) {
      name = fallbackBase?.trim() || getDefaultPg2vBaseName();
      name = name.replace(/(\.pg2v)+$/i, "").trim() || "hakoniwa_chara";
    }
    return `${name}.pg2v`;
  }
  function serializePg2v(data) {
    const payload = {
      format: "pg2v",
      version: 1,
      exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
      settings: { ...data.settings },
      items: data.items.map((it) => ({
        ...it,
        motion: { ...it.motion },
        care: { ...it.care },
        expressions: it.expressions ? Object.fromEntries(
          Object.entries(it.expressions).filter(([, v]) => Boolean(v)).map(([k, v]) => [k, { ...v }])
        ) : void 0
      })),
      stickers: (data.stickers ?? []).map((s) => ({ ...s })),
      photoFrame: data.photoFrame
    };
    return JSON.stringify(payload, null, 2);
  }
  function isPlainObject(val) {
    return typeof val === "object" && val !== null && !Array.isArray(val);
  }
  function isValidImageUrl(val) {
    return typeof val === "string" && /^data:image\/[a-zA-Z0-9.+-]+;base64,/.test(val);
  }
  function clampFinite(val, min, max, fallback) {
    if (typeof val !== "number" || !Number.isFinite(val)) return fallback;
    return Math.min(max, Math.max(min, val));
  }
  function parseAndValidatePg2v(rawText) {
    const normalizedText = typeof rawText === "string" ? rawText.replace(/^\uFEFF/, "") : "";
    if (!normalizedText || !normalizedText.trim()) {
      return { ok: false, error: "\u30D5\u30A1\u30A4\u30EB\u304C\u7A7A\u306E\u305F\u3081\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F" };
    }
    let parsed;
    try {
      parsed = JSON.parse(normalizedText);
    } catch {
      return {
        ok: false,
        error: "\u30D5\u30A1\u30A4\u30EB\u306E\u5F62\u5F0F\u304C\u6B63\u3057\u304F\u3042\u308A\u307E\u305B\u3093\uFF08JSON\u3068\u3057\u3066\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\uFF09"
      };
    }
    if (!isPlainObject(parsed)) {
      return { ok: false, error: "\u6709\u52B9\u306A .pg2v \u30D5\u30A1\u30A4\u30EB\u3067\u306F\u3042\u308A\u307E\u305B\u3093" };
    }
    if (parsed.format !== "pg2v") {
      return {
        ok: false,
        error: "\u6709\u52B9\u306A .pg2v \u30D5\u30A1\u30A4\u30EB\u3067\u306F\u3042\u308A\u307E\u305B\u3093\uFF08format \u304C\u4E00\u81F4\u3057\u307E\u305B\u3093\uFF09"
      };
    }
    if (parsed.version !== void 0 && (typeof parsed.version !== "number" || !Number.isFinite(parsed.version) || parsed.version < 1)) {
      return {
        ok: false,
        error: "\u5BFE\u5FDC\u3057\u3066\u3044\u306A\u3044\u30D0\u30FC\u30B8\u30E7\u30F3\u306E .pg2v \u30D5\u30A1\u30A4\u30EB\u3067\u3059"
      };
    }
    if (!Array.isArray(parsed.items)) {
      return {
        ok: false,
        error: "\u6709\u52B9\u306A .pg2v \u30D5\u30A1\u30A4\u30EB\u3067\u306F\u3042\u308A\u307E\u305B\u3093\uFF08\u30D1\u30FC\u30C4\u30FB\u914D\u7F6E\u30C7\u30FC\u30BF\u304C\u3042\u308A\u307E\u305B\u3093\uFF09"
      };
    }
    const defaultData = createDefaultRoomData();
    const rawSettings = isPlainObject(parsed.settings) ? parsed.settings : {};
    const settings = {
      wallpaperKey: typeof rawSettings.wallpaperKey === "string" && rawSettings.wallpaperKey.trim() ? rawSettings.wallpaperKey : defaultData.settings.wallpaperKey,
      wallpaperCustomUrl: isValidImageUrl(rawSettings.wallpaperCustomUrl) ? rawSettings.wallpaperCustomUrl : void 0,
      floorKey: typeof rawSettings.floorKey === "string" && rawSettings.floorKey.trim() ? rawSettings.floorKey : defaultData.settings.floorKey,
      floorCustomUrl: isValidImageUrl(rawSettings.floorCustomUrl) ? rawSettings.floorCustomUrl : void 0,
      globalPetEnabled: typeof rawSettings.globalPetEnabled === "boolean" ? rawSettings.globalPetEnabled : defaultData.settings.globalPetEnabled,
      globalFeedEnabled: typeof rawSettings.globalFeedEnabled === "boolean" ? rawSettings.globalFeedEnabled : defaultData.settings.globalFeedEnabled,
      groupMoveCharacter: typeof rawSettings.groupMoveCharacter === "boolean" ? rawSettings.groupMoveCharacter : defaultData.settings.groupMoveCharacter,
      muted: typeof rawSettings.muted === "boolean" ? rawSettings.muted : defaultData.settings.muted,
      affection: Math.max(
        0,
        Math.round(clampFinite(rawSettings.affection, 0, 999999, defaultData.settings.affection))
      )
    };
    const usedIds = /* @__PURE__ */ new Set();
    const items = [];
    let expressionCount = 0;
    let partCount = 0;
    for (let i = 0; i < parsed.items.length; i++) {
      const raw = parsed.items[i];
      if (!isPlainObject(raw)) {
        return { ok: false, error: `\u30D1\u30FC\u30C4\u30C7\u30FC\u30BF\u306E\u5F62\u5F0F\u304C\u4E0D\u6B63\u3067\u3059\uFF08${i + 1}\u756A\u76EE\uFF09` };
      }
      let id = typeof raw.id === "string" && raw.id.trim() ? raw.id.trim() : `imported-item-${i}-${Date.now()}`;
      if (usedIds.has(id)) {
        id = `${id}_${i}`;
      }
      usedIds.add(id);
      const rawSlot = typeof raw.slot === "string" ? raw.slot : "custom";
      const slot = VALID_SLOTS.has(rawSlot) ? rawSlot : "custom";
      const label = typeof raw.label === "string" && raw.label.trim() ? raw.label.trim().slice(0, 40) : `\u30D1\u30FC\u30C4${i + 1}`;
      const customDataUrl = isValidImageUrl(raw.customDataUrl) ? raw.customDataUrl : void 0;
      const textureKey = typeof raw.textureKey === "string" ? raw.textureKey : customDataUrl ? `imported_tex_${i}_${Date.now()}` : "";
      const rawMotion = isPlainObject(raw.motion) ? raw.motion : {};
      const motionType = typeof rawMotion.type === "string" && VALID_MOTIONS.has(rawMotion.type) ? rawMotion.type : "none";
      const motion = {
        type: motionType,
        speed: clampFinite(rawMotion.speed, 0, 5, 1),
        range: clampFinite(rawMotion.range, 0, 60, 6)
      };
      const rawCare = isPlainObject(raw.care) ? raw.care : {};
      const care = {
        pettable: Boolean(rawCare.pettable),
        feedable: Boolean(rawCare.feedable),
        isFood: Boolean(rawCare.isFood)
      };
      let expressions;
      if (isPlainObject(raw.expressions)) {
        const parsedExprs = {};
        for (const exprKey of VALID_EXPRESSIONS) {
          const rawExpr = raw.expressions[exprKey];
          if (!isPlainObject(rawExpr)) continue;
          const exprDataUrl = isValidImageUrl(rawExpr.customDataUrl) ? rawExpr.customDataUrl : void 0;
          const exprTexKey = typeof rawExpr.textureKey === "string" && rawExpr.textureKey.trim() ? rawExpr.textureKey : exprDataUrl ? `imported_face_${exprKey}_${Date.now()}` : "";
          if (exprDataUrl || exprTexKey) {
            parsedExprs[exprKey] = {
              textureKey: exprTexKey,
              customDataUrl: exprDataUrl,
              label: typeof rawExpr.label === "string" ? rawExpr.label : exprKey
            };
            expressionCount += 1;
          }
        }
        if (Object.keys(parsedExprs).length > 0) {
          expressions = parsedExprs;
        }
      }
      if (slot === "part" || slot === "face" || raw.groupTag === "character") {
        partCount += 1;
      }
      items.push({
        id,
        label,
        slot,
        textureKey,
        customDataUrl,
        visible: raw.visible !== false,
        x: clampFinite(raw.x, 0.02, 0.98, 0.45),
        y: clampFinite(raw.y, 0.02, 0.98, 0.56),
        depth: clampFinite(raw.depth, 2, 7900, 20 + i * 2),
        scale: clampFinite(raw.scale, 0.05, 3, 0.45),
        flipX: Boolean(raw.flipX),
        groupTag: typeof raw.groupTag === "string" ? raw.groupTag : void 0,
        motion,
        care,
        expressions
      });
    }
    const stickers = [];
    if (Array.isArray(parsed.stickers)) {
      for (let i = 0; i < parsed.stickers.length; i++) {
        const rawSt = parsed.stickers[i];
        if (!isPlainObject(rawSt)) continue;
        if (typeof rawSt.emoji !== "string" || !rawSt.emoji) continue;
        stickers.push({
          id: typeof rawSt.id === "string" && rawSt.id.trim() ? rawSt.id.trim() : `st-${i}-${Date.now()}`,
          emoji: rawSt.emoji.slice(0, 8),
          x: clampFinite(rawSt.x, 0.04, 0.96, 0.5),
          y: clampFinite(rawSt.y, 0.04, 0.96, 0.5),
          scale: clampFinite(rawSt.scale, 0.2, 4, 1)
        });
      }
    }
    const photoFrame = typeof parsed.photoFrame === "string" && VALID_PHOTO_FRAMES.has(parsed.photoFrame) ? parsed.photoFrame : void 0;
    return {
      ok: true,
      data: {
        format: "pg2v",
        version: typeof parsed.version === "number" ? parsed.version : 1,
        exportedAt: typeof parsed.exportedAt === "string" ? parsed.exportedAt : void 0,
        settings,
        items,
        stickers,
        photoFrame
      },
      stats: {
        itemCount: items.length,
        partCount,
        expressionCount
      }
    };
  }

  // src/ui/AppUI.ts
  function escapeHtml(raw) {
    return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  var AppUI = class {
    scene;
    root;
    photoModal;
    toastEl;
    activeTab = "chara";
    drawerCollapsed = false;
    customUploadSlot = "body";
    pendingExpressionSlot = "normal";
    pendingNewLayerName = "";
    pendingReplaceLayerId = null;
    pendingExportFilename = getDefaultPg2vBaseName();
    pg2vFeedback = null;
    lastExport = null;
    partLayerAddMode = "single";
    editingLayerId = null;
    isAdjustingSlider = false;
    isEditingText = false;
    toastTimer = 0;
    // Persistent hidden file inputs
    partLayerAddInput;
    partLayerReplaceInput;
    customPartInput;
    faceExpressionInput;
    customWallInput;
    customFloorInput;
    pg2vImportInput;
    constructor(scene) {
      this.scene = scene;
      this.root = document.getElementById("ui-overlay");
      this.photoModal = document.getElementById("photo-modal");
      this.toastEl = document.getElementById("toast-msg");
      this.createHiddenFileInputs();
      this.render();
      this.scene.onStateChange(() => {
        if (!this.isAdjustingSlider && !this.isEditingText) {
          this.render();
        }
      });
      this.scene.onExpressionChange(() => {
        this.updateLiveExpressionBadges();
      });
    }
    updateLiveExpressionBadges() {
      const curExpr = this.scene.getCurrentExpression();
      this.root.querySelectorAll("[data-expr-card]").forEach((card) => {
        const slot = card.dataset.exprCard;
        const isLive = curExpr === slot;
        card.classList.toggle("is-live", isLive);
        const existingTag = card.querySelector(".expr-live-tag");
        if (isLive && !existingTag) {
          const tag = document.createElement("span");
          tag.className = "expr-live-tag";
          tag.textContent = "\u8868\u793A\u4E2D";
          card.appendChild(tag);
        } else if (!isLive && existingTag) {
          existingTag.remove();
        }
      });
    }
    showToast(msg) {
      this.toastEl.textContent = msg;
      this.toastEl.classList.add("visible");
      window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.toastEl.classList.remove("visible");
      }, 2400);
    }
    createHiddenFileInputs() {
      this.partLayerAddInput = document.createElement("input");
      this.partLayerAddInput.type = "file";
      this.partLayerAddInput.accept = "image/png,image/jpeg,image/webp";
      this.partLayerAddInput.multiple = true;
      this.partLayerAddInput.className = "hidden-input";
      this.partLayerAddInput.onchange = async () => {
        const files = Array.from(this.partLayerAddInput.files ?? []);
        this.partLayerAddInput.value = "";
        if (files.length === 0) return;
        const typedName = this.pendingNewLayerName.trim();
        if (this.partLayerAddMode === "single" && files.length === 1) {
          const file = files[0];
          const dataUrl = await this.readImageAsDataUrl(file, 768);
          const fallbackName = file.name.replace(/\.[^.]+$/, "").slice(0, 20) || "\u30D1\u30FC\u30C4";
          const label = typedName || fallbackName;
          this.pendingNewLayerName = "";
          await this.scene.addPartLayer(label, dataUrl);
          this.showToast(`\u30EC\u30A4\u30E4\u30FC\u300C${label}\u300D\u3092\u8FFD\u52A0\u3057\u307E\u3057\u305F\uFF01`);
        } else {
          const entries = [];
          for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const dataUrl = await this.readImageAsDataUrl(file, 768);
            const fileLabel = file.name.replace(/\.[^.]+$/, "").slice(0, 20) || `\u30D1\u30FC\u30C4${i + 1}`;
            const label = i === 0 && typedName && this.partLayerAddMode === "single" ? typedName : fileLabel;
            entries.push({ label, dataUrl });
          }
          this.pendingNewLayerName = "";
          const count = await this.scene.addPartLayersBatch(entries);
          this.showToast(`${count}\u500B\u306E\u30D1\u30FC\u30C4\u30EC\u30A4\u30E4\u30FC\u3092\u8FFD\u52A0\u3057\u307E\u3057\u305F\uFF01`);
        }
      };
      this.partLayerReplaceInput = document.createElement("input");
      this.partLayerReplaceInput.type = "file";
      this.partLayerReplaceInput.accept = "image/png,image/jpeg,image/webp";
      this.partLayerReplaceInput.className = "hidden-input";
      this.partLayerReplaceInput.onchange = async () => {
        const file = this.partLayerReplaceInput.files?.[0];
        this.partLayerReplaceInput.value = "";
        const targetId = this.pendingReplaceLayerId;
        this.pendingReplaceLayerId = null;
        if (!file || !targetId) return;
        const dataUrl = await this.readImageAsDataUrl(file, 768);
        const label = file.name.replace(/\.[^.]+$/, "").slice(0, 20);
        await this.scene.replacePartLayerImage(targetId, dataUrl, label);
        const item = this.scene.getItems().find((it) => it.id === targetId);
        this.showToast(`\u300C${item?.label ?? label}\u300D\u306EPNG\u3092\u8A2D\u5B9A\u3057\u307E\u3057\u305F\uFF01`);
      };
      this.customPartInput = document.createElement("input");
      this.customPartInput.type = "file";
      this.customPartInput.accept = "image/png,image/jpeg,image/webp";
      this.customPartInput.className = "hidden-input";
      this.customPartInput.onchange = async () => {
        const file = this.customPartInput.files?.[0];
        this.customPartInput.value = "";
        if (!file) return;
        const selectEl = document.getElementById("upload-slot-select");
        const slot = selectEl?.value || this.customUploadSlot || "body";
        this.customUploadSlot = slot;
        const dataUrl = await this.readImageAsDataUrl(file, 768);
        const label = file.name.replace(/\.[^.]+$/, "").slice(0, 14) || "\u30AB\u30B9\u30BF\u30E0";
        await this.scene.addCustomItem(label, slot, dataUrl);
        if (slot === "body" || slot === "custom") {
          this.showToast(`\u300C${label}\u300D\u304C\u904A\u3073\u306B\u6765\u305F\u3088\uFF01`);
        } else if (slot === "part") {
          this.showToast(`\u30EC\u30A4\u30E4\u30FC\u300C${label}\u300D\u3092\u8FFD\u52A0\u3057\u307E\u3057\u305F\uFF01`);
        } else if (slot === "face") {
          this.showToast(`\u300C${label}\u300D\u3092\u9854\u5168\u4F53\uFF08\u901A\u5E38\uFF09\u306B\u8A2D\u5B9A\u3057\u307E\u3057\u305F\uFF01`);
        } else {
          this.showToast(`\u300C${label}\u300D\u3092\u304A\u90E8\u5C4B\u306B\u8FFD\u52A0\u3057\u307E\u3057\u305F\uFF01`);
        }
      };
      this.faceExpressionInput = document.createElement("input");
      this.faceExpressionInput.type = "file";
      this.faceExpressionInput.accept = "image/png,image/jpeg,image/webp";
      this.faceExpressionInput.className = "hidden-input";
      this.faceExpressionInput.onchange = async () => {
        const file = this.faceExpressionInput.files?.[0];
        this.faceExpressionInput.value = "";
        if (!file) return;
        const exprType = this.pendingExpressionSlot;
        const dataUrl = await this.readImageAsDataUrl(file, 768);
        const label = file.name.replace(/\.[^.]+$/, "").slice(0, 14) || exprType;
        await this.scene.setFaceExpression(exprType, dataUrl, label);
        const meta = EXPRESSION_SLOTS.find((e) => e.type === exprType);
        this.showToast(`\u300C${meta?.label ?? exprType}\u300D\u306E\u9854\u5168\u4F53PNG\u3092\u8A2D\u5B9A\u3057\u307E\u3057\u305F\uFF01`);
      };
      this.customWallInput = document.createElement("input");
      this.customWallInput.type = "file";
      this.customWallInput.accept = "image/png,image/jpeg,image/webp";
      this.customWallInput.className = "hidden-input";
      this.customWallInput.onchange = async () => {
        const file = this.customWallInput.files?.[0];
        this.customWallInput.value = "";
        if (!file) return;
        const dataUrl = await this.readImageAsDataUrl(file, 1280);
        await this.scene.setWallpaper(`custom_wall_${Date.now()}`, dataUrl);
        this.showToast("\u30AB\u30B9\u30BF\u30E0\u58C1\u7D19\u306B\u5909\u66F4\u3057\u307E\u3057\u305F\uFF01");
      };
      this.customFloorInput = document.createElement("input");
      this.customFloorInput.type = "file";
      this.customFloorInput.accept = "image/png,image/jpeg,image/webp";
      this.customFloorInput.className = "hidden-input";
      this.customFloorInput.onchange = async () => {
        const file = this.customFloorInput.files?.[0];
        this.customFloorInput.value = "";
        if (!file) return;
        const dataUrl = await this.readImageAsDataUrl(file, 1024);
        await this.scene.setFloor(`custom_floor_${Date.now()}`, dataUrl);
        this.showToast("\u30AB\u30B9\u30BF\u30E0\u5E8A\u306B\u5909\u66F4\u3057\u307E\u3057\u305F\uFF01");
      };
      this.pg2vImportInput = document.createElement("input");
      this.pg2vImportInput.type = "file";
      this.pg2vImportInput.className = "hidden-input";
      this.pg2vImportInput.onchange = async () => {
        const file = this.pg2vImportInput.files?.[0];
        this.pg2vImportInput.value = "";
        if (!file) return;
        try {
          this.revokeLastExportUrl();
          this.lastExport = null;
          const text = await this.readFileAsText(file);
          const result = parseAndValidatePg2v(text);
          if (!result.ok) {
            this.pg2vFeedback = { type: "error", message: result.error };
            this.showToast(result.error);
            this.render();
            return;
          }
          this.editingLayerId = null;
          this.isEditingText = false;
          const importedStem = file.name.replace(/(\.pg2v)+(\.(json|txt))?$/i, "").trim();
          if (importedStem) {
            this.pendingExportFilename = importedStem;
          }
          await this.scene.loadRoomData(result.data);
          const detail = result.stats.expressionCount > 0 ? `\uFF08\u30D1\u30FC\u30C4\u7B49 ${result.stats.itemCount}\u500B / \u611F\u60C5\u5DEE\u5206 ${result.stats.expressionCount}\u7A2E\uFF09` : `\uFF08\u30D1\u30FC\u30C4\u7B49 ${result.stats.itemCount}\u500B\uFF09`;
          this.pg2vFeedback = {
            type: "success",
            message: `\u300C${file.name}\u300D\u3092\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F${detail}`
          };
          this.showToast(`\u300C${file.name}\u300D\u3092\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F\uFF01`);
          this.render();
          this.root.querySelector(".pg2v-feedback")?.scrollIntoView({ block: "nearest" });
        } catch {
          const errMsg = "\u30D5\u30A1\u30A4\u30EB\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F";
          this.pg2vFeedback = { type: "error", message: errMsg };
          this.showToast(errMsg);
          this.render();
          this.root.querySelector(".pg2v-feedback")?.scrollIntoView({ block: "nearest" });
        }
      };
      document.body.append(
        this.partLayerAddInput,
        this.partLayerReplaceInput,
        this.customPartInput,
        this.faceExpressionInput,
        this.customWallInput,
        this.customFloorInput,
        this.pg2vImportInput
      );
    }
    readImageAsDataUrl(file, maxDim) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
          const rawUrl = String(reader.result || "");
          const img = new Image();
          img.onload = () => {
            if (img.width <= maxDim && img.height <= maxDim) {
              resolve(rawUrl);
              return;
            }
            const scale = maxDim / Math.max(img.width, img.height);
            const cw = Math.round(img.width * scale);
            const ch = Math.round(img.height * scale);
            const canvas = document.createElement("canvas");
            canvas.width = cw;
            canvas.height = ch;
            const ctx = canvas.getContext("2d");
            ctx?.drawImage(img, 0, 0, cw, ch);
            resolve(canvas.toDataURL(file.type === "image/jpeg" ? "image/jpeg" : "image/png", 0.9));
          };
          img.onerror = () => resolve(rawUrl);
          img.src = rawUrl;
        };
        reader.readAsDataURL(file);
      });
    }
    readFileAsText(file) {
      if (typeof file.text === "function") {
        return file.text();
      }
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result ?? ""));
        reader.onerror = () => reject(reader.error ?? new Error("File read failed"));
        reader.readAsText(file);
      });
    }
    revokeLastExportUrl() {
      if (this.lastExport?.blobUrl) {
        const oldUrl = this.lastExport.blobUrl;
        this.lastExport.blobUrl = null;
        window.setTimeout(() => {
          try {
            URL.revokeObjectURL(oldUrl);
          } catch {
          }
        }, 1e4);
      }
    }
    buildPg2vDataUrl(json, mime = "application/octet-stream") {
      return `data:${mime};charset=utf-8,${encodeURIComponent(json)}`;
    }
    canSharePg2vFile(filename) {
      if (typeof navigator === "undefined" || typeof navigator.share !== "function" || typeof File === "undefined") {
        return false;
      }
      if (typeof navigator.canShare === "function") {
        try {
          const probe = new File([""], filename, { type: "application/octet-stream" });
          return navigator.canShare({ files: [probe] });
        } catch {
          return false;
        }
      }
      return false;
    }
    async copyTextToClipboard(text) {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch {
      }
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "true");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        ta.style.top = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch {
        return false;
      }
    }
    exportPg2v() {
      const inputEl = document.getElementById("input-export-filename");
      if (inputEl) {
        this.pendingExportFilename = inputEl.value;
      }
      const filename = formatPg2vFilename(this.pendingExportFilename);
      const data = this.scene.getRoomData();
      const json = serializePg2v(data);
      this.revokeLastExportUrl();
      let persistentBlobUrl = null;
      let tempBlobUrl = null;
      try {
        const blob = new Blob([json], { type: "application/octet-stream" });
        if (typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
          persistentBlobUrl = URL.createObjectURL(blob);
          tempBlobUrl = URL.createObjectURL(blob);
        }
      } catch {
        persistentBlobUrl = null;
        tempBlobUrl = null;
      }
      this.lastExport = {
        filename,
        json,
        blobUrl: persistentBlobUrl
      };
      let triggeredDownload = false;
      const downloadHref = tempBlobUrl ?? this.buildPg2vDataUrl(json);
      try {
        const a = document.createElement("a");
        a.href = downloadHref;
        a.download = filename;
        a.rel = "noopener";
        a.style.position = "fixed";
        a.style.left = "-9999px";
        a.style.top = "-9999px";
        a.style.opacity = "0";
        a.style.pointerEvents = "none";
        document.body.appendChild(a);
        a.click();
        triggeredDownload = true;
        window.setTimeout(() => {
          a.remove();
          if (tempBlobUrl) {
            try {
              URL.revokeObjectURL(tempBlobUrl);
            } catch {
            }
          }
        }, 1e4);
      } catch {
        triggeredDownload = false;
        if (tempBlobUrl) {
          const toRevoke = tempBlobUrl;
          window.setTimeout(() => {
            try {
              URL.revokeObjectURL(toRevoke);
            } catch {
            }
          }, 1e4);
        }
      }
      if (!triggeredDownload) {
        try {
          window.open(this.buildPg2vDataUrl(json), "_blank", "noopener");
        } catch {
        }
      }
      this.isEditingText = false;
      this.scene.audio.playSfx("place");
      this.pg2vFeedback = {
        type: "success",
        message: `\u300C${filename}\u300D\u3092\u66F8\u304D\u51FA\u3057\u307E\u3057\u305F\uFF01\uFF08\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u304C\u59CB\u307E\u3089\u306A\u3044\u5834\u5408\u306F\u4E0B\u306E\u30DC\u30BF\u30F3\u304B\u3089\u4FDD\u5B58\u3067\u304D\u307E\u3059\uFF09`
      };
      this.showToast(`\u300C${filename}\u300D\u3092\u66F8\u304D\u51FA\u3057\u307E\u3057\u305F\uFF01`);
      this.render();
      this.root.querySelector(".pg2v-feedback")?.scrollIntoView({ block: "nearest" });
    }
    async openPhotoSnapshot() {
      const dataUrl = await this.scene.captureSnapshot();
      if (!dataUrl) {
        this.showToast("\u5199\u771F\u306E\u64AE\u5F71\u306B\u5931\u6557\u3057\u307E\u3057\u305F");
        return;
      }
      this.photoModal.innerHTML = `
      <div class="photo-modal-card">
        <div class="section-title" style="width:100%;font-size:15px;">
          <span>\u{1F4F7} \u3068\u308C\u305F\u3066\u306E\u4E00\u679A\uFF01</span>
          <button id="close-photo-modal" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:4px 10px;" type="button">\u3068\u3058\u308B</button>
        </div>
        <img src="${dataUrl}" alt="\u64AE\u5F71\u3057\u305F\u5199\u771F">
        <div class="btn-row" style="width:100%;">
          <a id="download-photo-link" class="action-btn primary" href="${dataUrl}" download="hakoniwa_photo.png" style="text-decoration:none;">\u2B07 PNG\u3067\u4FDD\u5B58\u3059\u308B</a>
          <button id="retake-photo-btn" class="action-btn" type="button">\u3068\u308A\u306A\u304A\u3059</button>
        </div>
      </div>
    `;
      this.photoModal.classList.add("open");
      document.getElementById("close-photo-modal")?.addEventListener("click", () => {
        this.photoModal.classList.remove("open");
      });
      document.getElementById("retake-photo-btn")?.addEventListener("click", () => {
        this.photoModal.classList.remove("open");
      });
    }
    render() {
      const mode = this.scene.getMode();
      const settings = this.scene.getSettings();
      const selected = this.scene.getSelectedItem();
      const isPhoto = mode === "photo";
      const prevScroll = this.root.querySelector(".drawer-body")?.scrollTop ?? 0;
      this.root.innerHTML = `
      <div class="top-bar">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <div class="brand-pill ui-interactive">\u{1F3E1} \u7BB1\u5EAD\u30D5\u30EC\u30F3\u30BA</div>
          <div class="mode-group ui-interactive">
            <button data-mode="move" class="pill-btn ${mode === "move" ? "active" : ""}" type="button">\u270B \u4E26\u3079\u308B</button>
            <button data-mode="pet" class="pill-btn mint ${mode === "pet" ? "active" : ""}" type="button">\u{1F495} \u306A\u3067\u308B</button>
            <button data-mode="feed" class="pill-btn peach ${mode === "feed" ? "active" : ""}" type="button">\u{1F370} \u3054\u306F\u3093</button>
          </div>
        </div>

        <div class="utility-group ui-interactive">
          <button id="btn-group-move" class="icon-pill" type="button" title="\u30AD\u30E3\u30E9\u5168\u4F53\u3092\u307E\u3068\u3081\u3066\u52D5\u304B\u3059\u304B\u5207\u308A\u66FF\u3048\u307E\u3059">
            ${settings.groupMoveCharacter ? "\u{1F9F8} \u30AD\u30E3\u30E9\u307E\u3068\u3081\u3066" : "\u{1F9E9} \u30D1\u30FC\u30C4\u500B\u5225"}
          </button>
          <button id="btn-photo-mode" class="icon-pill photo-btn" type="button">
            ${isPhoto ? "\u21A9 \u304A\u90E8\u5C4B\u306B\u623B\u308B" : "\u{1F4F7} \u5199\u771F\u30E2\u30FC\u30C9"}
          </button>
          <button id="btn-mute" class="icon-pill ${settings.muted ? "muted" : ""}" type="button">
            ${settings.muted ? "\u{1F507} \u6D88\u97F3" : "\u{1F50A} \u97F3\u3042\u308A"}
          </button>
          ${!isPhoto ? `<button id="btn-toggle-drawer" class="icon-pill" type="button">${this.drawerCollapsed ? "\u{1F6E0} \u30E1\u30CB\u30E5\u30FC\u958B\u304F" : "\u2715 \u3057\u307E\u3046"}</button>` : ""}
        </div>
      </div>

      ${isPhoto ? this.renderPhotoBar() : `
      <div class="workspace-area">
        <div class="left-status-col">
          <div class="status-badge ui-interactive">
            <div>\u{1F496} \u306A\u304B\u3088\u3057\u5EA6: <strong>${settings.affection}</strong></div>
            <div style="margin-top:3px;color:var(--text-muted);">
              ${mode === "move" ? "\u30C9\u30E9\u30C3\u30B0\u3067\u79FB\u52D5 / \u30BF\u30C3\u30D7\u30FB\u306A\u305E\u308A\u3067\u53CD\u5FDC\u266A" : mode === "pet" ? "\u30AD\u30E3\u30E9\u3092\u306A\u305E\u3063\u305F\u308A\u30BF\u30C3\u30D7\u3057\u3066\u53EF\u611B\u304C\u308D\u3046\u266A" : "\u304A\u3084\u3064\u3092\u30BF\u30C3\u30D7\u304B\u30AD\u30E3\u30E9\u3078\u30C9\u30E9\u30C3\u30B0\uFF01"}
            </div>
          </div>
        </div>

        <div class="drawer-shell">
          <div class="drawer-panel ui-interactive ${this.drawerCollapsed ? "collapsed" : ""}">
            <div class="drawer-tabs">
              <button data-tab="chara" class="tab-btn ${this.activeTab === "chara" ? "active" : ""}" type="button">
                <span>\u{1F467}</span><span>\u30AD\u30E3\u30E9</span>
              </button>
              <button data-tab="decor" class="tab-btn ${this.activeTab === "decor" ? "active" : ""}" type="button">
                <span>\u{1F6CB}\uFE0F</span><span>\u90E8\u5C4B\u30FB\u5BB6\u5177</span>
              </button>
              <button data-tab="motion" class="tab-btn ${this.activeTab === "motion" ? "active" : ""}" type="button">
                <span>\u2728</span><span>\u52D5\u304D\u30FB\u5C64</span>
              </button>
              <button data-tab="care" class="tab-btn ${this.activeTab === "care" ? "active" : ""}" type="button">
                <span>\u{1F4BE}</span><span>\u304A\u4E16\u8A71\u30FB\u4FDD\u5B58</span>
              </button>
            </div>
            <div class="drawer-body">
              ${this.renderTabContent(selected, settings)}
            </div>
          </div>
        </div>
      </div>
      `}
    `;
      const drawerBody = this.root.querySelector(".drawer-body");
      if (drawerBody) {
        drawerBody.scrollTop = prevScroll;
      }
      this.bindUIEvents(selected, settings);
    }
    getLayerPreviewUrl(item) {
      if (item.customDataUrl) return item.customDataUrl;
      if (item.expressions) {
        const expr = item.expressions.normal ?? Object.values(item.expressions).find(Boolean);
        if (expr?.customDataUrl) return expr.customDataUrl;
      }
      const preset = ALL_SPRITE_PRESETS.find((p) => p.key === item.textureKey);
      return preset?.path ?? null;
    }
    renderTabContent(selected, settings) {
      if (this.activeTab === "chara") {
        const items = this.scene.getItems();
        const curEyes = items.find((i) => i.groupTag === "character" && i.slot === "eyes")?.textureKey;
        const curHair = items.find((i) => i.groupTag === "character" && i.slot === "hair")?.textureKey;
        const curBody = items.find((i) => i.groupTag === "character" && i.slot === "body")?.textureKey;
        const faceItem = this.scene.getFaceLayerItem();
        const anchorItem = this.scene.getCharacterAnchorItem();
        const isWandering = (anchorItem ?? faceItem)?.motion.type === "wander";
        const curExpr = this.scene.getCurrentExpression();
        const layers = this.scene.getCharacterLayers();
        return `
        <div class="section-card">
          <div class="section-title">
            <span>\u{1F9E9} \u30D1\u30FC\u30C4\u30EC\u30A4\u30E4\u30FC\uFF08\u91CD\u306D\u5408\u308F\u305B\uFF09</span>
            <button id="btn-toggle-walk" data-toggle-walk="1" class="action-btn ${isWandering ? "mint" : ""}" style="flex:0 0 auto;min-width:auto;padding:3px 9px;font-size:11px;" type="button">
              ${isWandering ? "\u{1F6B6} \u304A\u3055\u3093\u307D\u4E2D" : "\u{1F6B6} \u6B69\u304B\u305B\u308B"}
            </button>
          </div>
          <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
            \u5DE6\u8DB3\u30FB\u53F3\u8155\u30FB\u9854\u30FB\u9AEA\u306E\u6BDB(1)\u306A\u3069\u30D1\u30FC\u30C4\u3054\u3068\u306B\u900F\u904EPNG\u3092\u8FFD\u52A0\u3067\u304D\u307E\u3059\u3002\u540C\u30B5\u30A4\u30BAPNG\u306A\u3089\u81EA\u52D5\u3067\u3074\u3063\u305F\u308A\u91CD\u306A\u308A\u307E\u3059\uFF01
          </div>

          <div class="part-chip-row">
            ${PART_LAYER_NAME_PRESETS.map(
          (name) => `<button data-quick-layer-name="${escapeHtml(name)}" class="part-chip" type="button">\uFF0B${escapeHtml(name)}</button>`
        ).join("")}
          </div>

          <input id="new-layer-name" class="cozy-input" type="text" maxlength="24" placeholder="\u30EC\u30A4\u30E4\u30FC\u540D\uFF08\u4F8B: \u5DE6\u8DB3\u30FB\u53F3\u8155\u30FB\u9AEA\u306E\u6BDB(1)\uFF09" value="${escapeHtml(this.pendingNewLayerName)}">

          <div class="btn-row">
            <button id="btn-add-part-png" class="action-btn primary" style="padding:6px 8px;font-size:11px;" type="button">\uFF0B PNG\u3067\u8FFD\u52A0</button>
            <button id="btn-add-part-batch" class="action-btn" style="padding:6px 8px;font-size:11px;" type="button">\u{1F4C1} \u8907\u6570PNG</button>
            <button id="btn-add-part-empty" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:6px 8px;font-size:11px;" type="button">\uFF0B \u7A7A\u67A0</button>
          </div>

          <div class="layer-list">
            ${layers.length === 0 ? `<div style="font-size:11px;color:var(--text-muted);text-align:center;padding:8px 0;">\u307E\u3060\u30D1\u30FC\u30C4\u30EC\u30A4\u30E4\u30FC\u304C\u3042\u308A\u307E\u305B\u3093</div>` : layers.map((layer, idx) => {
          const thumbUrl = this.getLayerPreviewUrl(layer);
          const isSelected = selected?.id === layer.id;
          const isHidden = layer.visible === false;
          const isEmptyPart = layer.slot === "part" && !layer.customDataUrl;
          const isAnchor = anchorItem?.id === layer.id;
          const isEditing = this.editingLayerId === layer.id;
          return `
                        <div class="layer-row ${isSelected ? "selected" : ""} ${isHidden ? "is-hidden" : ""}">
                          <div class="layer-row-top">
                            ${thumbUrl ? `<img class="layer-thumb" src="${thumbUrl}" alt="${escapeHtml(layer.label)}">` : `<div class="layer-thumb-empty">\u{1F5BC}</div>`}
                            <div class="layer-info">
                              ${isEditing ? `<input data-rename-input="${layer.id}" class="cozy-input" style="padding:3px 6px;font-size:11px;" type="text" maxlength="24" value="${escapeHtml(layer.label)}">` : `<button data-select-layer="${layer.id}" class="layer-name-btn" type="button" title="\u30AF\u30EA\u30C3\u30AF\u3067\u9078\u629E">${escapeHtml(layer.label)}</button>`}
                              <div class="layer-meta">
                                ${isAnchor ? '<span class="layer-badge anchor">\u57FA\u6E96</span>' : ""}
                                ${layer.slot === "face" ? '<span class="layer-badge face">\u611F\u60C5\u5DEE\u5206</span>' : ""}
                                ${isHidden ? '<span class="layer-badge">\u975E\u8868\u793A</span>' : ""}
                                ${isEmptyPart ? '<span class="layer-badge">PNG\u672A\u8A2D\u5B9A</span>' : ""}
                              </div>
                            </div>
                          </div>
                          <div class="layer-actions">
                            <button data-layer-vis="${layer.id}" class="mini-icon-btn ${isHidden ? "off" : ""}" type="button" title="${isHidden ? "\u8868\u793A\u3059\u308B" : "\u96A0\u3059"}">${isHidden ? "\u{1F648}" : "\u{1F441}"}</button>
                            <button data-layer-up="${layer.id}" class="mini-icon-btn" type="button" title="\u524D\u9762\u3078" ${idx === 0 ? "disabled" : ""}>\u25B2</button>
                            <button data-layer-down="${layer.id}" class="mini-icon-btn" type="button" title="\u80CC\u9762\u3078" ${idx === layers.length - 1 ? "disabled" : ""}>\u25BC</button>
                            <button data-layer-png="${layer.id}" class="mini-icon-btn ${isEmptyPart ? "primary" : ""}" type="button" title="PNG\u3092\u8A2D\u5B9A\u30FB\u5DEE\u3057\u66FF\u3048">${isEmptyPart ? "\uFF0BPNG" : "\u{1F5BC} \u5909\u66F4"}</button>
                            <button data-layer-rename="${layer.id}" class="mini-icon-btn" type="button" title="\u540D\u524D\u3092\u5909\u66F4">\u270E</button>
                            <button data-layer-adjust="${layer.id}" class="mini-icon-btn" type="button" title="\u4F4D\u7F6E\u30FB\u52D5\u304D\u30FB\u8A73\u7D30\u3092\u8ABF\u6574">\u2699</button>
                            <button data-layer-del="${layer.id}" class="mini-icon-btn danger" type="button" title="\u3053\u306E\u30EC\u30A4\u30E4\u30FC\u3092\u524A\u9664">\u{1F5D1}</button>
                          </div>
                        </div>
                      `;
        }).join("")}
          </div>
        </div>

        <div class="section-card">
          <div class="section-title">
            <span>\u{1F60A} \u611F\u60C5\u5DEE\u5206\uFF08\u9854\u5168\u4F53PNG\uFF09</span>
            <button data-toggle-walk="1" class="action-btn ${isWandering ? "mint" : ""}" style="flex:0 0 auto;min-width:auto;padding:3px 9px;font-size:11px;" type="button">
              ${isWandering ? "\u{1F6B6} \u304A\u3055\u3093\u307D\u4E2D" : "\u{1F6B6} \u6B69\u304B\u305B\u308B"}
            </button>
          </div>
          <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
            \u9854\u5168\u4F53\u306E\u900F\u904EPNG\u3092\u8A2D\u5B9A\u3059\u308B\u3068\u3001\u30BF\u30C3\u30D7\u30FB\u306A\u305E\u308B\uFF08\u306A\u3067\u308B\uFF09\u30FB\u6B69\u304D\u30FB\u3054\u306F\u3093\u306B\u5408\u308F\u305B\u3066\u81EA\u52D5\u3067\u5207\u308A\u66FF\u308F\u308A\u307E\u3059\u3002
          </div>
          <div class="expr-grid">
            ${EXPRESSION_SLOTS.map((slot) => {
          const exprData = faceItem?.expressions?.[slot.type];
          const isLive = curExpr === slot.type;
          return `
                <div data-expr-card="${slot.type}" class="expr-card ${exprData ? "has-img" : ""} ${isLive ? "is-live" : ""}">
                  ${isLive ? '<span class="expr-live-tag">\u8868\u793A\u4E2D</span>' : ""}
                  ${exprData?.customDataUrl ? `<img src="${exprData.customDataUrl}" alt="${slot.label}">` : `<div class="expr-placeholder">${slot.emoji}</div>`}
                  <div style="text-align:center;line-height:1.25;">
                    <div>${slot.label}</div>
                    <div style="font-size:10px;color:var(--text-muted);font-weight:400;">${slot.hint}</div>
                  </div>
                  <div class="btn-row" style="width:100%;gap:3px;">
                    <button data-upload-expr="${slot.type}" class="action-btn ${exprData ? "" : "primary"}" style="padding:3px 5px;font-size:10px;min-width:auto;" type="button">
                      ${exprData ? "\u5909\u66F4" : "\uFF0BPNG"}
                    </button>
                    ${exprData ? `
                      <button data-preview-expr="${slot.type}" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:3px 6px;font-size:10px;" type="button" title="\u8868\u60C5\u3092\u30C6\u30B9\u30C8\u8868\u793A">\u25B6</button>
                      <button data-clear-expr="${slot.type}" class="action-btn danger" style="flex:0 0 auto;min-width:auto;padding:3px 6px;font-size:10px;" type="button" title="\u3053\u306E\u5DEE\u5206\u3092\u524A\u9664">\xD7</button>
                    ` : ""}
                  </div>
                </div>
              `;
        }).join("")}
          </div>
          ${faceItem ? `<button id="btn-adjust-face" class="action-btn" style="font-size:11px;padding:5px 8px;" type="button">\u{1F3AF} \u9854\u30EC\u30A4\u30E4\u30FC\u306E\u4F4D\u7F6E\u30FB\u5927\u304D\u3055\u30FB\u5C64\u3092\u8ABF\u6574</button>` : ""}
        </div>

        ${this.renderPg2vSection(false)}

        <div class="section-card">
          <div class="section-title"><span>\u{1F4E4} \u5358\u4F53PNG\u30FB\u5BB6\u5177\u30FB\u3054\u306F\u3093\u8AAD\u8FBC</span></div>
          <select id="upload-slot-select" class="cozy-select">
            <option value="body" ${this.customUploadSlot === "body" ? "selected" : ""}>1\u679A\u7D75\u30AD\u30E3\u30E9\u3068\u3057\u3066\u914D\u7F6E\uFF08\u5143\u306E\u5B50\u3068\u4EA4\u4EE3\uFF09</option>
            <option value="part" ${this.customUploadSlot === "part" ? "selected" : ""}>\u30D1\u30FC\u30C4\u30EC\u30A4\u30E4\u30FC\u3068\u3057\u3066\u8FFD\u52A0</option>
            <option value="face" ${this.customUploadSlot === "face" ? "selected" : ""}>\u9854\u5168\u4F53\u30EC\u30A4\u30E4\u30FC\uFF08\u901A\u5E38\u5DEE\u5206\uFF09\u3068\u3057\u3066\u914D\u7F6E</option>
            <option value="eyes" ${this.customUploadSlot === "eyes" ? "selected" : ""}>\u76EE\u30D1\u30FC\u30C4\u3068\u3057\u3066\u914D\u7F6E</option>
            <option value="hair" ${this.customUploadSlot === "hair" ? "selected" : ""}>\u9AEA\u30D1\u30FC\u30C4\u3068\u3057\u3066\u914D\u7F6E</option>
            <option value="accessory" ${this.customUploadSlot === "accessory" ? "selected" : ""}>\u30A2\u30AF\u30BB\u3068\u3057\u3066\u914D\u7F6E</option>
            <option value="furniture" ${this.customUploadSlot === "furniture" ? "selected" : ""}>\u5BB6\u5177\u30FB\u5C0F\u7269\u3068\u3057\u3066\u914D\u7F6E</option>
            <option value="food" ${this.customUploadSlot === "food" ? "selected" : ""}>\u3054\u306F\u3093\u3068\u3057\u3066\u914D\u7F6E</option>
          </select>
          <button id="btn-upload-part" class="action-btn" type="button">\u{1F4C1} PNG\u3092\u9078\u3093\u3067\u914D\u7F6E</button>
        </div>

        <div class="section-card">
          <div class="section-title"><span>\u{1F440} \u76EE\u3092\u30C1\u30A7\u30F3\u30B8\uFF08\u521D\u671F\u30AD\u30E3\u30E9\u7528\uFF09</span></div>
          <div class="preset-grid">
            ${EYES_PRESETS.map(
          (p) => `
              <button data-swap-slot="eyes" data-preset-key="${p.key}" class="preset-card ${curEyes === p.key ? "selected" : ""}" type="button">
                <img src="${p.path}" alt="${p.label}">
                <span>${p.label}</span>
              </button>
            `
        ).join("")}
          </div>
        </div>

        <div class="section-card">
          <div class="section-title"><span>\u{1F380} \u9AEA\u3092\u30C1\u30A7\u30F3\u30B8\uFF08\u521D\u671F\u30AD\u30E3\u30E9\u7528\uFF09</span></div>
          <div class="preset-grid cols-3">
            ${HAIR_PRESETS.map(
          (p) => `
              <button data-swap-slot="hair" data-preset-key="${p.key}" class="preset-card ${curHair === p.key ? "selected" : ""}" type="button">
                <img src="${p.path}" alt="${p.label}">
                <span>${p.label}</span>
              </button>
            `
        ).join("")}
          </div>
        </div>

        <div class="section-card">
          <div class="section-title"><span>\u{1F457} \u4F53\u30FB\u30A2\u30AF\u30BB\u3092\u8FFD\u52A0/\u5909\u66F4</span></div>
          <div class="preset-grid">
            ${BODY_PRESETS.map(
          (p) => `
              <button data-swap-slot="body" data-preset-key="${p.key}" class="preset-card ${curBody === p.key ? "selected" : ""}" type="button">
                <img src="${p.path}" alt="${p.label}">
                <span>${p.label}</span>
              </button>
            `
        ).join("")}
            ${ACCESSORY_PRESETS.map(
          (p) => `
              <button data-add-preset="${p.key}" class="preset-card" type="button">
                <img src="${p.path}" alt="${p.label}">
                <span>\uFF0B ${p.label}</span>
              </button>
            `
        ).join("")}
          </div>
        </div>
      `;
      }
      if (this.activeTab === "decor") {
        return `
        <div class="section-card">
          <div class="section-title">
            <span>\u{1F5BC} \u58C1\u7D19</span>
            <button id="btn-upload-wall" class="action-btn" style="flex:0 0 auto;padding:4px 8px;font-size:11px;" type="button">\uFF0B\u753B\u50CF\u8AAD\u8FBC</button>
          </div>
          <div class="preset-grid">
            ${WALLPAPER_PRESETS.map(
          (w) => `
              <button data-wall-key="${w.key}" class="preset-card bg-thumb ${settings.wallpaperKey === w.key && !settings.wallpaperCustomUrl ? "selected" : ""}" type="button">
                <img src="${w.path}" alt="${w.label}">
                <span>${w.label}</span>
              </button>
            `
        ).join("")}
          </div>
        </div>

        <div class="section-card">
          <div class="section-title">
            <span>\u{1FAB5} \u5E8A</span>
            <button id="btn-upload-floor" class="action-btn" style="flex:0 0 auto;padding:4px 8px;font-size:11px;" type="button">\uFF0B\u753B\u50CF\u8AAD\u8FBC</button>
          </div>
          <div class="preset-grid cols-3">
            ${FLOOR_PRESETS.map(
          (f) => `
              <button data-floor-key="${f.key}" class="preset-card bg-thumb ${settings.floorKey === f.key && !settings.floorCustomUrl ? "selected" : ""}" type="button">
                <img src="${f.path}" alt="${f.label}">
                <span>${f.label}</span>
              </button>
            `
        ).join("")}
          </div>
        </div>

        <div class="section-card">
          <div class="section-title"><span>\u{1F6CB}\uFE0F \u5BB6\u5177\u30FB\u3054\u3061\u305D\u3046\u3092\u7F6E\u304F</span></div>
          <div class="preset-grid">
            ${[...FURNITURE_PRESETS, ...FOOD_PRESETS].map(
          (p) => `
              <button data-add-preset="${p.key}" class="preset-card" type="button">
                <img src="${p.path}" alt="${p.label}">
                <span>\uFF0B ${p.label}</span>
              </button>
            `
        ).join("")}
          </div>
        </div>
      `;
      }
      if (this.activeTab === "motion") {
        const items = [...this.scene.getItems()].sort((a, b) => b.depth - a.depth);
        const anchor = this.scene.getCharacterAnchorItem();
        const chipSelectorHtml = items.length > 0 ? `
        <div class="section-card">
          <div class="section-title"><span>\u{1F9E9} \u30D1\u30FC\u30C4\u5207\u308A\u66FF\u3048\uFF08\u91CD\u306A\u3063\u305F\u5C64\u3092\u9078\u629E\uFF09</span></div>
          <div class="part-chip-row">
            ${items.map(
          (it) => `<button data-select-item="${it.id}" class="part-chip ${selected?.id === it.id ? "selected" : ""}" type="button">${it.visible === false ? "\u{1F648} " : ""}${escapeHtml(it.label)}</button>`
        ).join("")}
          </div>
        </div>
      ` : "";
        if (!selected) {
          return `
          ${chipSelectorHtml}
          <div class="section-card">
            <div class="section-title"><span>\u{1F3AF} \u30D1\u30FC\u30C4\u3092\u9078\u629E\u3057\u3066\u306D</span></div>
            <p style="margin:0;font-size:12px;color:var(--text-muted);line-height:1.5;">
              \u304A\u90E8\u5C4B\u306E\u30AD\u30E3\u30E9\u30D1\u30FC\u30C4\u3084\u5BB6\u5177\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u3001\u91CD\u306A\u308A\u9806\uFF08\u524D\u9762\u30FB\u80CC\u9762\uFF09\u3001\u8868\u793A\u5207\u66FF\u3001\u4F4D\u7F6E\u5FAE\u8ABF\u6574\u3001\u5927\u304D\u3055\u3001\u3086\u308C\u52D5\u304D\u3092\u7D30\u304B\u304F\u8A2D\u5B9A\u3067\u304D\u307E\u3059\u3002
            </p>
          </div>
        `;
        }
        const isCharMember = selected.groupTag === "character" || selected.slot === "part" || selected.slot === "face";
        const isAnchorSelected = anchor?.id === selected.id;
        return `
        ${chipSelectorHtml}
        <div class="section-card">
          <div class="section-title">
            <span>\u{1F3AF} \u9078\u629E\u4E2D\u30D1\u30FC\u30C4\u8A2D\u5B9A</span>
            <button id="btn-delete-item" class="action-btn danger" style="flex:0 0 auto;min-width:auto;padding:3px 8px;font-size:11px;" type="button">\u{1F5D1} \u524A\u9664</button>
          </div>

          <div style="display:flex;gap:5px;align-items:center;">
            <input id="input-selected-rename" class="cozy-input" type="text" maxlength="24" value="${escapeHtml(selected.label)}" placeholder="\u30D1\u30FC\u30C4\u540D">
            <button id="btn-toggle-visibility" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:6px 9px;font-size:11px;" type="button">
              ${selected.visible === false ? "\u{1F648} \u975E\u8868\u793A" : "\u{1F441} \u8868\u793A\u4E2D"}
            </button>
          </div>

          ${selected.slot === "face" ? `<div style="font-size:11px;color:var(--text-muted);line-height:1.4;">\u203B \u9854\u30EC\u30A4\u30E4\u30FC\u306F\u300C\u30AD\u30E3\u30E9\u9023\u643A\u4E2D\u300D\u306B\u3059\u308B\u3068\u304A\u3055\u3093\u307D\u4E2D\u3082\u672C\u4F53\u3068\u4E00\u7DD2\u306B\u79FB\u52D5\u30FB\u53CD\u8EE2\u3057\u307E\u3059\u3002</div>` : isAnchorSelected && settings.groupMoveCharacter ? `<div style="font-size:11px;color:var(--text-muted);line-height:1.4;">\u203B \u57FA\u6E96\u30D1\u30FC\u30C4\u306E\u5927\u304D\u3055\u3092\u5909\u3048\u308B\u3068\u3001\u9023\u643A\u4E2D\u306E\u5168\u30D1\u30FC\u30C4\u3082\u4E00\u7DD2\u306B\u62E1\u5927\u7E2E\u5C0F\u3057\u307E\u3059\u3002</div>` : ""}

          <div class="btn-row">
            <button id="btn-layer-up" class="action-btn" type="button">\u2B06 \u524D\u9762\u3078</button>
            <button id="btn-layer-down" class="action-btn" type="button">\u2B07 \u80CC\u9762\u3078</button>
          </div>
          <div class="btn-row">
            <button id="btn-flip-x" class="action-btn" type="button">\u2194 \u5DE6\u53F3\u53CD\u8EE2</button>
            <button id="btn-toggle-group" class="action-btn" type="button">${selected.groupTag === "character" ? "\u{1F517} \u30AD\u30E3\u30E9\u9023\u643A\u4E2D" : "\u{1F513} \u5358\u72EC\u30D1\u30FC\u30C4"}</button>
          </div>

          <div class="slider-row">
            <div class="slider-label"><span>\u4F4D\u7F6E\u306E\u5FAE\u8ABF\u6574</span><span>1px\u5358\u4F4D\u8ABF\u6574</span></div>
            <div class="nudge-row">
              <button data-nudge="-0.004,0" class="action-btn" style="min-width:auto;padding:4px 0;font-size:11px;" type="button">\u2B05 \u5DE6</button>
              <button data-nudge="0,-0.004" class="action-btn" style="min-width:auto;padding:4px 0;font-size:11px;" type="button">\u2B06 \u4E0A</button>
              <button data-nudge="0,0.004" class="action-btn" style="min-width:auto;padding:4px 0;font-size:11px;" type="button">\u2B07 \u4E0B</button>
              <button data-nudge="0.004,0" class="action-btn" style="min-width:auto;padding:4px 0;font-size:11px;" type="button">\u27A1 \u53F3</button>
            </div>
            ${isCharMember && anchor && !isAnchorSelected ? `<button id="btn-align-anchor" class="action-btn" style="margin-top:4px;padding:5px 8px;font-size:11px;" type="button">\u{1F3AF} \u57FA\u6E96\u30D1\u30FC\u30C4\u3068\u540C\u3058\u4F4D\u7F6E\u306B\u63C3\u3048\u308B</button>` : ""}
          </div>

          <div class="slider-row">
            <div class="slider-label"><span>${isAnchorSelected && settings.groupMoveCharacter ? "\u30AD\u30E3\u30E9\u5168\u4F53\u306E\u5927\u304D\u3055" : "\u3053\u306E\u30D1\u30FC\u30C4\u306E\u5927\u304D\u3055"}</span><span id="label-scale-val">${Math.round(selected.scale * 100)}%</span></div>
            <input id="slider-scale" type="range" min="0.16" max="1.4" step="0.02" value="${selected.scale}">
          </div>

          ${isCharMember && anchor && !isAnchorSelected ? `
          <div class="slider-row">
            <div class="slider-label"><span>\u{1F9F8} \u30AD\u30E3\u30E9\u5168\u4F53\u306E\u5927\u304D\u3055</span><span id="label-group-scale-val">${Math.round(anchor.scale * 100)}%</span></div>
            <input id="slider-group-scale" type="range" min="0.16" max="1.4" step="0.02" value="${anchor.scale}">
          </div>
          ` : ""}
        </div>

        <div class="section-card">
          <div class="section-title"><span>\u2728 \u30D1\u30FC\u30C4\u306E\u5F85\u6A5F\u30E2\u30FC\u30B7\u30E7\u30F3</span></div>
          <select id="select-motion-type" class="cozy-select">
            ${Object.entries(MOTION_LABELS).map(
          ([val, label]) => `<option value="${val}" ${selected.motion.type === val ? "selected" : ""}>${label}</option>`
        ).join("")}
          </select>

          <div class="slider-row">
            <div class="slider-label"><span>\u901F\u3055</span><span id="label-speed-val">${selected.motion.speed.toFixed(1)}x</span></div>
            <input id="slider-motion-speed" type="range" min="0.2" max="3.0" step="0.1" value="${selected.motion.speed}">
          </div>

          <div class="slider-row">
            <div class="slider-label"><span>\u52D5\u304D\u306E\u5E45</span><span id="label-range-val">${selected.motion.range}</span></div>
            <input id="slider-motion-range" type="range" min="0" max="32" step="1" value="${selected.motion.range}">
          </div>
        </div>
      `;
      }
      return `
      <div class="section-card">
        <div class="section-title"><span>\u{1F495} \u304A\u4E16\u8A71\u30FB\u3075\u308C\u3042\u3044\u8A2D\u5B9A\uFF08\u5168\u4F53\u30AA\u30F3/\u30AA\u30D5\uFF09</span></div>
        <div class="toggle-row">
          <span>\u300C\u306A\u3067\u308B\u30FB\u306A\u305E\u308B\u300D\u53CD\u5FDC\u3092\u6709\u52B9\u306B\u3059\u308B</span>
          <button id="toggle-global-pet" class="toggle-switch ${settings.globalPetEnabled ? "on" : ""}" type="button"></button>
        </div>
        <div class="toggle-row">
          <span>\u300C\u3054\u306F\u3093\u300D\u53CD\u5FDC\u3092\u6709\u52B9\u306B\u3059\u308B</span>
          <button id="toggle-global-feed" class="toggle-switch ${settings.globalFeedEnabled ? "on" : ""}" type="button"></button>
        </div>
        <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
          \u30AA\u30F3\u306E\u3068\u304D\u306F\u30AD\u30E3\u30E9\u3092\u30BF\u30C3\u30D7\u3057\u305F\u308A\u4E0A\u3092\u306A\u305E\u308B\u3060\u3051\u3067\u81EA\u52D5\u3067\u8868\u60C5\u304C\u5909\u308F\u308A\u307E\u3059\u3002
        </div>
      </div>

      ${selected ? `
        <div class="section-card">
          <div class="section-title"><span>\u{1F9F8} \u9078\u629E\u4E2D\u300C${escapeHtml(selected.label)}\u300D\u306E\u304A\u4E16\u8A71\u8A2D\u5B9A</span></div>
          <div class="toggle-row">
            <span>\u306A\u3067\u308B\u3068\u559C\u3076</span>
            <button id="toggle-item-pet" class="toggle-switch ${selected.care.pettable ? "on" : ""}" type="button"></button>
          </div>
          <div class="toggle-row">
            <span>\u3054\u306F\u3093\u3092\u98DF\u3079\u3089\u308C\u308B</span>
            <button id="toggle-item-feedable" class="toggle-switch ${selected.care.feedable ? "on" : ""}" type="button"></button>
          </div>
          <div class="toggle-row">
            <span>\u98DF\u3079\u7269\u30A2\u30A4\u30C6\u30E0\u306B\u3059\u308B</span>
            <button id="toggle-item-food" class="toggle-switch ${selected.care.isFood ? "on" : ""}" type="button"></button>
          </div>
        </div>
      ` : ""}

      ${this.renderPg2vSection(true)}
    `;
    }
    renderPg2vSection(includeReset) {
      const resolvedName = formatPg2vFilename(this.pendingExportFilename);
      const canShare = this.lastExport ? this.canSharePg2vFile(this.lastExport.filename) : false;
      return `
      <div class="section-card">
        <div class="section-title"><span>\u{1F4BE} \u4FDD\u5B58\u30FB\u8AAD\u8FBC\uFF08\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8 / \u30A4\u30F3\u30DD\u30FC\u30C8\uFF09</span></div>
        <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
          \u30AB\u30B9\u30BF\u30E0\u30D1\u30FC\u30C4\u30FB\u611F\u60C5\u5DEE\u5206\u30FB\u52D5\u304D\u30FB\u304A\u4E16\u8A71\u8A2D\u5B9A\u30FB\u304A\u90E8\u5C4B\u306E\u914D\u7F6E\u3092\u307E\u3068\u3081\u3066 <strong>.pg2v</strong> \u30D5\u30A1\u30A4\u30EB\u3067\u4FDD\u5B58\uFF0F\u5FA9\u5143\u3067\u304D\u307E\u3059\u3002
        </div>
        <div class="slider-row">
          <div class="slider-label">
            <span>\u30D5\u30A1\u30A4\u30EB\u540D</span>
            <span>\u62E1\u5F35\u5B50 .pg2v \u81EA\u52D5\u4ED8\u4E0E</span>
          </div>
          <div class="filename-input-wrap">
            <input id="input-export-filename" class="cozy-input" type="text" maxlength="64" placeholder="\u30D5\u30A1\u30A4\u30EB\u540D\u3092\u5165\u529B\uFF08\u4F8B: my_chara\uFF09" value="${escapeHtml(this.pendingExportFilename)}">
            <span class="filename-ext-badge">.pg2v</span>
          </div>
          <div class="pg2v-preview-line">\u4FDD\u5B58\u540D: <strong id="export-filename-preview">${escapeHtml(resolvedName)}</strong></div>
        </div>
        <div class="btn-row">
          <button id="btn-export-pg2v" class="action-btn mint" type="button">\u2B07 \u30A8\u30AF\u30B9\u30DD\u30FC\u30C8</button>
          <button id="btn-import-pg2v" class="action-btn" type="button">\u{1F4C2} \u30A4\u30F3\u30DD\u30FC\u30C8</button>
        </div>
        ${this.pg2vFeedback ? `
          <div class="pg2v-feedback ${this.pg2vFeedback.type}">
            <div>${escapeHtml(this.pg2vFeedback.message)}</div>
            ${this.pg2vFeedback.type === "success" && this.lastExport ? `
              <div class="pg2v-fallback-actions">
                <a id="pg2v-fallback-download" class="action-btn pg2v-mini-btn" href="${escapeHtml(this.lastExport.blobUrl ?? "#")}" download="${escapeHtml(this.lastExport.filename)}">\u{1F4E5} \u624B\u52D5\u3067\u4FDD\u5B58</a>
                ${canShare ? `<button id="btn-share-pg2v" class="action-btn pg2v-mini-btn" type="button">\u{1F4E4} \u5171\u6709/\u4FDD\u5B58</button>` : ""}
                <button id="btn-open-pg2v" class="action-btn pg2v-mini-btn" type="button">\u{1FA9F} \u5225\u30BF\u30D6\u3067\u958B\u304F</button>
                <button id="btn-copy-pg2v" class="action-btn pg2v-mini-btn" type="button">\u{1F4CB} \u30B3\u30D4\u30FC</button>
              </div>
            ` : ""}
          </div>
        ` : ""}
        ${includeReset ? `<button id="btn-reset-room" class="action-btn danger" type="button">\u{1F504} \u521D\u671F\u306E\u304A\u90E8\u5C4B\u306B\u3082\u3069\u3059</button>` : ""}
      </div>
    `;
    }
    renderPhotoBar() {
      const curFrame = this.scene.getPhotoFrame();
      const faceItem = this.scene.getFaceLayerItem();
      const photoExpr = this.scene.getPhotoExpression();
      const availableExprs = faceItem?.expressions ? EXPRESSION_SLOTS.filter((s) => Boolean(faceItem.expressions?.[s.type])) : [];
      const showPresetEyes = availableExprs.length === 0 && this.scene.hasPresetCharacterEyes();
      const hasAnchor = Boolean(this.scene.getCharacterAnchorItem());
      return `
      <div class="photo-bar active ui-interactive">
        ${availableExprs.length > 0 ? `
        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:700;">\u611F\u60C5\u5DEE\u5206:</span>
          <button data-photo-expr="auto" class="action-btn ${photoExpr === null ? "primary" : ""}" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">\u81EA\u52D5</button>
          ${availableExprs.map(
        (s) => `<button data-photo-expr="${s.type}" class="action-btn ${photoExpr === s.type ? "primary" : ""}" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">${s.emoji} ${s.label}</button>`
      ).join("")}
        </div>
        ` : showPresetEyes ? `
        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:700;">\u8868\u60C5:</span>
          ${EYES_PRESETS.map(
        (e) => `<button data-photo-eyes="${e.key}" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">${e.label}</button>`
      ).join("")}
        </div>
        ` : ""}

        ${hasAnchor ? `<button id="btn-photo-flip" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:4px 9px;font-size:11px;" type="button">\u2194 \u5411\u304D\u53CD\u8EE2</button>` : ""}

        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:700;">\u67A0:</span>
          ${[
        ["none", "\u306A\u3057"],
        ["polaroid", "\u30C1\u30A7\u30AD"],
        ["ribbon", "\u30EA\u30DC\u30F3"],
        ["sparkle", "\u304D\u3089\u304D\u3089"]
      ].map(
        ([id, lbl]) => `<button data-photo-frame="${id}" class="action-btn ${curFrame === id ? "primary" : ""}" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">${lbl}</button>`
      ).join("")}
        </div>

        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:700;">\u30B9\u30BF\u30F3\u30D7:</span>
          ${PHOTO_STICKERS.map(
        (em) => `<button data-add-sticker="${em}" class="sticker-btn" type="button">${em}</button>`
      ).join("")}
          <button id="btn-clear-stickers" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">\u6D88\u3059</button>
        </div>

        <button id="btn-take-photo" class="action-btn primary" style="flex:0 0 auto;padding:8px 16px;" type="button">\u{1F4F8} \u30D1\u30B7\u30E3\u30C3\u3068\u4FDD\u5B58</button>
      </div>
    `;
    }
    bindUIEvents(selected, settings) {
      this.root.querySelectorAll("[data-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.scene.audio.unlockAndStartBgm();
          const m = btn.dataset.mode;
          this.scene.setMode(m);
        });
      });
      document.getElementById("btn-group-move")?.addEventListener("click", () => {
        this.scene.audio.playSfx("click");
        this.scene.updateSettings({ groupMoveCharacter: !settings.groupMoveCharacter });
      });
      document.getElementById("btn-photo-mode")?.addEventListener("click", () => {
        this.scene.audio.unlockAndStartBgm();
        this.scene.setMode(this.scene.getMode() === "photo" ? "move" : "photo");
      });
      document.getElementById("btn-mute")?.addEventListener("click", () => {
        this.scene.updateSettings({ muted: !settings.muted });
        if (!settings.muted) {
          this.showToast("\u97F3\u58F0\u3092\u30DF\u30E5\u30FC\u30C8\u306B\u3057\u307E\u3057\u305F");
        } else {
          this.scene.audio.unlockAndStartBgm();
          this.showToast("\u97F3\u58F0\u3092\u30AA\u30F3\u306B\u3057\u307E\u3057\u305F");
        }
      });
      document.getElementById("btn-toggle-drawer")?.addEventListener("click", () => {
        this.drawerCollapsed = !this.drawerCollapsed;
        this.scene.audio.playSfx("click");
        this.render();
      });
      this.root.querySelectorAll("[data-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.activeTab = btn.dataset.tab;
          this.scene.audio.playSfx("click");
          this.render();
        });
      });
      const newLayerNameInput = document.getElementById("new-layer-name");
      if (newLayerNameInput) {
        newLayerNameInput.addEventListener("focus", () => {
          this.isEditingText = true;
        });
        newLayerNameInput.addEventListener("blur", () => {
          this.isEditingText = false;
        });
        newLayerNameInput.addEventListener("input", () => {
          this.pendingNewLayerName = newLayerNameInput.value;
        });
      }
      this.root.querySelectorAll("[data-quick-layer-name]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const base = btn.dataset.quickLayerName;
          this.pendingNewLayerName = base;
          if (newLayerNameInput) {
            newLayerNameInput.value = base;
          }
          this.scene.audio.playSfx("click");
        });
      });
      document.getElementById("btn-add-part-png")?.addEventListener("click", () => {
        this.partLayerAddMode = "single";
        this.partLayerAddInput.click();
      });
      document.getElementById("btn-add-part-batch")?.addEventListener("click", () => {
        this.partLayerAddMode = "batch";
        this.partLayerAddInput.click();
      });
      document.getElementById("btn-add-part-empty")?.addEventListener("click", async () => {
        const name = (this.pendingNewLayerName || "").trim() || `\u30D1\u30FC\u30C4${this.scene.getCharacterLayers().length + 1}`;
        this.pendingNewLayerName = "";
        await this.scene.addPartLayer(name);
        this.showToast(`\u7A7A\u30EC\u30A4\u30E4\u30FC\u300C${name}\u300D\u3092\u8FFD\u52A0\u3057\u307E\u3057\u305F\uFF01`);
      });
      this.root.querySelectorAll("[data-select-layer]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.scene.audio.playSfx("click");
          this.scene.selectItem(btn.dataset.selectLayer);
        });
      });
      this.root.querySelectorAll("[data-layer-vis]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const visible = this.scene.toggleItemVisibility(btn.dataset.layerVis);
          this.showToast(visible ? "\u30EC\u30A4\u30E4\u30FC\u3092\u8868\u793A\u3057\u307E\u3057\u305F" : "\u30EC\u30A4\u30E4\u30FC\u3092\u975E\u8868\u793A\u306B\u3057\u307E\u3057\u305F");
        });
      });
      this.root.querySelectorAll("[data-layer-up]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.scene.swapCharacterLayerOrder(btn.dataset.layerUp, "up");
        });
      });
      this.root.querySelectorAll("[data-layer-down]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.scene.swapCharacterLayerOrder(btn.dataset.layerDown, "down");
        });
      });
      this.root.querySelectorAll("[data-layer-png]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.pendingReplaceLayerId = btn.dataset.layerPng;
          this.partLayerReplaceInput.click();
        });
      });
      this.root.querySelectorAll("[data-layer-rename]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.layerRename;
          this.editingLayerId = this.editingLayerId === id ? null : id;
          this.scene.audio.playSfx("click");
          this.render();
          if (this.editingLayerId === id) {
            const inp = this.root.querySelector(`[data-rename-input="${id}"]`);
            inp?.focus();
            inp?.select();
          }
        });
      });
      this.root.querySelectorAll("[data-rename-input]").forEach((inp) => {
        const id = inp.dataset.renameInput;
        let committed = false;
        const commit = () => {
          if (committed) return;
          committed = true;
          this.isEditingText = false;
          this.editingLayerId = null;
          this.scene.renameItem(id, inp.value);
          this.render();
        };
        inp.addEventListener("focus", () => {
          this.isEditingText = true;
        });
        inp.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            commit();
          } else if (e.key === "Escape") {
            committed = true;
            this.isEditingText = false;
            this.editingLayerId = null;
            this.render();
          }
        });
        inp.addEventListener("blur", commit);
      });
      this.root.querySelectorAll("[data-layer-adjust]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.activeTab = "motion";
          this.scene.audio.playSfx("click");
          this.scene.selectItem(btn.dataset.layerAdjust);
        });
      });
      this.root.querySelectorAll("[data-layer-del]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.scene.deleteItem(btn.dataset.layerDel);
          this.showToast("\u30EC\u30A4\u30E4\u30FC\u3092\u524A\u9664\u3057\u307E\u3057\u305F");
        });
      });
      this.root.querySelectorAll("[data-toggle-walk]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nowWalking = this.scene.toggleCharacterWander();
          this.showToast(nowWalking ? "\u304A\u3055\u3093\u307D\uFF08\u81EA\u52D5\u6B69\u304D\uFF09\u3092\u958B\u59CB\u3057\u307E\u3057\u305F\uFF01" : "\u304A\u3055\u3093\u307D\u3092\u304A\u4F11\u307F\u3057\u307E\u3057\u305F");
        });
      });
      this.root.querySelectorAll("[data-upload-expr]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.pendingExpressionSlot = btn.dataset.uploadExpr;
          this.faceExpressionInput.click();
        });
      });
      this.root.querySelectorAll("[data-preview-expr]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const expr = btn.dataset.previewExpr;
          this.scene.audio.playSfx("swap");
          this.scene.triggerExpressionPreview(expr, 1.8);
        });
      });
      this.root.querySelectorAll("[data-clear-expr]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const expr = btn.dataset.clearExpr;
          this.scene.clearFaceExpression(expr);
          this.showToast("\u611F\u60C5\u5DEE\u5206PNG\u3092\u5916\u3057\u307E\u3057\u305F");
        });
      });
      document.getElementById("btn-adjust-face")?.addEventListener("click", () => {
        const faceItem = this.scene.getFaceLayerItem();
        if (faceItem) {
          this.activeTab = "motion";
          this.scene.audio.playSfx("click");
          this.scene.selectItem(faceItem.id);
        }
      });
      this.root.querySelectorAll("[data-swap-slot]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const slot = btn.dataset.swapSlot;
          const key = btn.dataset.presetKey;
          const preset = [...EYES_PRESETS, ...HAIR_PRESETS, ...BODY_PRESETS].find((p) => p.key === key);
          if (preset) this.scene.swapCharacterSlot(slot, preset);
        });
      });
      this.root.querySelectorAll("[data-add-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.addPreset;
          const preset = [...ACCESSORY_PRESETS, ...FURNITURE_PRESETS, ...FOOD_PRESETS].find((p) => p.key === key);
          if (preset) {
            this.scene.addPresetItem(preset);
            this.showToast(`\u300C${preset.label}\u300D\u3092\u8FFD\u52A0\u3057\u307E\u3057\u305F\uFF01`);
          }
        });
      });
      const slotSelect = document.getElementById("upload-slot-select");
      slotSelect?.addEventListener("change", () => {
        this.customUploadSlot = slotSelect.value;
      });
      document.getElementById("btn-upload-part")?.addEventListener("click", () => {
        this.customPartInput.click();
      });
      this.root.querySelectorAll("[data-wall-key]").forEach((btn) => {
        btn.addEventListener("click", () => {
          void this.scene.setWallpaper(btn.dataset.wallKey);
        });
      });
      this.root.querySelectorAll("[data-floor-key]").forEach((btn) => {
        btn.addEventListener("click", () => {
          void this.scene.setFloor(btn.dataset.floorKey);
        });
      });
      document.getElementById("btn-upload-wall")?.addEventListener("click", () => {
        this.customWallInput.click();
      });
      document.getElementById("btn-upload-floor")?.addEventListener("click", () => {
        this.customFloorInput.click();
      });
      this.root.querySelectorAll("[data-select-item]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.scene.audio.playSfx("click");
          this.scene.selectItem(btn.dataset.selectItem);
        });
      });
      if (selected) {
        const renameInput = document.getElementById("input-selected-rename");
        if (renameInput) {
          renameInput.addEventListener("focus", () => {
            this.isEditingText = true;
          });
          renameInput.addEventListener("blur", () => {
            this.isEditingText = false;
            if (renameInput.value.trim() && renameInput.value.trim() !== selected.label) {
              this.scene.renameItem(selected.id, renameInput.value);
            }
          });
          renameInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              renameInput.blur();
            }
          });
        }
        document.getElementById("btn-toggle-visibility")?.addEventListener("click", () => {
          const visible = this.scene.toggleItemVisibility(selected.id);
          this.showToast(visible ? "\u8868\u793A\u3057\u307E\u3057\u305F" : "\u975E\u8868\u793A\u306B\u3057\u307E\u3057\u305F");
        });
        document.getElementById("btn-layer-up")?.addEventListener("click", () => {
          this.scene.moveItemLayer(selected.id, "up");
        });
        document.getElementById("btn-layer-down")?.addEventListener("click", () => {
          this.scene.moveItemLayer(selected.id, "down");
        });
        document.getElementById("btn-flip-x")?.addEventListener("click", () => {
          this.scene.audio.playSfx("click");
          this.scene.flipCharacterGroup(selected.id);
        });
        document.getElementById("btn-toggle-group")?.addEventListener("click", () => {
          this.scene.audio.playSfx("click");
          this.scene.updateItem(selected.id, {
            groupTag: selected.groupTag === "character" ? void 0 : "character"
          });
        });
        document.getElementById("btn-delete-item")?.addEventListener("click", () => {
          this.scene.deleteItem(selected.id);
          this.showToast("\u30D1\u30FC\u30C4\u3092\u524A\u9664\u3057\u307E\u3057\u305F");
        });
        this.root.querySelectorAll("[data-nudge]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const [dxStr, dyStr] = (btn.dataset.nudge || "0,0").split(",");
            this.scene.audio.playSfx("click");
            this.scene.nudgeItem(selected.id, Number(dxStr), Number(dyStr));
          });
        });
        document.getElementById("btn-align-anchor")?.addEventListener("click", () => {
          this.scene.alignPartToAnchor(selected.id);
          this.showToast("\u57FA\u6E96\u30D1\u30FC\u30C4\u306E\u4F4D\u7F6E\u306B\u63C3\u3048\u307E\u3057\u305F");
        });
        const scaleSlider = document.getElementById("slider-scale");
        scaleSlider?.addEventListener("input", () => {
          this.isAdjustingSlider = true;
          const val = Number(scaleSlider.value);
          const lbl = document.getElementById("label-scale-val");
          if (lbl) lbl.textContent = `${Math.round(val * 100)}%`;
          this.scene.scaleItemWithGroup(selected.id, val);
        });
        scaleSlider?.addEventListener("change", () => {
          this.isAdjustingSlider = false;
          this.render();
        });
        const groupScaleSlider = document.getElementById("slider-group-scale");
        groupScaleSlider?.addEventListener("input", () => {
          this.isAdjustingSlider = true;
          const val = Number(groupScaleSlider.value);
          const lbl = document.getElementById("label-group-scale-val");
          if (lbl) lbl.textContent = `${Math.round(val * 100)}%`;
          this.scene.scaleCharacterGroup(val);
        });
        groupScaleSlider?.addEventListener("change", () => {
          this.isAdjustingSlider = false;
          this.render();
        });
        const motionSel = document.getElementById("select-motion-type");
        motionSel?.addEventListener("change", () => {
          this.scene.updateItem(selected.id, {
            motion: { ...selected.motion, type: motionSel.value }
          });
        });
        const speedSlider = document.getElementById("slider-motion-speed");
        speedSlider?.addEventListener("input", () => {
          this.isAdjustingSlider = true;
          const val = Number(speedSlider.value);
          const lbl = document.getElementById("label-speed-val");
          if (lbl) lbl.textContent = `${val.toFixed(1)}x`;
          this.scene.updateItem(selected.id, {
            motion: { ...selected.motion, speed: val }
          });
        });
        speedSlider?.addEventListener("change", () => {
          this.isAdjustingSlider = false;
          this.render();
        });
        const rangeSlider = document.getElementById("slider-motion-range");
        rangeSlider?.addEventListener("input", () => {
          this.isAdjustingSlider = true;
          const val = Number(rangeSlider.value);
          const lbl = document.getElementById("label-range-val");
          if (lbl) lbl.textContent = `${val}`;
          this.scene.updateItem(selected.id, {
            motion: { ...selected.motion, range: val }
          });
        });
        rangeSlider?.addEventListener("change", () => {
          this.isAdjustingSlider = false;
          this.render();
        });
      }
      document.getElementById("toggle-global-pet")?.addEventListener("click", () => {
        this.scene.audio.playSfx("click");
        this.scene.updateSettings({ globalPetEnabled: !settings.globalPetEnabled });
      });
      document.getElementById("toggle-global-feed")?.addEventListener("click", () => {
        this.scene.audio.playSfx("click");
        this.scene.updateSettings({ globalFeedEnabled: !settings.globalFeedEnabled });
      });
      if (selected) {
        document.getElementById("toggle-item-pet")?.addEventListener("click", () => {
          this.scene.audio.playSfx("click");
          this.scene.updateItem(selected.id, {
            care: { ...selected.care, pettable: !selected.care.pettable }
          });
        });
        document.getElementById("toggle-item-feedable")?.addEventListener("click", () => {
          this.scene.audio.playSfx("click");
          this.scene.updateItem(selected.id, {
            care: { ...selected.care, feedable: !selected.care.feedable }
          });
        });
        document.getElementById("toggle-item-food")?.addEventListener("click", () => {
          this.scene.audio.playSfx("click");
          this.scene.updateItem(selected.id, {
            care: { ...selected.care, isFood: !selected.care.isFood }
          });
        });
      }
      const exportFilenameInput = document.getElementById("input-export-filename");
      if (exportFilenameInput) {
        exportFilenameInput.addEventListener("focus", () => {
          this.isEditingText = true;
        });
        exportFilenameInput.addEventListener("blur", () => {
          this.isEditingText = false;
        });
        exportFilenameInput.addEventListener("input", () => {
          this.pendingExportFilename = exportFilenameInput.value;
          const previewEl = document.getElementById("export-filename-preview");
          if (previewEl) {
            previewEl.textContent = formatPg2vFilename(this.pendingExportFilename);
          }
        });
        exportFilenameInput.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            exportFilenameInput.blur();
            this.exportPg2v();
          }
        });
      }
      document.getElementById("btn-export-pg2v")?.addEventListener("click", () => this.exportPg2v());
      document.getElementById("btn-import-pg2v")?.addEventListener("click", () => {
        this.pg2vImportInput.click();
      });
      const fallbackLink = document.getElementById("pg2v-fallback-download");
      if (fallbackLink) {
        const prepareFallbackHref = () => {
          if (!this.lastExport) return;
          const useDataUrl = !this.lastExport.blobUrl || this.lastExport.json.length <= 4e6;
          fallbackLink.href = useDataUrl ? this.buildPg2vDataUrl(this.lastExport.json) : this.lastExport.blobUrl;
          fallbackLink.download = this.lastExport.filename;
        };
        fallbackLink.addEventListener("pointerdown", prepareFallbackHref);
        fallbackLink.addEventListener("click", () => {
          prepareFallbackHref();
          if (this.lastExport) {
            this.scene.audio.playSfx("click");
            this.showToast(`\u300C${this.lastExport.filename}\u300D\u306E\u4FDD\u5B58\u3092\u958B\u59CB\u3057\u307E\u3057\u305F`);
          }
        });
      }
      document.getElementById("btn-share-pg2v")?.addEventListener("click", async () => {
        if (!this.lastExport || typeof navigator.share !== "function" || typeof File === "undefined") {
          return;
        }
        try {
          const file = new File([this.lastExport.json], this.lastExport.filename, {
            type: "application/octet-stream"
          });
          await navigator.share({
            files: [file],
            title: this.lastExport.filename
          });
          this.showToast(`\u300C${this.lastExport.filename}\u300D\u3092\u5171\u6709\u3057\u307E\u3057\u305F\uFF01`);
        } catch (err) {
          if (err?.name !== "AbortError") {
            this.showToast("\u5171\u6709\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u300C\u624B\u52D5\u3067\u4FDD\u5B58\u300D\u3092\u304A\u8A66\u3057\u304F\u3060\u3055\u3044");
          }
        }
      });
      document.getElementById("btn-open-pg2v")?.addEventListener("click", () => {
        if (!this.lastExport) return;
        this.scene.audio.playSfx("click");
        const targetUrl = this.lastExport.blobUrl ?? this.buildPg2vDataUrl(this.lastExport.json, "text/plain");
        const opened = window.open(targetUrl, "_blank", "noopener");
        if (!opened) {
          this.showToast("\u30DD\u30C3\u30D7\u30A2\u30C3\u30D7\u304C\u30D6\u30ED\u30C3\u30AF\u3055\u308C\u307E\u3057\u305F\u3002\u300C\u624B\u52D5\u3067\u4FDD\u5B58\u300D\u304B\u300C\u30B3\u30D4\u30FC\u300D\u3092\u304A\u8A66\u3057\u304F\u3060\u3055\u3044");
        }
      });
      document.getElementById("btn-copy-pg2v")?.addEventListener("click", async () => {
        if (!this.lastExport) return;
        const ok = await this.copyTextToClipboard(this.lastExport.json);
        this.scene.audio.playSfx("click");
        this.showToast(
          ok ? `\u300C${this.lastExport.filename}\u300D\u306E\u30C7\u30FC\u30BF\u3092\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F\uFF01` : "\u30B3\u30D4\u30FC\u306B\u5931\u6557\u3057\u307E\u3057\u305F"
        );
      });
      document.getElementById("btn-reset-room")?.addEventListener("click", () => {
        this.pg2vFeedback = null;
        this.revokeLastExportUrl();
        this.lastExport = null;
        void this.scene.resetToDefault();
        this.showToast("\u304A\u90E8\u5C4B\u3092\u521D\u671F\u5316\u3057\u307E\u3057\u305F");
      });
      this.root.querySelectorAll("[data-photo-expr]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.photoExpr;
          this.scene.setPhotoExpression(val === "auto" ? null : val);
        });
      });
      this.root.querySelectorAll("[data-photo-eyes]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const preset = EYES_PRESETS.find((p) => p.key === btn.dataset.photoEyes);
          if (preset) this.scene.swapCharacterSlot("eyes", preset);
        });
      });
      document.getElementById("btn-photo-flip")?.addEventListener("click", () => {
        const anchor = this.scene.getCharacterAnchorItem();
        if (anchor) {
          this.scene.audio.playSfx("click");
          this.scene.flipCharacterGroup(anchor.id);
        }
      });
      this.root.querySelectorAll("[data-photo-frame]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.scene.setPhotoFrame(btn.dataset.photoFrame);
        });
      });
      this.root.querySelectorAll("[data-add-sticker]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.scene.addSticker(btn.dataset.addSticker);
        });
      });
      document.getElementById("btn-clear-stickers")?.addEventListener("click", () => {
        this.scene.clearStickers();
      });
      document.getElementById("btn-take-photo")?.addEventListener("click", () => {
        void this.openPhotoSnapshot();
      });
    }
  };

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game) {
    const nodes = game.renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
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
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const roomScene = new RoomScene();
    let appUI = null;
    let currentScreen = "title";
    const container = document.getElementById("phaser-container");
    const width = container.clientWidth || window.innerWidth || 1280;
    const height = container.clientHeight || window.innerHeight || 720;
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.CANVAS,
      parent: "phaser-container",
      width,
      height,
      backgroundColor: "#f5e6dc",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.CENTER_BOTH
      },
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true,
        preserveDrawingBuffer: true
      },
      callbacks: {
        postBoot: (bootedGame) => {
          enableTileSpriteHardwareRepeat(bootedGame);
        }
      },
      scene: [roomScene]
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
          hasPng: Boolean(it.customDataUrl || it.expressions)
        })),
        muted: settings.muted,
        wallpaperKey: settings.wallpaperKey,
        floorKey: settings.floorKey
      };
    };
    const syncWindowGameState = () => {
      window.game = {
        get state() {
          return buildGameState();
        },
        sim: (seconds) => {
          roomScene.simAdvance(seconds);
        },
        pause: () => {
          game.scene.pause("RoomScene");
        },
        resume: () => {
          game.scene.resume("RoomScene");
        }
      };
    };
    syncWindowGameState();
    roomScene.onReady(async () => {
      appUI = new AppUI(roomScene);
      const saved = await loadSavedState(null);
      if (saved && Array.isArray(saved.items) && saved.items.length > 0) {
        await roomScene.loadRoomData(saved, true);
      }
      roomScene.onStateChange(() => {
        syncWindowGameState();
        const snapshot = roomScene.getRoomData();
        if (JSON.stringify(snapshot).length < 58e3) {
          void saveState(snapshot);
        }
      });
      registerAutoSave(() => {
        const snapshot = roomScene.getRoomData();
        return JSON.stringify(snapshot).length < 58e3 ? snapshot : void 0;
      });
      syncWindowGameState();
    });
    const titleOverlay = document.getElementById("title-overlay");
    const uiOverlay = document.getElementById("ui-overlay");
    uiOverlay.style.display = "none";
    const startBtn = document.getElementById("start-game-btn");
    startBtn.addEventListener("click", () => {
      currentScreen = "playing";
      startBtn.setAttribute("data-gate", "started");
      titleOverlay.classList.add("hidden");
      uiOverlay.style.display = "";
      roomScene.setShowSelectionBox(true);
      roomScene.audio?.unlockAndStartBgm();
      roomScene.audio?.playSfx("swap");
      syncWindowGameState();
      appUI?.render();
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTBVVmU2Ni9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9wbGF0Zm9ybS50cyIsICIuLi9zcmMvc2NlbmVzL1Jvb21TY2VuZS50cyIsICIuLi9zcmMvY2F0YWxvZy50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3BnMnYudHMiLCAiLi4vc3JjL3VpL0FwcFVJLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGNyZWF0ZURlZmF1bHRSb29tRGF0YSB9IGZyb20gJy4vY2F0YWxvZyc7XG5pbXBvcnQgeyBsb2FkU2F2ZWRTdGF0ZSwgcmVnaXN0ZXJBdXRvU2F2ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBSb29tU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Sb29tU2NlbmUnO1xuaW1wb3J0IHR5cGUgeyBQZzJ2U2F2ZURhdGEgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEFwcFVJIH0gZnJvbSAnLi91aS9BcHBVSSc7XG5cbmZ1bmN0aW9uIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lOiBQaGFzZXIuR2FtZSk6IHZvaWQge1xuICBjb25zdCBub2RlcyA9IChnYW1lLnJlbmRlcmVyIGFzIHVua25vd24gYXMgeyByZW5kZXJOb2Rlcz86IHsgZ2V0Tm9kZT86IChrOiBzdHJpbmcpID0+IGFueSB9IH0pPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpO1xuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCkgcmV0dXJuO1xuICB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkID0gdHJ1ZTtcbiAgY29uc3Qgb3JpZ1J1biA9IHRleHR1cmVyLnJ1bjtcbiAgdGV4dHVyZXIucnVuID0gZnVuY3Rpb24gKGN0eDogdW5rbm93biwgZ286IHsgaXNDcm9wcGVkPzogYm9vbGVhbiB9LCBlbDogdW5rbm93bikge1xuICAgIG9yaWdSdW4uY2FsbCh0aGlzLCBjdHgsIGdvLCBlbCk7XG4gICAgY29uc3QgZiA9IHRoaXMuZnJhbWU7XG4gICAgY29uc3QgZ2xUZXggPSBmPy5zb3VyY2U/LmdsVGV4dHVyZTtcbiAgICBjb25zdCBod1JlcGVhdCA9XG4gICAgICAhZ28uaXNDcm9wcGVkICYmXG4gICAgICBnbFRleD8ud3JhcFMgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGdsVGV4Py53cmFwVCA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZi51MCA9PT0gMCAmJlxuICAgICAgZi52MCA9PT0gMSAmJlxuICAgICAgZi51MSA9PT0gMSAmJlxuICAgICAgZi52MSA9PT0gMDtcbiAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIGlmIChod1JlcGVhdCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIFByb2NlZWQgZXZlbiBpZiBmb250IHJlYWRpbmVzcyByZWplY3RzXG4gIH1cblxuICBjb25zdCByb29tU2NlbmUgPSBuZXcgUm9vbVNjZW5lKCk7XG4gIGxldCBhcHBVSTogQXBwVUkgfCBudWxsID0gbnVsbDtcbiAgbGV0IGN1cnJlbnRTY3JlZW46ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInID0gJ3RpdGxlJztcblxuICBjb25zdCBjb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGhhc2VyLWNvbnRhaW5lcicpITtcbiAgY29uc3Qgd2lkdGggPSBjb250YWluZXIuY2xpZW50V2lkdGggfHwgd2luZG93LmlubmVyV2lkdGggfHwgMTI4MDtcbiAgY29uc3QgaGVpZ2h0ID0gY29udGFpbmVyLmNsaWVudEhlaWdodCB8fCB3aW5kb3cuaW5uZXJIZWlnaHQgfHwgNzIwO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5DQU5WQVMsXG4gICAgcGFyZW50OiAncGhhc2VyLWNvbnRhaW5lcicsXG4gICAgd2lkdGgsXG4gICAgaGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyNmNWU2ZGMnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLkNFTlRFUl9CT1RILFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBwcmVzZXJ2ZURyYXdpbmdCdWZmZXI6IHRydWUsXG4gICAgfSxcbiAgICBjYWxsYmFja3M6IHtcbiAgICAgIHBvc3RCb290OiAoYm9vdGVkR2FtZSkgPT4ge1xuICAgICAgICBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoYm9vdGVkR2FtZSk7XG4gICAgICB9LFxuICAgIH0sXG4gICAgc2NlbmU6IFtyb29tU2NlbmVdLFxuICB9KTtcblxuICBjb25zdCBidWlsZEdhbWVTdGF0ZSA9ICgpID0+IHtcbiAgICBjb25zdCBzZXR0aW5ncyA9IHJvb21TY2VuZS5nZXRTZXR0aW5ncygpO1xuICAgIGNvbnN0IGl0ZW1zID0gcm9vbVNjZW5lLmdldEl0ZW1zKCk7XG4gICAgY29uc3Qgc2VsID0gcm9vbVNjZW5lLmdldFNlbGVjdGVkSXRlbSgpO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IGN1cnJlbnRTY3JlZW4sXG4gICAgICBtb2RlOiByb29tU2NlbmUuZ2V0TW9kZSgpLFxuICAgICAgc2NvcmU6IHNldHRpbmdzLmFmZmVjdGlvbixcbiAgICAgIGFmZmVjdGlvbjogc2V0dGluZ3MuYWZmZWN0aW9uLFxuICAgICAgaXRlbUNvdW50OiBpdGVtcy5sZW5ndGgsXG4gICAgICBzZWxlY3RlZElkOiBzZWw/LmlkID8/IG51bGwsXG4gICAgICBzZWxlY3RlZFBvczogc2VsID8geyB4OiBOdW1iZXIoc2VsLngudG9GaXhlZCg0KSksIHk6IE51bWJlcihzZWwueS50b0ZpeGVkKDQpKSB9IDogbnVsbCxcbiAgICAgIHNlbGVjdGVkTW90aW9uOiBzZWw/Lm1vdGlvbi50eXBlID8/IG51bGwsXG4gICAgICBjdXJyZW50RXhwcmVzc2lvbjogcm9vbVNjZW5lLmdldEN1cnJlbnRFeHByZXNzaW9uKCksXG4gICAgICBhY3RpdmVFeWVUZXh0dXJlOiByb29tU2NlbmUuZ2V0QWN0aXZlRXllVGV4dHVyZSgpLFxuICAgICAgYWN0aXZlRmFjZVRleHR1cmU6IHJvb21TY2VuZS5nZXRBY3RpdmVGYWNlVGV4dHVyZSgpLFxuICAgICAgaXNXYWxraW5nOiByb29tU2NlbmUuaXNDaGFyYWN0ZXJXYWxraW5nKCksXG4gICAgICB3YWxrRmxpcDogcm9vbVNjZW5lLmdldENoYXJhY3RlcldhbGtGbGlwKCksXG4gICAgICBwYXJ0TGF5ZXJDb3VudDogcm9vbVNjZW5lLmdldENoYXJhY3RlckxheWVycygpLmxlbmd0aCxcbiAgICAgIHBhcnRMYXllcnM6IHJvb21TY2VuZS5nZXRDaGFyYWN0ZXJMYXllcnMoKS5tYXAoKGl0KSA9PiAoe1xuICAgICAgICBpZDogaXQuaWQsXG4gICAgICAgIGxhYmVsOiBpdC5sYWJlbCxcbiAgICAgICAgc2xvdDogaXQuc2xvdCxcbiAgICAgICAgZGVwdGg6IGl0LmRlcHRoLFxuICAgICAgICB2aXNpYmxlOiBpdC52aXNpYmxlICE9PSBmYWxzZSxcbiAgICAgICAgaGFzUG5nOiBCb29sZWFuKGl0LmN1c3RvbURhdGFVcmwgfHwgaXQuZXhwcmVzc2lvbnMpLFxuICAgICAgfSkpLFxuICAgICAgbXV0ZWQ6IHNldHRpbmdzLm11dGVkLFxuICAgICAgd2FsbHBhcGVyS2V5OiBzZXR0aW5ncy53YWxscGFwZXJLZXksXG4gICAgICBmbG9vcktleTogc2V0dGluZ3MuZmxvb3JLZXksXG4gICAgfTtcbiAgfTtcblxuICBjb25zdCBzeW5jV2luZG93R2FtZVN0YXRlID0gKCkgPT4ge1xuICAgIHdpbmRvdy5nYW1lID0ge1xuICAgICAgZ2V0IHN0YXRlKCkge1xuICAgICAgICByZXR1cm4gYnVpbGRHYW1lU3RhdGUoKTtcbiAgICAgIH0sXG4gICAgICBzaW06IChzZWNvbmRzOiBudW1iZXIpID0+IHtcbiAgICAgICAgcm9vbVNjZW5lLnNpbUFkdmFuY2Uoc2Vjb25kcyk7XG4gICAgICB9LFxuICAgICAgcGF1c2U6ICgpID0+IHtcbiAgICAgICAgZ2FtZS5zY2VuZS5wYXVzZSgnUm9vbVNjZW5lJyk7XG4gICAgICB9LFxuICAgICAgcmVzdW1lOiAoKSA9PiB7XG4gICAgICAgIGdhbWUuc2NlbmUucmVzdW1lKCdSb29tU2NlbmUnKTtcbiAgICAgIH0sXG4gICAgfTtcbiAgfTtcblxuICBzeW5jV2luZG93R2FtZVN0YXRlKCk7XG5cbiAgcm9vbVNjZW5lLm9uUmVhZHkoYXN5bmMgKCkgPT4ge1xuICAgIGFwcFVJID0gbmV3IEFwcFVJKHJvb21TY2VuZSk7XG5cbiAgICAvLyBIeWRyYXRlIHNhdmVkIHN0YXRlIHNhZmVseSAoa2VlcCB3aXRoaW4gNjRLQiBxdW90YSBmb3IgYXV0by1zYXZlKVxuICAgIGNvbnN0IHNhdmVkID0gYXdhaXQgbG9hZFNhdmVkU3RhdGU8UGcydlNhdmVEYXRhIHwgbnVsbD4obnVsbCk7XG4gICAgaWYgKHNhdmVkICYmIEFycmF5LmlzQXJyYXkoc2F2ZWQuaXRlbXMpICYmIHNhdmVkLml0ZW1zLmxlbmd0aCA+IDApIHtcbiAgICAgIGF3YWl0IHJvb21TY2VuZS5sb2FkUm9vbURhdGEoc2F2ZWQsIHRydWUpO1xuICAgIH1cblxuICAgIHJvb21TY2VuZS5vblN0YXRlQ2hhbmdlKCgpID0+IHtcbiAgICAgIHN5bmNXaW5kb3dHYW1lU3RhdGUoKTtcbiAgICAgIGNvbnN0IHNuYXBzaG90ID0gcm9vbVNjZW5lLmdldFJvb21EYXRhKCk7XG4gICAgICBpZiAoSlNPTi5zdHJpbmdpZnkoc25hcHNob3QpLmxlbmd0aCA8IDU4MDAwKSB7XG4gICAgICAgIHZvaWQgc2F2ZVN0YXRlKHNuYXBzaG90KTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHJlZ2lzdGVyQXV0b1NhdmUoKCkgPT4ge1xuICAgICAgY29uc3Qgc25hcHNob3QgPSByb29tU2NlbmUuZ2V0Um9vbURhdGEoKTtcbiAgICAgIHJldHVybiBKU09OLnN0cmluZ2lmeShzbmFwc2hvdCkubGVuZ3RoIDwgNTgwMDAgPyBzbmFwc2hvdCA6IHVuZGVmaW5lZDtcbiAgICB9KTtcblxuICAgIHN5bmNXaW5kb3dHYW1lU3RhdGUoKTtcbiAgfSk7XG5cbiAgLy8gVGl0bGUgU2NyZWVuIFN0YXJ0IENUQVxuICBjb25zdCB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgY29uc3QgdWlPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLW92ZXJsYXknKSE7XG4gIHVpT3ZlcmxheS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICBjb25zdCBzdGFydEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGFydC1nYW1lLWJ0bicpITtcbiAgc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgY3VycmVudFNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICBzdGFydEJ0bi5zZXRBdHRyaWJ1dGUoJ2RhdGEtZ2F0ZScsICdzdGFydGVkJyk7XG4gICAgdGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHVpT3ZlcmxheS5zdHlsZS5kaXNwbGF5ID0gJyc7XG4gICAgcm9vbVNjZW5lLnNldFNob3dTZWxlY3Rpb25Cb3godHJ1ZSk7XG4gICAgcm9vbVNjZW5lLmF1ZGlvPy51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHJvb21TY2VuZS5hdWRpbz8ucGxheVNmeCgnc3dhcCcpO1xuICAgIHN5bmNXaW5kb3dHYW1lU3RhdGUoKTtcbiAgICBhcHBVST8ucmVuZGVyKCk7XG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiY29uc3QgbWVtb3J5RmFsbGJhY2sgPSBuZXcgTWFwPHN0cmluZywgc3RyaW5nPigpO1xuXG5leHBvcnQgY29uc3QgU1RPUkFHRV9LRVkgPSAnaGFrb25pd2FfZnJpZW5kc192MSc7XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU2F2ZWRTdGF0ZTxUPihkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZSkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBQcm9taXNlLnJhY2UoW1xuICAgICAgICBzdG9yYWdlLmdldDxUPihTVE9SQUdFX0tFWSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICAgbmV3IFByb21pc2U8bnVsbD4oKHJlc29sdmUpID0+IHNldFRpbWVvdXQoKCkgPT4gcmVzb2x2ZShudWxsKSwgNjAwKSksXG4gICAgICBdKTtcbiAgICAgIGlmIChyZXMgJiYgdHlwZW9mIHJlcyA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgcmV0dXJuIHJlcztcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBtZW1vcnkvbG9jYWwgZmFsbGJhY2tcbiAgICB9XG4gIH1cblxuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IHdpbmRvdy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShTVE9SQUdFX0tFWSk7XG4gICAgaWYgKHJhdykge1xuICAgICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIFNlY3VyaXR5RXJyb3IgaW5zaWRlIHNhbmRib3hlZCBpZnJhbWVzXG4gIH1cblxuICBjb25zdCBtZW0gPSBtZW1vcnlGYWxsYmFjay5nZXQoU1RPUkFHRV9LRVkpO1xuICBpZiAobWVtKSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBKU09OLnBhcnNlKG1lbSkgYXMgVDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgfVxuICB9XG4gIHJldHVybiBkZWZhdWx0VmFsdWU7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4odmFsdWU6IFQpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBzdG9yYWdlLnNldChTVE9SQUdFX0tFWSwgdmFsdWUpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoXG4gICAgfVxuICB9XG5cbiAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgbWVtb3J5RmFsbGJhY2suc2V0KFNUT1JBR0VfS0VZLCBzZXJpYWxpemVkKTtcbiAgdHJ5IHtcbiAgICB3aW5kb3cubG9jYWxTdG9yYWdlLnNldEl0ZW0oU1RPUkFHRV9LRVksIHNlcmlhbGl6ZWQpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgU2VjdXJpdHlFcnJvclxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKGdldFNuYXBzaG90OiAoKSA9PiB1bmtub3duKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKFxuICAgICAgKCkgPT4gKHsgW1NUT1JBR0VfS0VZXTogZ2V0U25hcHNob3QoKSB9KSxcbiAgICAgIHsgaW50ZXJ2YWxNczogMTAwMDAgfVxuICAgICk7XG4gIH1cbiAgcmV0dXJuICgpID0+IHt9O1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7XG4gIEFMTF9TUFJJVEVfUFJFU0VUUyxcbiAgRkxPT1JfUFJFU0VUUyxcbiAgV0FMTFBBUEVSX1BSRVNFVFMsXG4gIGNyZWF0ZURlZmF1bHRSb29tRGF0YSxcbiAgdHlwZSBQcmVzZXRBc3NldCxcbn0gZnJvbSAnLi4vY2F0YWxvZyc7XG5pbXBvcnQgeyBBdWRpb01hbmFnZXIgfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7XG4gIEFjdGl2ZUV4cHJlc3Npb25TdGF0ZSxcbiAgRXhwcmVzc2lvblNsb3REYXRhLFxuICBFeHByZXNzaW9uVHlwZSxcbiAgUGFydFNsb3QsXG4gIFBnMnZTYXZlRGF0YSxcbiAgUGhvdG9GcmFtZVR5cGUsXG4gIFJvb21JdGVtRGF0YSxcbiAgUm9vbVNldHRpbmdzLFxuICBTdGlja2VyRGF0YSxcbiAgVG9vbE1vZGUsXG59IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFNwcml0ZUVudHJ5IHtcbiAgZGF0YTogUm9vbUl0ZW1EYXRhO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcGhhc2U6IG51bWJlcjtcbiAgcmVhY3RTY2FsZUJvb3N0OiBudW1iZXI7XG4gIHJlYWN0VGltZXI6IG51bWJlcjtcbiAgc3BpbkFuZ2xlOiBudW1iZXI7XG4gIHdhbmRlclRhcmdldFg6IG51bWJlcjtcbiAgd2FuZGVyVGFyZ2V0WTogbnVtYmVyO1xuICB3YW5kZXJQYXVzZVRpbWVyOiBudW1iZXI7XG4gIGlzV2FuZGVyaW5nTW92ZTogYm9vbGVhbjtcbiAgd2Fsa0ZsaXA6IGJvb2xlYW47XG59XG5cbmludGVyZmFjZSBTdGlja2VyRW50cnkge1xuICBkYXRhOiBTdGlja2VyRGF0YTtcbiAgdGV4dE9iajogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmV4cG9ydCBjbGFzcyBSb29tU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwdWJsaWMgYXVkaW8hOiBBdWRpb01hbmFnZXI7XG5cbiAgcHJpdmF0ZSBzZXR0aW5nczogUm9vbVNldHRpbmdzID0gY3JlYXRlRGVmYXVsdFJvb21EYXRhKCkuc2V0dGluZ3M7XG4gIHByaXZhdGUgaXRlbXM6IFJvb21JdGVtRGF0YVtdID0gW107XG4gIHByaXZhdGUgc3RpY2tlcnM6IFN0aWNrZXJEYXRhW10gPSBbXTtcbiAgcHJpdmF0ZSBzcHJpdGVNYXAgPSBuZXcgTWFwPHN0cmluZywgU3ByaXRlRW50cnk+KCk7XG4gIHByaXZhdGUgc3RpY2tlck1hcCA9IG5ldyBNYXA8c3RyaW5nLCBTdGlja2VyRW50cnk+KCk7XG5cbiAgcHJpdmF0ZSBtb2RlOiBUb29sTW9kZSA9ICdtb3ZlJztcbiAgcHJpdmF0ZSBzZWxlY3RlZElkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwaG90b0ZyYW1lOiBQaG90b0ZyYW1lVHlwZSA9ICdwb2xhcm9pZCc7XG4gIHByaXZhdGUgZWxhcHNlZFRpbWUgPSAwO1xuXG4gIC8vIEVtb3Rpb24gZXhwcmVzc2lvbiBzdGF0ZVxuICBwcml2YXRlIGFjdGl2ZUV4cHJlc3Npb246IEFjdGl2ZUV4cHJlc3Npb25TdGF0ZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFjdGl2ZUV4cHJlc3Npb25UaW1lciA9IDA7XG4gIHByaXZhdGUgcGhvdG9FeHByZXNzaW9uT3ZlcnJpZGU6IEV4cHJlc3Npb25UeXBlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGFzdERpc3BsYXllZEV4cHJlc3Npb246IEV4cHJlc3Npb25UeXBlIHwgJ25vbmUnID0gJ25vbmUnO1xuXG4gIC8vIFJvb20gYmFja2Ryb3AgbGF5ZXJzXG4gIHByaXZhdGUgd2FsbFRpbGU/OiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSB3YWxsSW1hZ2U/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgZmxvb3JUaWxlPzogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgZmxvb3JJbWFnZT86IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSByb29tVHJpbUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNlbGVjdGlvbkdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHBob3RvRnJhbWVHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzcGVlY2hCdWJibGVDb250YWluZXI/OiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHNwZWVjaEJ1YmJsZVRpbWVyID0gMDtcblxuICAvLyBEcmFnZ2luZyAmIHJ1Yi90YXAgc3RhdGVcbiAgcHJpdmF0ZSBkcmFnZ2luZ0l0ZW1JZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZHJhZ2dpbmdTdGlja2VySWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRyYWdTdGFydFBvaW50ZXIgPSBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMigpO1xuICBwcml2YXRlIGRyYWdJbml0aWFsUG9zaXRpb25zID0gbmV3IE1hcDxzdHJpbmcsIHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfT4oKTtcbiAgcHJpdmF0ZSBkcmFnTW92ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0UGV0U2Z4QXQgPSAwO1xuICBwcml2YXRlIGxhc3RQZXRQYXJ0aWNsZUF0ID0gMDtcbiAgcHJpdmF0ZSBpc1BvaW50ZXJEb3duID0gZmFsc2U7XG4gIHByaXZhdGUgbGFzdFJ1YlBvaW50ZXJQb3MgPSBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMigtOTk5LCAtOTk5KTtcbiAgcHJpdmF0ZSBob3ZlclJ1Ykl0ZW1JZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgaG92ZXJSdWJMYXN0UG9zID0gbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoKTtcbiAgcHJpdmF0ZSBob3ZlclJ1Ykxhc3REeCA9IDA7XG4gIHByaXZhdGUgaG92ZXJSdWJMYXN0RHkgPSAwO1xuICBwcml2YXRlIGhvdmVyUnViQWNjdW1EaXN0ID0gMDtcbiAgcHJpdmF0ZSBob3ZlclJ1YlJldmVyc2FscyA9IDA7XG4gIHByaXZhdGUgaG92ZXJSdWJMYXN0TW92ZUF0ID0gMDtcbiAgcHJpdmF0ZSBob3ZlclJ1YkFjdGl2ZVVudGlsID0gMDtcblxuICBwcml2YXRlIHN0YXRlTGlzdGVuZXJzOiBBcnJheTwoKSA9PiB2b2lkPiA9IFtdO1xuICBwcml2YXRlIGV4cHJlc3Npb25MaXN0ZW5lcnM6IEFycmF5PCgpID0+IHZvaWQ+ID0gW107XG4gIHByaXZhdGUgcmVhZHlMaXN0ZW5lcnM6IEFycmF5PCgpID0+IHZvaWQ+ID0gW107XG4gIHByaXZhdGUgaXNTY2VuZVJlYWR5ID0gZmFsc2U7XG4gIHByaXZhdGUgdHJpbUNhY2hlID0gbmV3IE1hcDxzdHJpbmcsIHsgeDA6IG51bWJlcjsgeTA6IG51bWJlcjsgeDE6IG51bWJlcjsgeTE6IG51bWJlciB9PigpO1xuICBwcml2YXRlIGxvYWRlZEN1c3RvbURhdGFVcmxzID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1Jvb21TY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGJnIG9mIFdBTExQQVBFUl9QUkVTRVRTKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoYmcua2V5LCBiZy5wYXRoKTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBmbCBvZiBGTE9PUl9QUkVTRVRTKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoZmwua2V5LCBmbC5wYXRoKTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBzcCBvZiBBTExfU1BSSVRFX1BSRVNFVFMpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZShzcC5rZXksIHNwLnBhdGgpO1xuICAgIH1cblxuICAgIHRoaXMubG9hZC5hdWRpbygnYmdtX2NvenknLCAnYXNzZXRzL2F1ZGlvL2JnbV9jb3p5Lm1wMycpO1xuICAgIHRoaXMubG9hZC5hdWRpbygnc2Z4X2NsaWNrJywgJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzZnhfcGxhY2UnLCAnYXNzZXRzL2F1ZGlvL3NmeF9wbGFjZS53YXYnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ3NmeF9wZXQnLCAnYXNzZXRzL2F1ZGlvL3NmeF9wZXQud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzZnhfZmVlZCcsICdhc3NldHMvYXVkaW8vc2Z4X2ZlZWQud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzZnhfc2h1dHRlcicsICdhc3NldHMvYXVkaW8vc2Z4X3NodXR0ZXIud2F2Jyk7XG4gICAgdGhpcy5sb2FkLmF1ZGlvKCdzZnhfc3dhcCcsICdhc3NldHMvYXVkaW8vc2Z4X3N3YXAud2F2Jyk7XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8gPSBuZXcgQXVkaW9NYW5hZ2VyKHRoaXMpO1xuICAgIHRoaXMuc3ByaXRlTWFwLmNsZWFyKCk7XG4gICAgdGhpcy5zdGlja2VyTWFwLmNsZWFyKCk7XG4gICAgdGhpcy5kcmFnZ2luZ0l0ZW1JZCA9IG51bGw7XG4gICAgdGhpcy5kcmFnZ2luZ1N0aWNrZXJJZCA9IG51bGw7XG4gICAgdGhpcy5zZWxlY3RlZElkID0gbnVsbDtcbiAgICB0aGlzLmVsYXBzZWRUaW1lID0gMDtcbiAgICB0aGlzLmFjdGl2ZUV4cHJlc3Npb24gPSBudWxsO1xuICAgIHRoaXMuYWN0aXZlRXhwcmVzc2lvblRpbWVyID0gMDtcbiAgICB0aGlzLnBob3RvRXhwcmVzc2lvbk92ZXJyaWRlID0gbnVsbDtcbiAgICB0aGlzLmxhc3REaXNwbGF5ZWRFeHByZXNzaW9uID0gJ25vbmUnO1xuXG4gICAgdGhpcy5yb29tVHJpbUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLnNlbGVjdGlvbkdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg4MDAwKTtcbiAgICB0aGlzLnBob3RvRnJhbWVHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoOTAwMCk7XG5cbiAgICAvLyBMb2FkIHN0YXJ0ZXIgcm9vbSBpbW1lZGlhdGVseSAoc3luY2hyb25vdXNseSBmb3IgYnVpbHQtaW4gdGV4dHVyZXMhKVxuICAgIGNvbnN0IHN0YXJ0ZXIgPSBjcmVhdGVEZWZhdWx0Um9vbURhdGEoKTtcbiAgICB2b2lkIHRoaXMubG9hZFJvb21EYXRhKHN0YXJ0ZXIsIHRydWUpO1xuXG4gICAgdGhpcy5iaW5kUG9pbnRlckV2ZW50cygpO1xuXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKCkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRSb29tQmFja2Ryb3AoKTtcbiAgICAgIHRoaXMucmVmcmVzaEFsbFRyYW5zZm9ybXMoKTtcbiAgICAgIHRoaXMucmVkcmF3UGhvdG9GcmFtZSgpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICB9XG4gICAgICB0aGlzLnN0YXRlTGlzdGVuZXJzID0gW107XG4gICAgICB0aGlzLmV4cHJlc3Npb25MaXN0ZW5lcnMgPSBbXTtcbiAgICAgIHRoaXMucmVhZHlMaXN0ZW5lcnMgPSBbXTtcbiAgICB9KTtcblxuICAgIHRoaXMuaXNTY2VuZVJlYWR5ID0gdHJ1ZTtcbiAgICBmb3IgKGNvbnN0IGNiIG9mIHRoaXMucmVhZHlMaXN0ZW5lcnMpIGNiKCk7XG4gICAgdGhpcy5yZWFkeUxpc3RlbmVycyA9IFtdO1xuICB9XG5cbiAgcHVibGljIG9uUmVhZHkoY2I6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5pc1NjZW5lUmVhZHkpIHtcbiAgICAgIGNiKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucmVhZHlMaXN0ZW5lcnMucHVzaChjYik7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIG9uU3RhdGVDaGFuZ2UoY2I6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlTGlzdGVuZXJzLnB1c2goY2IpO1xuICB9XG5cbiAgcHVibGljIG9uRXhwcmVzc2lvbkNoYW5nZShjYjogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIHRoaXMuZXhwcmVzc2lvbkxpc3RlbmVycy5wdXNoKGNiKTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdFN0YXRlQ2hhbmdlKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgY2Igb2YgdGhpcy5zdGF0ZUxpc3RlbmVycykge1xuICAgICAgY2IoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGVtaXRFeHByZXNzaW9uQ2hhbmdlKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgY2Igb2YgdGhpcy5leHByZXNzaW9uTGlzdGVuZXJzKSB7XG4gICAgICBjYigpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0Um9vbU1ldHJpY3MoKTogeyB3OiBudW1iZXI7IGg6IG51bWJlcjsgd2FsbEg6IG51bWJlcjsgcm9vbVNjYWxlOiBudW1iZXI7IHN0YWdlVzogbnVtYmVyOyBzdGFnZUg6IG51bWJlciB9IHtcbiAgICBjb25zdCB3ID0gTWF0aC5tYXgoMzIwLCB0aGlzLnNjYWxlLndpZHRoIHx8IDEyODApO1xuICAgIGNvbnN0IGggPSBNYXRoLm1heCgzMjAsIHRoaXMuc2NhbGUuaGVpZ2h0IHx8IDcyMCk7XG4gICAgY29uc3Qgd2FsbEggPSBNYXRoLnJvdW5kKGggKiAwLjQ0KTtcbiAgICBjb25zdCByb29tU2NhbGUgPSBNYXRoLm1heCgwLjM0LCBNYXRoLm1pbigxLjIyLCBNYXRoLm1pbih3IC8gMTI4MCwgaCAvIDcyMCkpKTtcbiAgICBjb25zdCBzdGFnZVcgPSByb29tU2NhbGUgKiAxMjgwO1xuICAgIGNvbnN0IHN0YWdlSCA9IHJvb21TY2FsZSAqIDcyMDtcbiAgICByZXR1cm4geyB3LCBoLCB3YWxsSCwgcm9vbVNjYWxlLCBzdGFnZVcsIHN0YWdlSCB9O1xuICB9XG5cbiAgcHJpdmF0ZSBub3JtVG9TY3JlZW4obng6IG51bWJlciwgbnk6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgY29uc3QgeyB3LCBoLCBzdGFnZVcsIHN0YWdlSCB9ID0gdGhpcy5nZXRSb29tTWV0cmljcygpO1xuICAgIHJldHVybiB7XG4gICAgICB4OiB3ICogMC41ICsgKG54IC0gMC41KSAqIHN0YWdlVyxcbiAgICAgIHk6IGggKiAwLjUgKyAobnkgLSAwLjUpICogc3RhZ2VILFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHNjcmVlblRvTm9ybShzeDogbnVtYmVyLCBzeTogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICBjb25zdCB7IHcsIGgsIHN0YWdlVywgc3RhZ2VIIH0gPSB0aGlzLmdldFJvb21NZXRyaWNzKCk7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IDAuNSArIChzeCAtIHcgKiAwLjUpIC8gc3RhZ2VXLFxuICAgICAgeTogMC41ICsgKHN5IC0gaCAqIDAuNSkgLyBzdGFnZUgsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgZW5zdXJlVGV4dHVyZUxvYWRlZChrZXk6IHN0cmluZywgZGF0YVVybD86IHN0cmluZyk6IFByb21pc2U8c3RyaW5nPiB7XG4gICAgaWYgKCFkYXRhVXJsKSB7XG4gICAgICByZXR1cm4ga2V5ICYmIHRoaXMudGV4dHVyZXMuZXhpc3RzKGtleSkgPyBrZXkgOiAnY2hhcl9ib2R5X2NoaWJpJztcbiAgICB9XG5cbiAgICBsZXQgdGFyZ2V0S2V5ID0ga2V5ICYmIGtleS50cmltKCkgPyBrZXkudHJpbSgpIDogYGN1c3RvbV8ke0RhdGUubm93KCl9XyR7TWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogMTAwMDApfWA7XG4gICAgaWYgKHRoaXMudGV4dHVyZXMuZXhpc3RzKHRhcmdldEtleSkpIHtcbiAgICAgIGlmICh0aGlzLmxvYWRlZEN1c3RvbURhdGFVcmxzLmdldCh0YXJnZXRLZXkpID09PSBkYXRhVXJsKSB7XG4gICAgICAgIHJldHVybiB0YXJnZXRLZXk7XG4gICAgICB9XG4gICAgICB0YXJnZXRLZXkgPSBgJHt0YXJnZXRLZXl9XyR7RGF0ZS5ub3coKX1fJHtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAxMDAwMCl9YDtcbiAgICB9XG5cbiAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHtcbiAgICAgIGNvbnN0IGltZyA9IG5ldyBJbWFnZSgpO1xuICAgICAgaW1nLm9ubG9hZCA9IGFzeW5jICgpID0+IHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBpZiAodHlwZW9mIGltZy5kZWNvZGUgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgIGF3YWl0IGltZy5kZWNvZGUoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIFByb2NlZWQgZXZlbiBpZiBkZWNvZGUoKSByZWplY3RzXG4gICAgICAgIH1cbiAgICAgICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cyh0YXJnZXRLZXkpKSB7XG4gICAgICAgICAgY29uc3QgdyA9IGltZy5uYXR1cmFsV2lkdGggfHwgaW1nLndpZHRoIHx8IDI1NjtcbiAgICAgICAgICBjb25zdCBoID0gaW1nLm5hdHVyYWxIZWlnaHQgfHwgaW1nLmhlaWdodCB8fCAyNTY7XG4gICAgICAgICAgY29uc3QgY2FudmFzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG4gICAgICAgICAgY2FudmFzLndpZHRoID0gdztcbiAgICAgICAgICBjYW52YXMuaGVpZ2h0ID0gaDtcbiAgICAgICAgICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dCgnMmQnKTtcbiAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICBjdHguZHJhd0ltYWdlKGltZywgMCwgMCwgdywgaCk7XG4gICAgICAgICAgICB0aGlzLnRleHR1cmVzLmFkZENhbnZhcyh0YXJnZXRLZXksIGNhbnZhcyk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudGV4dHVyZXMuYWRkSW1hZ2UodGFyZ2V0S2V5LCBpbWcpO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLmxvYWRlZEN1c3RvbURhdGFVcmxzLnNldCh0YXJnZXRLZXksIGRhdGFVcmwpO1xuICAgICAgICAgIHRoaXMudHJpbUNhY2hlLmRlbGV0ZSh0YXJnZXRLZXkpO1xuICAgICAgICB9XG4gICAgICAgIHJlc29sdmUodGFyZ2V0S2V5KTtcbiAgICAgIH07XG4gICAgICBpbWcub25lcnJvciA9ICgpID0+IHJlc29sdmUoJ2NoYXJfYm9keV9jaGliaScpO1xuICAgICAgaW1nLnNyYyA9IGRhdGFVcmw7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGNsb25lRXhwcmVzc2lvbnMoXG4gICAgZXhwcnM/OiBQYXJ0aWFsPFJlY29yZDxFeHByZXNzaW9uVHlwZSwgRXhwcmVzc2lvblNsb3REYXRhPj5cbiAgKTogUGFydGlhbDxSZWNvcmQ8RXhwcmVzc2lvblR5cGUsIEV4cHJlc3Npb25TbG90RGF0YT4+IHwgdW5kZWZpbmVkIHtcbiAgICBpZiAoIWV4cHJzKSByZXR1cm4gdW5kZWZpbmVkO1xuICAgIGNvbnN0IGNsb25lZDogUGFydGlhbDxSZWNvcmQ8RXhwcmVzc2lvblR5cGUsIEV4cHJlc3Npb25TbG90RGF0YT4+ID0ge307XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZXhwcnMpIGFzIEFycmF5PFtFeHByZXNzaW9uVHlwZSwgRXhwcmVzc2lvblNsb3REYXRhIHwgdW5kZWZpbmVkXT4pIHtcbiAgICAgIGlmICh2KSB7XG4gICAgICAgIGNsb25lZFtrXSA9IHsgLi4udiB9O1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gY2xvbmVkO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIGxvYWRSb29tRGF0YShkYXRhOiBQZzJ2U2F2ZURhdGEsIHNpbGVudCA9IGZhbHNlKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgLy8gQ2xlYXIgZXhpc3Rpbmcgc3ByaXRlcyAmIHN0aWNrZXJzIGFuZCBhY3RpdmUgcG9pbnRlciBkcmFnIHN0YXRlXG4gICAgZm9yIChjb25zdCBlbnRyeSBvZiB0aGlzLnNwcml0ZU1hcC52YWx1ZXMoKSkge1xuICAgICAgZW50cnkuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICB9XG4gICAgdGhpcy5zcHJpdGVNYXAuY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RpY2tlck1hcC52YWx1ZXMoKSkge1xuICAgICAgc3QudGV4dE9iai5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMuc3RpY2tlck1hcC5jbGVhcigpO1xuXG4gICAgdGhpcy5kcmFnZ2luZ0l0ZW1JZCA9IG51bGw7XG4gICAgdGhpcy5kcmFnZ2luZ1N0aWNrZXJJZCA9IG51bGw7XG4gICAgdGhpcy5kcmFnSW5pdGlhbFBvc2l0aW9ucy5jbGVhcigpO1xuICAgIHRoaXMuaXNQb2ludGVyRG93biA9IGZhbHNlO1xuICAgIHRoaXMuc3BlZWNoQnViYmxlQ29udGFpbmVyPy5kZXN0cm95KCk7XG4gICAgdGhpcy5zcGVlY2hCdWJibGVDb250YWluZXIgPSB1bmRlZmluZWQ7XG4gICAgdGhpcy5zcGVlY2hCdWJibGVUaW1lciA9IDA7XG4gICAgdGhpcy5hY3RpdmVFeHByZXNzaW9uID0gbnVsbDtcbiAgICB0aGlzLmFjdGl2ZUV4cHJlc3Npb25UaW1lciA9IDA7XG4gICAgdGhpcy5waG90b0V4cHJlc3Npb25PdmVycmlkZSA9IG51bGw7XG4gICAgdGhpcy5sYXN0RGlzcGxheWVkRXhwcmVzc2lvbiA9ICdub25lJztcblxuICAgIHRoaXMuc2V0dGluZ3MgPSB7XG4gICAgICAuLi5jcmVhdGVEZWZhdWx0Um9vbURhdGEoKS5zZXR0aW5ncyxcbiAgICAgIC4uLihkYXRhLnNldHRpbmdzIHx8IHt9KSxcbiAgICB9O1xuICAgIHRoaXMuYXVkaW8uc2V0TXV0ZWQoQm9vbGVhbih0aGlzLnNldHRpbmdzLm11dGVkKSk7XG4gICAgaWYgKGRhdGEucGhvdG9GcmFtZSkge1xuICAgICAgdGhpcy5waG90b0ZyYW1lID0gZGF0YS5waG90b0ZyYW1lO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNldHRpbmdzLndhbGxwYXBlckN1c3RvbVVybCkge1xuICAgICAgdGhpcy5zZXR0aW5ncy53YWxscGFwZXJLZXkgPSBhd2FpdCB0aGlzLmVuc3VyZVRleHR1cmVMb2FkZWQoXG4gICAgICAgIHRoaXMuc2V0dGluZ3Mud2FsbHBhcGVyS2V5IHx8ICdjdXN0b21fd2FsbCcsXG4gICAgICAgIHRoaXMuc2V0dGluZ3Mud2FsbHBhcGVyQ3VzdG9tVXJsXG4gICAgICApO1xuICAgIH1cbiAgICBpZiAodGhpcy5zZXR0aW5ncy5mbG9vckN1c3RvbVVybCkge1xuICAgICAgdGhpcy5zZXR0aW5ncy5mbG9vcktleSA9IGF3YWl0IHRoaXMuZW5zdXJlVGV4dHVyZUxvYWRlZChcbiAgICAgICAgdGhpcy5zZXR0aW5ncy5mbG9vcktleSB8fCAnY3VzdG9tX2Zsb29yJyxcbiAgICAgICAgdGhpcy5zZXR0aW5ncy5mbG9vckN1c3RvbVVybFxuICAgICAgKTtcbiAgICB9XG4gICAgdGhpcy5sYXlvdXRSb29tQmFja2Ryb3AoKTtcblxuICAgIHRoaXMuaXRlbXMgPSAoZGF0YS5pdGVtcyB8fCBbXSkubWFwKChpdGVtKSA9PiAoe1xuICAgICAgLi4uaXRlbSxcbiAgICAgIHZpc2libGU6IGl0ZW0udmlzaWJsZSAhPT0gZmFsc2UsXG4gICAgICBtb3Rpb246IHsgLi4uKGl0ZW0ubW90aW9uIHx8IHsgdHlwZTogJ25vbmUnLCBzcGVlZDogMSwgcmFuZ2U6IDYgfSkgfSxcbiAgICAgIGNhcmU6IHsgLi4uKGl0ZW0uY2FyZSB8fCB7IHBldHRhYmxlOiBmYWxzZSwgZmVlZGFibGU6IGZhbHNlLCBpc0Zvb2Q6IGZhbHNlIH0pIH0sXG4gICAgICBleHByZXNzaW9uczogdGhpcy5jbG9uZUV4cHJlc3Npb25zKGl0ZW0uZXhwcmVzc2lvbnMpLFxuICAgIH0pKTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5pdGVtcy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgaXRlbSA9IHRoaXMuaXRlbXNbaV07XG4gICAgICBpZiAoaXRlbS5jdXN0b21EYXRhVXJsKSB7XG4gICAgICAgIGl0ZW0udGV4dHVyZUtleSA9IGF3YWl0IHRoaXMuZW5zdXJlVGV4dHVyZUxvYWRlZChcbiAgICAgICAgICBpdGVtLnRleHR1cmVLZXkgfHwgYGN1c3RvbV9pdGVtXyR7aX1gLFxuICAgICAgICAgIGl0ZW0uY3VzdG9tRGF0YVVybFxuICAgICAgICApO1xuICAgICAgfVxuICAgICAgaWYgKGl0ZW0uZXhwcmVzc2lvbnMpIHtcbiAgICAgICAgZm9yIChjb25zdCBbZXhwcktleSwgZXhwcl0gb2YgT2JqZWN0LmVudHJpZXMoaXRlbS5leHByZXNzaW9ucykpIHtcbiAgICAgICAgICBpZiAoZXhwcj8uY3VzdG9tRGF0YVVybCkge1xuICAgICAgICAgICAgZXhwci50ZXh0dXJlS2V5ID0gYXdhaXQgdGhpcy5lbnN1cmVUZXh0dXJlTG9hZGVkKFxuICAgICAgICAgICAgICBleHByLnRleHR1cmVLZXkgfHwgYGN1c3RvbV9mYWNlXyR7ZXhwcktleX1fJHtpfWAsXG4gICAgICAgICAgICAgIGV4cHIuY3VzdG9tRGF0YVVybFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGl0ZW0uc2xvdCA9PT0gJ2ZhY2UnICYmIGl0ZW0uZXhwcmVzc2lvbnMubm9ybWFsPy50ZXh0dXJlS2V5KSB7XG4gICAgICAgICAgaXRlbS50ZXh0dXJlS2V5ID0gaXRlbS5leHByZXNzaW9ucy5ub3JtYWwudGV4dHVyZUtleTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy5jcmVhdGVTcHJpdGVFbnRyeShpdGVtLCBpICogMC43KTtcbiAgICB9XG5cbiAgICB0aGlzLnN0aWNrZXJzID0gKGRhdGEuc3RpY2tlcnMgfHwgW10pLm1hcCgocykgPT4gKHsgLi4ucyB9KSk7XG4gICAgZm9yIChjb25zdCBzdCBvZiB0aGlzLnN0aWNrZXJzKSB7XG4gICAgICB0aGlzLmNyZWF0ZVN0aWNrZXJFbnRyeShzdCk7XG4gICAgfVxuXG4gICAgdGhpcy5zZWxlY3RlZElkID0gdGhpcy5nZXRDaGFyYWN0ZXJBbmNob3JJdGVtKCk/LmlkID8/IHRoaXMuaXRlbXNbMF0/LmlkID8/IG51bGw7XG4gICAgdGhpcy5yZWZyZXNoQWxsVHJhbnNmb3JtcygpO1xuICAgIHRoaXMucmVkcmF3UGhvdG9GcmFtZSgpO1xuICAgIGlmICghc2lsZW50KSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N3YXAnKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyByZXNldFRvRGVmYXVsdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBjb25zdCBkZWYgPSBjcmVhdGVEZWZhdWx0Um9vbURhdGEoKTtcbiAgICBkZWYuc2V0dGluZ3MubXV0ZWQgPSB0aGlzLnNldHRpbmdzLm11dGVkO1xuICAgIGF3YWl0IHRoaXMubG9hZFJvb21EYXRhKGRlZik7XG4gICAgdGhpcy5zaG93U3BlZWNoQnViYmxlKCdcdTMwNEFcdTkwRThcdTVDNEJcdTMwOTJcdTUyMURcdTY3MUZcdTcyQjZcdTYxNEJcdTMwNkJcdTMwODJcdTMwNjlcdTMwNTdcdTMwNUZcdTMwODhcdTI2NkEnLCAwLjQ0LCAwLjM0KTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRSb29tRGF0YSgpOiBQZzJ2U2F2ZURhdGEge1xuICAgIHJldHVybiB7XG4gICAgICBmb3JtYXQ6ICdwZzJ2JyxcbiAgICAgIHZlcnNpb246IDEsXG4gICAgICBzZXR0aW5nczogeyAuLi50aGlzLnNldHRpbmdzIH0sXG4gICAgICBpdGVtczogdGhpcy5pdGVtcy5tYXAoKGl0KSA9PiAoe1xuICAgICAgICAuLi5pdCxcbiAgICAgICAgbW90aW9uOiB7IC4uLml0Lm1vdGlvbiB9LFxuICAgICAgICBjYXJlOiB7IC4uLml0LmNhcmUgfSxcbiAgICAgICAgZXhwcmVzc2lvbnM6IHRoaXMuY2xvbmVFeHByZXNzaW9ucyhpdC5leHByZXNzaW9ucyksXG4gICAgICB9KSksXG4gICAgICBzdGlja2VyczogdGhpcy5zdGlja2Vycy5tYXAoKHMpID0+ICh7IC4uLnMgfSkpLFxuICAgICAgcGhvdG9GcmFtZTogdGhpcy5waG90b0ZyYW1lLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgZ2V0U2V0dGluZ3MoKTogUm9vbVNldHRpbmdzIHtcbiAgICByZXR1cm4geyAuLi50aGlzLnNldHRpbmdzIH07XG4gIH1cblxuICBwdWJsaWMgZ2V0SXRlbXMoKTogUm9vbUl0ZW1EYXRhW10ge1xuICAgIHJldHVybiB0aGlzLml0ZW1zO1xuICB9XG5cbiAgcHVibGljIGdldFN0aWNrZXJzKCk6IFN0aWNrZXJEYXRhW10ge1xuICAgIHJldHVybiB0aGlzLnN0aWNrZXJzO1xuICB9XG5cbiAgcHVibGljIGdldE1vZGUoKTogVG9vbE1vZGUge1xuICAgIHJldHVybiB0aGlzLm1vZGU7XG4gIH1cblxuICBwdWJsaWMgc2V0TW9kZShtb2RlOiBUb29sTW9kZSk6IHZvaWQge1xuICAgIHRoaXMubW9kZSA9IG1vZGU7XG4gICAgaWYgKG1vZGUgPT09ICdwaG90bycpIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRJZCA9IG51bGw7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGhvdG9FeHByZXNzaW9uT3ZlcnJpZGUgPSBudWxsO1xuICAgIH1cbiAgICB0aGlzLnJlZnJlc2hBbGxUcmFuc2Zvcm1zKCk7XG4gICAgdGhpcy5yZWRyYXdQaG90b0ZyYW1lKCk7XG4gICAgdGhpcy5yZWRyYXdTZWxlY3Rpb25Cb3goKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTZWxlY3RlZEl0ZW0oKTogUm9vbUl0ZW1EYXRhIHwgbnVsbCB7XG4gICAgaWYgKCF0aGlzLnNlbGVjdGVkSWQpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB0aGlzLml0ZW1zLmZpbmQoKGl0KSA9PiBpdC5pZCA9PT0gdGhpcy5zZWxlY3RlZElkKSA/PyBudWxsO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdEl0ZW0oaWQ6IHN0cmluZyB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkSWQgPSBpZDtcbiAgICB0aGlzLnJlZHJhd1NlbGVjdGlvbkJveCgpO1xuICAgIHRoaXMuZW1pdFN0YXRlQ2hhbmdlKCk7XG4gIH1cblxuICBwcml2YXRlIGxheW91dFJvb21CYWNrZHJvcCgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHcsIGgsIHdhbGxIIH0gPSB0aGlzLmdldFJvb21NZXRyaWNzKCk7XG4gICAgY29uc3QgZmxvb3JIID0gTWF0aC5tYXgoMSwgaCAtIHdhbGxIKTtcblxuICAgIC8vIENsZWFyIG9sZCB3YWxsL2Zsb29yIG9iamVjdHNcbiAgICB0aGlzLndhbGxUaWxlPy5kZXN0cm95KCk7XG4gICAgdGhpcy53YWxsVGlsZSA9IHVuZGVmaW5lZDtcbiAgICB0aGlzLndhbGxJbWFnZT8uZGVzdHJveSgpO1xuICAgIHRoaXMud2FsbEltYWdlID0gdW5kZWZpbmVkO1xuICAgIHRoaXMuZmxvb3JUaWxlPy5kZXN0cm95KCk7XG4gICAgdGhpcy5mbG9vclRpbGUgPSB1bmRlZmluZWQ7XG4gICAgdGhpcy5mbG9vckltYWdlPy5kZXN0cm95KCk7XG4gICAgdGhpcy5mbG9vckltYWdlID0gdW5kZWZpbmVkO1xuXG4gICAgY29uc3Qgd2FsbEtleSA9IHRoaXMudGV4dHVyZXMuZXhpc3RzKHRoaXMuc2V0dGluZ3Mud2FsbHBhcGVyS2V5KVxuICAgICAgPyB0aGlzLnNldHRpbmdzLndhbGxwYXBlcktleVxuICAgICAgOiAnd2FsbF9wYXN0ZWxfY3JlYW0nO1xuICAgIGNvbnN0IGlzQ3VzdG9tV2FsbCA9IEJvb2xlYW4odGhpcy5zZXR0aW5ncy53YWxscGFwZXJDdXN0b21VcmwpO1xuXG4gICAgaWYgKGlzQ3VzdG9tV2FsbCkge1xuICAgICAgY29uc3QgaW1nID0gdGhpcy5hZGQuaW1hZ2UodyAvIDIsIHdhbGxIIC8gMiwgd2FsbEtleSkuc2V0RGVwdGgoMCk7XG4gICAgICBjb25zdCBzY2FsZVggPSB3IC8gTWF0aC5tYXgoMSwgaW1nLndpZHRoKTtcbiAgICAgIGNvbnN0IHNjYWxlWSA9IHdhbGxIIC8gTWF0aC5tYXgoMSwgaW1nLmhlaWdodCk7XG4gICAgICBjb25zdCBzY2FsZSA9IE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKTtcbiAgICAgIGltZy5zZXRTY2FsZShzY2FsZSk7XG4gICAgICAvLyBDbGlwIHdhbGwgYmVsb3cgd2FsbEggdXNpbmcgY3JvcCBvciB0cmltIGdyYXBoaWNzXG4gICAgICB0aGlzLndhbGxJbWFnZSA9IGltZztcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgdGV4ID0gdGhpcy50ZXh0dXJlcy5nZXQod2FsbEtleSkuZ2V0U291cmNlSW1hZ2UoKSBhcyBIVE1MSW1hZ2VFbGVtZW50O1xuICAgICAgY29uc3QgdGV4SCA9IE1hdGgubWF4KDEsIHRleD8uaGVpZ2h0IHx8IDEwMjQpO1xuICAgICAgY29uc3Qgc2NhbGUgPSB3YWxsSCAvIHRleEg7XG4gICAgICBjb25zdCB0aWxlID0gdGhpcy5hZGQudGlsZVNwcml0ZSh3IC8gMiwgd2FsbEggLyAyLCB3LCB3YWxsSCwgd2FsbEtleSkuc2V0RGVwdGgoMCk7XG4gICAgICB0aWxlLnRpbGVTY2FsZVggPSBzY2FsZTtcbiAgICAgIHRpbGUudGlsZVNjYWxlWSA9IHNjYWxlO1xuICAgICAgdGhpcy53YWxsVGlsZSA9IHRpbGU7XG4gICAgfVxuXG4gICAgY29uc3QgZmxvb3JLZXkgPSB0aGlzLnRleHR1cmVzLmV4aXN0cyh0aGlzLnNldHRpbmdzLmZsb29yS2V5KVxuICAgICAgPyB0aGlzLnNldHRpbmdzLmZsb29yS2V5XG4gICAgICA6ICdmbG9vcl93YXJtX3dvb2QnO1xuICAgIGNvbnN0IGlzQ3VzdG9tRmxvb3IgPSBCb29sZWFuKHRoaXMuc2V0dGluZ3MuZmxvb3JDdXN0b21VcmwpO1xuXG4gICAgaWYgKGlzQ3VzdG9tRmxvb3IpIHtcbiAgICAgIGNvbnN0IGltZyA9IHRoaXMuYWRkLmltYWdlKHcgLyAyLCB3YWxsSCArIGZsb29ySCAvIDIsIGZsb29yS2V5KS5zZXREZXB0aCgxKTtcbiAgICAgIGNvbnN0IHNjYWxlWCA9IHcgLyBNYXRoLm1heCgxLCBpbWcud2lkdGgpO1xuICAgICAgY29uc3Qgc2NhbGVZID0gZmxvb3JIIC8gTWF0aC5tYXgoMSwgaW1nLmhlaWdodCk7XG4gICAgICBpbWcuc2V0U2NhbGUoTWF0aC5tYXgoc2NhbGVYLCBzY2FsZVkpKTtcbiAgICAgIHRoaXMuZmxvb3JJbWFnZSA9IGltZztcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3Qgc2NhbGUgPSBNYXRoLm1heCgwLjI4LCBNYXRoLm1pbigwLjQ2LCBoIC8gMTcwMCkpO1xuICAgICAgY29uc3QgdGlsZSA9IHRoaXMuYWRkLnRpbGVTcHJpdGUodyAvIDIsIHdhbGxIICsgZmxvb3JIIC8gMiwgdywgZmxvb3JILCBmbG9vcktleSkuc2V0RGVwdGgoMSk7XG4gICAgICB0aWxlLnRpbGVTY2FsZVggPSBzY2FsZTtcbiAgICAgIHRpbGUudGlsZVNjYWxlWSA9IHNjYWxlO1xuICAgICAgdGhpcy5mbG9vclRpbGUgPSB0aWxlO1xuICAgIH1cblxuICAgIC8vIERyYXcgc3VidGxlIGNvenkgcm9vbSBiYXNlYm9hcmQgc2hhZG93IGFuZCBzdW5saWdodCBhY2NlbnRcbiAgICB0aGlzLnJvb21UcmltR3JhcGhpY3MuY2xlYXIoKTtcbiAgICAvLyBCYXNlYm9hcmQgc2hhZG93IHNlcGFyYXRpbmcgd2FsbCBhbmQgZmxvb3JcbiAgICB0aGlzLnJvb21UcmltR3JhcGhpY3MuZmlsbFN0eWxlKDB4N2M1NDQyLCAwLjE0KTtcbiAgICB0aGlzLnJvb21UcmltR3JhcGhpY3MuZmlsbFJlY3QoMCwgd2FsbEgsIHcsIDEwKTtcbiAgICB0aGlzLnJvb21UcmltR3JhcGhpY3MubGluZVN0eWxlKDIsIDB4OWI3MTVjLCAwLjM1KTtcbiAgICB0aGlzLnJvb21UcmltR3JhcGhpY3MubGluZUJldHdlZW4oMCwgd2FsbEgsIHcsIHdhbGxIKTtcbiAgICAvLyBXYXJtIHN1bmxpdCB3aW5kb3cgZ2xvdyBvbiB1cHBlci1sZWZ0XG4gICAgdGhpcy5yb29tVHJpbUdyYXBoaWNzLmZpbGxTdHlsZSgweGZmZjlkYywgMC4xNCk7XG4gICAgdGhpcy5yb29tVHJpbUdyYXBoaWNzLmZpbGxFbGxpcHNlKHcgKiAwLjI4LCB3YWxsSCAqIDAuNjUsIHcgKiAwLjQyLCBoICogMC41NSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgc2V0V2FsbHBhcGVyKGtleTogc3RyaW5nLCBjdXN0b21EYXRhVXJsPzogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5zZXR0aW5ncy53YWxscGFwZXJLZXkgPSBrZXk7XG4gICAgdGhpcy5zZXR0aW5ncy53YWxscGFwZXJDdXN0b21VcmwgPSBjdXN0b21EYXRhVXJsO1xuICAgIGlmIChjdXN0b21EYXRhVXJsKSB7XG4gICAgICBhd2FpdCB0aGlzLmVuc3VyZVRleHR1cmVMb2FkZWQoa2V5LCBjdXN0b21EYXRhVXJsKTtcbiAgICB9XG4gICAgdGhpcy5sYXlvdXRSb29tQmFja2Ryb3AoKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N3YXAnKTtcbiAgICB0aGlzLmVtaXRTdGF0ZUNoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHNldEZsb29yKGtleTogc3RyaW5nLCBjdXN0b21EYXRhVXJsPzogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5zZXR0aW5ncy5mbG9vcktleSA9IGtleTtcbiAgICB0aGlzLnNldHRpbmdzLmZsb29yQ3VzdG9tVXJsID0gY3VzdG9tRGF0YVVybDtcbiAgICBpZiAoY3VzdG9tRGF0YVVybCkge1xuICAgICAgYXdhaXQgdGhpcy5lbnN1cmVUZXh0dXJlTG9hZGVkKGtleSwgY3VzdG9tRGF0YVVybCk7XG4gICAgfVxuICAgIHRoaXMubGF5b3V0Um9vbUJhY2tkcm9wKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzd2FwJyk7XG4gICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGVTZXR0aW5ncyhwYXRjaDogUGFydGlhbDxSb29tU2V0dGluZ3M+KTogdm9pZCB7XG4gICAgdGhpcy5zZXR0aW5ncyA9IHsgLi4udGhpcy5zZXR0aW5ncywgLi4ucGF0Y2ggfTtcbiAgICBpZiAodHlwZW9mIHBhdGNoLm11dGVkID09PSAnYm9vbGVhbicpIHtcbiAgICAgIHRoaXMuYXVkaW8uc2V0TXV0ZWQocGF0Y2gubXV0ZWQpO1xuICAgIH1cbiAgICB0aGlzLmVtaXRTdGF0ZUNoYW5nZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVTcHJpdGVFbnRyeShpdGVtOiBSb29tSXRlbURhdGEsIHBoYXNlID0gMCk6IFNwcml0ZUVudHJ5IHtcbiAgICBsZXQgdGV4S2V5ID0gdGhpcy50ZXh0dXJlcy5leGlzdHMoaXRlbS50ZXh0dXJlS2V5KSA/IGl0ZW0udGV4dHVyZUtleSA6ICdjaGFyX2JvZHlfY2hpYmknO1xuICAgIGlmIChpdGVtLnNsb3QgPT09ICdmYWNlJyAmJiAhdGhpcy50ZXh0dXJlcy5leGlzdHMoaXRlbS50ZXh0dXJlS2V5KSAmJiBpdGVtLmV4cHJlc3Npb25zKSB7XG4gICAgICBjb25zdCBmaXJzdFZhbGlkID0gT2JqZWN0LnZhbHVlcyhpdGVtLmV4cHJlc3Npb25zKS5maW5kKFxuICAgICAgICAoZXgpID0+IGV4ICYmIHRoaXMudGV4dHVyZXMuZXhpc3RzKGV4LnRleHR1cmVLZXkpXG4gICAgICApO1xuICAgICAgaWYgKGZpcnN0VmFsaWQpIHtcbiAgICAgICAgdGV4S2V5ID0gZmlyc3RWYWxpZC50ZXh0dXJlS2V5O1xuICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCB0ZXhLZXkpO1xuICAgIHNwcml0ZS5zZXREZXB0aChpdGVtLmRlcHRoKTtcbiAgICBzcHJpdGUuc2V0RmxpcFgoaXRlbS5mbGlwWCk7XG4gICAgY29uc3QgdXNlUGl4ZWxQZXJmZWN0ID1cbiAgICAgIGl0ZW0uc2xvdCA9PT0gJ3BhcnQnIHx8XG4gICAgICAoQm9vbGVhbihpdGVtLmN1c3RvbURhdGFVcmwgfHwgaXRlbS5leHByZXNzaW9ucykgJiYgKGl0ZW0uc2xvdCA9PT0gJ2ZhY2UnIHx8IGl0ZW0uc2xvdCA9PT0gJ2JvZHknKSk7XG4gICAgc3ByaXRlLnNldEludGVyYWN0aXZlKFxuICAgICAgdXNlUGl4ZWxQZXJmZWN0XG4gICAgICAgID8geyB1c2VIYW5kQ3Vyc29yOiB0cnVlLCBwaXhlbFBlcmZlY3Q6IHRydWUsIGFscGhhVG9sZXJhbmNlOiA4IH1cbiAgICAgICAgOiB7IHVzZUhhbmRDdXJzb3I6IHRydWUsIHBpeGVsUGVyZmVjdDogZmFsc2UgfVxuICAgICk7XG4gICAgc3ByaXRlLnNldERhdGEoJ2l0ZW1JZCcsIGl0ZW0uaWQpO1xuXG4gICAgY29uc3QgaW5pdGlhbFRhcmdldCA9XG4gICAgICBpdGVtLm1vdGlvbi50eXBlID09PSAnd2FuZGVyJ1xuICAgICAgICA/IHRoaXMucGlja1dhbmRlclRhcmdldChpdGVtLngsIGl0ZW0ueSwgaXRlbS5tb3Rpb24ucmFuZ2UpXG4gICAgICAgIDogeyB4OiBpdGVtLngsIHk6IGl0ZW0ueSB9O1xuXG4gICAgY29uc3QgZW50cnk6IFNwcml0ZUVudHJ5ID0ge1xuICAgICAgZGF0YTogaXRlbSxcbiAgICAgIHNwcml0ZSxcbiAgICAgIHBoYXNlLFxuICAgICAgcmVhY3RTY2FsZUJvb3N0OiAwLFxuICAgICAgcmVhY3RUaW1lcjogMCxcbiAgICAgIHNwaW5BbmdsZTogMCxcbiAgICAgIHdhbmRlclRhcmdldFg6IGluaXRpYWxUYXJnZXQueCxcbiAgICAgIHdhbmRlclRhcmdldFk6IGluaXRpYWxUYXJnZXQueSxcbiAgICAgIHdhbmRlclBhdXNlVGltZXI6IDAsXG4gICAgICBpc1dhbmRlcmluZ01vdmU6IGZhbHNlLFxuICAgICAgd2Fsa0ZsaXA6IGZhbHNlLFxuICAgIH07XG4gICAgdGhpcy5zcHJpdGVNYXAuc2V0KGl0ZW0uaWQsIGVudHJ5KTtcbiAgICByZXR1cm4gZW50cnk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVN0aWNrZXJFbnRyeShzdDogU3RpY2tlckRhdGEpOiBTdGlja2VyRW50cnkge1xuICAgIGNvbnN0IHRleHRPYmogPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgc3QuZW1vamksIHtcbiAgICAgICAgZm9udFNpemU6ICc0OHB4JyxcbiAgICAgICAgZm9udEZhbWlseTogJ3NhbnMtc2VyaWYnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDg1MDApXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRleHRPYmouc2V0RGF0YSgnc3RpY2tlcklkJywgc3QuaWQpO1xuXG4gICAgY29uc3QgZW50cnk6IFN0aWNrZXJFbnRyeSA9IHsgZGF0YTogc3QsIHRleHRPYmogfTtcbiAgICB0aGlzLnN0aWNrZXJNYXAuc2V0KHN0LmlkLCBlbnRyeSk7XG4gICAgcmV0dXJuIGVudHJ5O1xuICB9XG5cbiAgcHVibGljIGFkZFByZXNldEl0ZW0ocHJlc2V0OiBQcmVzZXRBc3NldCk6IHZvaWQge1xuICAgIGNvbnN0IHNsb3Q6IFBhcnRTbG90ID0gcHJlc2V0LnNsb3QgPz8gJ2Z1cm5pdHVyZSc7XG4gICAgY29uc3QgbWF4RGVwdGggPSB0aGlzLml0ZW1zLnJlZHVjZSgobSwgaXQpID0+IE1hdGgubWF4KG0sIGl0LmRlcHRoKSwgMjApO1xuICAgIGNvbnN0IGppdHRlclggPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjA4O1xuICAgIGNvbnN0IGppdHRlclkgPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAwLjA2O1xuXG4gICAgY29uc3QgaXNDaGFyUGFydCA9XG4gICAgICBzbG90ID09PSAnYm9keScgfHwgc2xvdCA9PT0gJ2ZhY2UnIHx8IHNsb3QgPT09ICdleWVzJyB8fCBzbG90ID09PSAnaGFpcicgfHwgc2xvdCA9PT0gJ2FjY2Vzc29yeSc7XG4gICAgY29uc3QgbmV3SXRlbTogUm9vbUl0ZW1EYXRhID0ge1xuICAgICAgaWQ6IGBpdGVtLSR7RGF0ZS5ub3coKX0tJHtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAxMDAwKX1gLFxuICAgICAgbGFiZWw6IHByZXNldC5sYWJlbCxcbiAgICAgIHNsb3QsXG4gICAgICB0ZXh0dXJlS2V5OiBwcmVzZXQua2V5LFxuICAgICAgeDogUGhhc2VyLk1hdGguQ2xhbXAoMC40NSArIGppdHRlclgsIDAuMTIsIDAuODgpLFxuICAgICAgeTogUGhhc2VyLk1hdGguQ2xhbXAoc2xvdCA9PT0gJ2Z1cm5pdHVyZScgfHwgc2xvdCA9PT0gJ2Zvb2QnID8gMC42OCArIGppdHRlclkgOiAwLjUyICsgaml0dGVyWSwgMC4xOCwgMC44OCksXG4gICAgICBkZXB0aDogbWF4RGVwdGggKyAyLFxuICAgICAgc2NhbGU6IHByZXNldC5kZWZhdWx0U2NhbGUgPz8gMC40MixcbiAgICAgIGZsaXBYOiBmYWxzZSxcbiAgICAgIGdyb3VwVGFnOiBpc0NoYXJQYXJ0ID8gJ2NoYXJhY3RlcicgOiB1bmRlZmluZWQsXG4gICAgICBtb3Rpb246IHtcbiAgICAgICAgdHlwZTogaXNDaGFyUGFydCA/ICdib2InIDogJ25vbmUnLFxuICAgICAgICBzcGVlZDogMS4wLFxuICAgICAgICByYW5nZTogaXNDaGFyUGFydCA/IDQgOiA2LFxuICAgICAgfSxcbiAgICAgIGNhcmU6IHtcbiAgICAgICAgcGV0dGFibGU6IGlzQ2hhclBhcnQgfHwgcHJlc2V0LmtleSA9PT0gJ2Z1cm5fcGxhbnQnLFxuICAgICAgICBmZWVkYWJsZTogc2xvdCA9PT0gJ2JvZHknIHx8IHNsb3QgPT09ICdmYWNlJyB8fCBzbG90ID09PSAnZXllcycgfHwgc2xvdCA9PT0gJ2hhaXInLFxuICAgICAgICBpc0Zvb2Q6IHNsb3QgPT09ICdmb29kJyxcbiAgICAgIH0sXG4gICAgfTtcblxuICAgIHRoaXMuaXRlbXMucHVzaChuZXdJdGVtKTtcbiAgICB0aGlzLmNyZWF0ZVNwcml0ZUVudHJ5KG5ld0l0ZW0sIE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMik7XG4gICAgdGhpcy5zZWxlY3RlZElkID0gbmV3SXRlbS5pZDtcbiAgICB0aGlzLnJlZnJlc2hBbGxUcmFuc2Zvcm1zKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwbGFjZScpO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ0Vtb2ppcyhuZXdJdGVtLngsIG5ld0l0ZW0ueSwgWydcdTI3MjgnXSwgMik7XG4gICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBhZGRDdXN0b21JdGVtKGxhYmVsOiBzdHJpbmcsIHNsb3Q6IFBhcnRTbG90LCBkYXRhVXJsOiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoc2xvdCA9PT0gJ2ZhY2UnKSB7XG4gICAgICBhd2FpdCB0aGlzLnNldEZhY2VFeHByZXNzaW9uKCdub3JtYWwnLCBkYXRhVXJsLCBsYWJlbCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChzbG90ID09PSAncGFydCcpIHtcbiAgICAgIGF3YWl0IHRoaXMuYWRkUGFydExheWVyKGxhYmVsLCBkYXRhVXJsKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCB0ZXhLZXkgPSBgY3VzdG9tXyR7RGF0ZS5ub3coKX1fJHtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAxMDAwKX1gO1xuICAgIGF3YWl0IHRoaXMuZW5zdXJlVGV4dHVyZUxvYWRlZCh0ZXhLZXksIGRhdGFVcmwpO1xuXG4gICAgLy8gVHJlYXQgJ2N1c3RvbScgdGhlIHNhbWUgYXMgJ2JvZHknIChmdWxsIGNoYXJhY3RlciByZXBsYWNlbWVudClcbiAgICBjb25zdCBlZmZlY3RpdmVTbG90OiBQYXJ0U2xvdCA9IHNsb3QgPT09ICdjdXN0b20nID8gJ2JvZHknIDogc2xvdDtcbiAgICBjb25zdCBpc0NoYXJCb2R5SW1wb3J0ID0gZWZmZWN0aXZlU2xvdCA9PT0gJ2JvZHknO1xuXG4gICAgbGV0IGluaGVyaXRlZFggPSAwLjQ0O1xuICAgIGxldCBpbmhlcml0ZWRZID0gZWZmZWN0aXZlU2xvdCA9PT0gJ2V5ZXMnIHx8IGVmZmVjdGl2ZVNsb3QgPT09ICdoYWlyJyA/IDAuNTAgOiAwLjYwO1xuICAgIGxldCBpbmhlcml0ZWREZXB0aDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgICBpZiAoaXNDaGFyQm9keUltcG9ydCkge1xuICAgICAgLy8gUmVtb3ZlIHRoZSBvcmlnaW5hbC9leGlzdGluZyBjaGFyYWN0ZXIgcGFydHMgc28gdGhlIGltcG9ydGVkIFBORyByZXBsYWNlcyB0aGVtIGNsZWFubHlcbiAgICAgIGNvbnN0IHRvUmVtb3ZlID0gdGhpcy5pdGVtcy5maWx0ZXIoXG4gICAgICAgIChpdCkgPT5cbiAgICAgICAgICBpdC5ncm91cFRhZyA9PT0gJ2NoYXJhY3RlcicgfHxcbiAgICAgICAgICBpdC5zbG90ID09PSAnYm9keScgfHxcbiAgICAgICAgICBpdC5zbG90ID09PSAnZmFjZScgfHxcbiAgICAgICAgICAoIWl0LmN1c3RvbURhdGFVcmwgJiYgKGl0LnNsb3QgPT09ICdleWVzJyB8fCBpdC5zbG90ID09PSAnaGFpcicgfHwgaXQuc2xvdCA9PT0gJ2FjY2Vzc29yeScpKVxuICAgICAgKTtcbiAgICAgIGNvbnN0IG9sZEJvZHkgPSB0b1JlbW92ZS5maW5kKChpdCkgPT4gaXQuc2xvdCA9PT0gJ2JvZHknKTtcbiAgICAgIGlmIChvbGRCb2R5KSB7XG4gICAgICAgIGluaGVyaXRlZFggPSBvbGRCb2R5Lng7XG4gICAgICAgIGluaGVyaXRlZFkgPSBvbGRCb2R5Lnk7XG4gICAgICB9XG4gICAgICBmb3IgKGNvbnN0IG9sZCBvZiB0b1JlbW92ZSkge1xuICAgICAgICBjb25zdCBvbGRFbnRyeSA9IHRoaXMuc3ByaXRlTWFwLmdldChvbGQuaWQpO1xuICAgICAgICBpZiAob2xkRW50cnkpIHtcbiAgICAgICAgICBvbGRFbnRyeS5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICAgIHRoaXMuc3ByaXRlTWFwLmRlbGV0ZShvbGQuaWQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBjb25zdCByZW1vdmVTZXQgPSBuZXcgU2V0KHRvUmVtb3ZlLm1hcCgoaXQpID0+IGl0LmlkKSk7XG4gICAgICB0aGlzLml0ZW1zID0gdGhpcy5pdGVtcy5maWx0ZXIoKGl0KSA9PiAhcmVtb3ZlU2V0LmhhcyhpdC5pZCkpO1xuICAgIH0gZWxzZSBpZiAoZWZmZWN0aXZlU2xvdCA9PT0gJ2V5ZXMnIHx8IGVmZmVjdGl2ZVNsb3QgPT09ICdoYWlyJykge1xuICAgICAgLy8gUmVwbGFjZSBleGlzdGluZyBtYXRjaGluZyBmYWNpYWwvaGFpciBzbG90IHNvIHBhcnRzIGRvbid0IGRvdWJsZSB1cFxuICAgICAgY29uc3QgZXhpc3RpbmdTbG90ID1cbiAgICAgICAgdGhpcy5pdGVtcy5maW5kKChpdCkgPT4gaXQuZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInICYmIGl0LnNsb3QgPT09IGVmZmVjdGl2ZVNsb3QpID8/XG4gICAgICAgIHRoaXMuaXRlbXMuZmluZCgoaXQpID0+IGl0LnNsb3QgPT09IGVmZmVjdGl2ZVNsb3QpO1xuICAgICAgaWYgKGV4aXN0aW5nU2xvdCkge1xuICAgICAgICBpbmhlcml0ZWRYID0gZXhpc3RpbmdTbG90Lng7XG4gICAgICAgIGluaGVyaXRlZFkgPSBleGlzdGluZ1Nsb3QueTtcbiAgICAgICAgaW5oZXJpdGVkRGVwdGggPSBleGlzdGluZ1Nsb3QuZGVwdGg7XG4gICAgICAgIGNvbnN0IG9sZEVudHJ5ID0gdGhpcy5zcHJpdGVNYXAuZ2V0KGV4aXN0aW5nU2xvdC5pZCk7XG4gICAgICAgIGlmIChvbGRFbnRyeSkge1xuICAgICAgICAgIG9sZEVudHJ5LnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgICAgdGhpcy5zcHJpdGVNYXAuZGVsZXRlKGV4aXN0aW5nU2xvdC5pZCk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5pdGVtcyA9IHRoaXMuaXRlbXMuZmlsdGVyKChpdCkgPT4gaXQuaWQgIT09IGV4aXN0aW5nU2xvdC5pZCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBib2R5ID0gdGhpcy5pdGVtcy5maW5kKChpdCkgPT4gaXQuc2xvdCA9PT0gJ2JvZHknKTtcbiAgICAgICAgaWYgKGJvZHkpIHtcbiAgICAgICAgICBpbmhlcml0ZWRYID0gYm9keS54O1xuICAgICAgICAgIGluaGVyaXRlZFkgPSBlZmZlY3RpdmVTbG90ID09PSAnZXllcycgPyBib2R5LnkgLSAwLjA1NSA6IGJvZHkueSAtIDAuMDY7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGVmZmVjdGl2ZVNsb3QgPT09ICdhY2Nlc3NvcnknKSB7XG4gICAgICBjb25zdCBib2R5ID0gdGhpcy5pdGVtcy5maW5kKChpdCkgPT4gaXQuc2xvdCA9PT0gJ2JvZHknKTtcbiAgICAgIGlmIChib2R5KSB7XG4gICAgICAgIGluaGVyaXRlZFggPSBib2R5Lng7XG4gICAgICAgIGluaGVyaXRlZFkgPSBNYXRoLm1heCgwLjE4LCBib2R5LnkgLSAwLjE0KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgaW5oZXJpdGVkWCA9IDAuNDg7XG4gICAgICBpbmhlcml0ZWRZID0gMC42ODtcbiAgICB9XG5cbiAgICBjb25zdCBtYXhEZXB0aCA9IHRoaXMuaXRlbXMucmVkdWNlKChtLCBpdCkgPT4gTWF0aC5tYXgobSwgaXQuZGVwdGgpLCAyMCk7XG5cbiAgICAvLyBDb21wdXRlIG5pY2UgYXV0by1zY2FsZSBzbyBodWdlIGN1c3RvbSBQTkdzIGZpdCBjbGVhbmx5IGluIHRoZSByb29tXG4gICAgY29uc3QgdGV4ID0gdGhpcy50ZXh0dXJlcy5nZXQodGV4S2V5KS5nZXRTb3VyY2VJbWFnZSgpIGFzIEhUTUxJbWFnZUVsZW1lbnQ7XG4gICAgY29uc3QgbWF4RGltID0gTWF0aC5tYXgodGV4Py53aWR0aCB8fCAyNTYsIHRleD8uaGVpZ2h0IHx8IDI1Nik7XG4gICAgY29uc3QgYXV0b1NjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoMjAwIC8gbWF4RGltLCAwLjE4LCAwLjg1KTtcbiAgICBjb25zdCBpc0NoYXJQYXJ0ID1cbiAgICAgIGVmZmVjdGl2ZVNsb3QgPT09ICdib2R5JyB8fFxuICAgICAgZWZmZWN0aXZlU2xvdCA9PT0gJ2V5ZXMnIHx8XG4gICAgICBlZmZlY3RpdmVTbG90ID09PSAnaGFpcicgfHxcbiAgICAgIGVmZmVjdGl2ZVNsb3QgPT09ICdhY2Nlc3NvcnknO1xuXG4gICAgY29uc3QgbmV3SXRlbTogUm9vbUl0ZW1EYXRhID0ge1xuICAgICAgaWQ6IGBpdGVtLSR7RGF0ZS5ub3coKX0tJHtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAxMDAwKX1gLFxuICAgICAgbGFiZWw6IGxhYmVsIHx8ICdcdTMwQUJcdTMwQjlcdTMwQkZcdTMwRTBcdTMwQURcdTMwRTNcdTMwRTknLFxuICAgICAgc2xvdDogZWZmZWN0aXZlU2xvdCxcbiAgICAgIHRleHR1cmVLZXk6IHRleEtleSxcbiAgICAgIGN1c3RvbURhdGFVcmw6IGRhdGFVcmwsXG4gICAgICB4OiBpbmhlcml0ZWRYLFxuICAgICAgeTogaW5oZXJpdGVkWSxcbiAgICAgIGRlcHRoOiBpbmhlcml0ZWREZXB0aCA/PyBNYXRoLm1heCgzMCwgbWF4RGVwdGggKyAyKSxcbiAgICAgIHNjYWxlOiBOdW1iZXIoYXV0b1NjYWxlLnRvRml4ZWQoMikpLFxuICAgICAgZmxpcFg6IGZhbHNlLFxuICAgICAgZ3JvdXBUYWc6IGlzQ2hhclBhcnQgPyAnY2hhcmFjdGVyJyA6IHVuZGVmaW5lZCxcbiAgICAgIG1vdGlvbjogaXNDaGFyQm9keUltcG9ydFxuICAgICAgICA/IHsgdHlwZTogJ3dhbmRlcicsIHNwZWVkOiAxLjAsIHJhbmdlOiAxMCB9XG4gICAgICAgIDogaXNDaGFyUGFydFxuICAgICAgICA/IHsgdHlwZTogJ2JvYicsIHNwZWVkOiAxLjAsIHJhbmdlOiA0IH1cbiAgICAgICAgOiBlZmZlY3RpdmVTbG90ID09PSAnZm9vZCdcbiAgICAgICAgPyB7IHR5cGU6ICdib2InLCBzcGVlZDogMC45LCByYW5nZTogMiB9XG4gICAgICAgIDogeyB0eXBlOiAnbm9uZScsIHNwZWVkOiAxLjAsIHJhbmdlOiA2IH0sXG4gICAgICBjYXJlOiB7XG4gICAgICAgIHBldHRhYmxlOiBpc0NoYXJQYXJ0LFxuICAgICAgICBmZWVkYWJsZTogZWZmZWN0aXZlU2xvdCA9PT0gJ2JvZHknIHx8IGVmZmVjdGl2ZVNsb3QgPT09ICdleWVzJyB8fCBlZmZlY3RpdmVTbG90ID09PSAnaGFpcicsXG4gICAgICAgIGlzRm9vZDogZWZmZWN0aXZlU2xvdCA9PT0gJ2Zvb2QnLFxuICAgICAgfSxcbiAgICB9O1xuXG4gICAgdGhpcy5pdGVtcy5wdXNoKG5ld0l0ZW0pO1xuICAgIGNvbnN0IGVudHJ5ID0gdGhpcy5jcmVhdGVTcHJpdGVFbnRyeShuZXdJdGVtLCBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIpO1xuICAgIGlmIChuZXdJdGVtLm1vdGlvbi50eXBlID09PSAnd2FuZGVyJykge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5waWNrV2FuZGVyVGFyZ2V0KG5ld0l0ZW0ueCwgbmV3SXRlbS55LCBuZXdJdGVtLm1vdGlvbi5yYW5nZSk7XG4gICAgICBlbnRyeS53YW5kZXJUYXJnZXRYID0gdGFyZ2V0Lng7XG4gICAgICBlbnRyeS53YW5kZXJUYXJnZXRZID0gdGFyZ2V0Lnk7XG4gICAgICBlbnRyeS53YW5kZXJQYXVzZVRpbWVyID0gMDtcbiAgICB9XG5cbiAgICB0aGlzLnNlbGVjdGVkSWQgPSBuZXdJdGVtLmlkO1xuICAgIHRoaXMucmVmcmVzaEFsbFRyYW5zZm9ybXMoKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BsYWNlJyk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nRW1vamlzKG5ld0l0ZW0ueCwgbmV3SXRlbS55LCBbJ1x1MjcyOCcsICdcdUQ4M0NcdURGODAnLCAnXHUyNjZBJ10sIDMpO1xuICAgIGlmIChpc0NoYXJCb2R5SW1wb3J0KSB7XG4gICAgICB0aGlzLnNob3dTcGVlY2hCdWJibGUoJ1x1MzA4OFx1MzA4RFx1MzA1N1x1MzA0Rlx1MzA2RFx1MjY2QSBcdTMwNEFcdTMwNTVcdTMwOTNcdTMwN0RcdTMwNTlcdTMwOEJcdTMwODhcdTMwMUNcdUZGMDEnLCBuZXdJdGVtLngsIG5ld0l0ZW0ueSAtIDAuMTYpO1xuICAgIH1cbiAgICB0aGlzLmVtaXRTdGF0ZUNoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIGdldEZhY2VMYXllckl0ZW0oKTogUm9vbUl0ZW1EYXRhIHwgbnVsbCB7XG4gICAgcmV0dXJuIHRoaXMuaXRlbXMuZmluZCgoaXQpID0+IGl0LnNsb3QgPT09ICdmYWNlJykgPz8gbnVsbDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRDaGFyYWN0ZXJCb2R5SXRlbSgpOiBSb29tSXRlbURhdGEgfCBudWxsIHtcbiAgICByZXR1cm4gKFxuICAgICAgdGhpcy5pdGVtcy5maW5kKChpdCkgPT4gaXQuZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInICYmIGl0LnNsb3QgPT09ICdib2R5JykgPz9cbiAgICAgIHRoaXMuaXRlbXMuZmluZCgoaXQpID0+IGl0LnNsb3QgPT09ICdib2R5JykgPz9cbiAgICAgIHRoaXMuaXRlbXMuZmluZCgoaXQpID0+IGl0Lmdyb3VwVGFnID09PSAnY2hhcmFjdGVyJyAmJiBpdC5zbG90ID09PSAncGFydCcpID8/XG4gICAgICB0aGlzLml0ZW1zLmZpbmQoKGl0KSA9PiBpdC5zbG90ID09PSAncGFydCcpID8/XG4gICAgICB0aGlzLml0ZW1zLmZpbmQoKGl0KSA9PiBpdC5ncm91cFRhZyA9PT0gJ2NoYXJhY3RlcicgJiYgaXQuc2xvdCA9PT0gJ2ZhY2UnKSA/P1xuICAgICAgdGhpcy5pdGVtcy5maW5kKChpdCkgPT4gaXQuc2xvdCA9PT0gJ2ZhY2UnKSA/P1xuICAgICAgdGhpcy5pdGVtcy5maW5kKChpdCkgPT4gaXQuZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInKSA/P1xuICAgICAgbnVsbFxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q2hhcmFjdGVyQW5jaG9ySXRlbSgpOiBSb29tSXRlbURhdGEgfCBudWxsIHtcbiAgICByZXR1cm4gdGhpcy5nZXRDaGFyYWN0ZXJCb2R5SXRlbSgpO1xuICB9XG5cbiAgcHVibGljIGdldENoYXJhY3RlckxheWVycygpOiBSb29tSXRlbURhdGFbXSB7XG4gICAgcmV0dXJuIFsuLi50aGlzLml0ZW1zXS5maWx0ZXIoKGl0KSA9PiB0aGlzLmlzQ2hhcmFjdGVySXRlbShpdCkpLnNvcnQoKGEsIGIpID0+IGIuZGVwdGggLSBhLmRlcHRoKTtcbiAgfVxuXG4gIHB1YmxpYyBoYXNDdXN0b21DaGFyYWN0ZXJQYXJ0cygpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5pdGVtcy5zb21lKFxuICAgICAgKGl0KSA9PlxuICAgICAgICB0aGlzLmlzQ2hhcmFjdGVySXRlbShpdCkgJiZcbiAgICAgICAgKGl0LnNsb3QgPT09ICdwYXJ0JyB8fCBCb29sZWFuKGl0LmN1c3RvbURhdGFVcmwpIHx8IEJvb2xlYW4oaXQuZXhwcmVzc2lvbnMpKVxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgaGFzUHJlc2V0Q2hhcmFjdGVyRXllcygpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5pdGVtcy5zb21lKChpdCkgPT4gaXQuc2xvdCA9PT0gJ2V5ZXMnICYmICFpdC5jdXN0b21EYXRhVXJsKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVtb3ZlQnVpbHRJbkNoYXJhY3RlclBhcnRzKCk6IHtcbiAgICB4OiBudW1iZXI7XG4gICAgeTogbnVtYmVyO1xuICAgIG1vdGlvbjogUm9vbUl0ZW1EYXRhWydtb3Rpb24nXTtcbiAgICBmbGlwWDogYm9vbGVhbjtcbiAgfSB7XG4gICAgY29uc3QgYnVpbHRJbnMgPSB0aGlzLml0ZW1zLmZpbHRlcihcbiAgICAgIChpdCkgPT5cbiAgICAgICAgdGhpcy5pc0NoYXJhY3Rlckl0ZW0oaXQpICYmXG4gICAgICAgICFpdC5jdXN0b21EYXRhVXJsICYmXG4gICAgICAgICFpdC5leHByZXNzaW9ucyAmJlxuICAgICAgICBpdC5zbG90ICE9PSAncGFydCdcbiAgICApO1xuICAgIGNvbnN0IG9sZEJvZHkgPSBidWlsdElucy5maW5kKChpdCkgPT4gaXQuc2xvdCA9PT0gJ2JvZHknKTtcbiAgICBjb25zdCBpbmhlcml0ZWQgPSB7XG4gICAgICB4OiBvbGRCb2R5Py54ID8/IDAuNDQsXG4gICAgICB5OiBvbGRCb2R5Py55ID8/IDAuNTYsXG4gICAgICBtb3Rpb246IG9sZEJvZHkgPyB7IC4uLm9sZEJvZHkubW90aW9uIH0gOiB7IHR5cGU6ICdib2InIGFzIGNvbnN0LCBzcGVlZDogMS4wLCByYW5nZTogNCB9LFxuICAgICAgZmxpcFg6IG9sZEJvZHk/LmZsaXBYID8/IGZhbHNlLFxuICAgIH07XG5cbiAgICBpZiAoYnVpbHRJbnMubGVuZ3RoID4gMCkge1xuICAgICAgZm9yIChjb25zdCBvbGQgb2YgYnVpbHRJbnMpIHtcbiAgICAgICAgY29uc3Qgb2xkRW50cnkgPSB0aGlzLnNwcml0ZU1hcC5nZXQob2xkLmlkKTtcbiAgICAgICAgaWYgKG9sZEVudHJ5KSB7XG4gICAgICAgICAgb2xkRW50cnkuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgICB0aGlzLnNwcml0ZU1hcC5kZWxldGUob2xkLmlkKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgY29uc3QgcmVtb3ZlU2V0ID0gbmV3IFNldChidWlsdElucy5tYXAoKGl0KSA9PiBpdC5pZCkpO1xuICAgICAgdGhpcy5pdGVtcyA9IHRoaXMuaXRlbXMuZmlsdGVyKChpdCkgPT4gIXJlbW92ZVNldC5oYXMoaXQuaWQpKTtcbiAgICB9XG4gICAgcmV0dXJuIGluaGVyaXRlZDtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0SXRlbVNvdXJjZURpbWVuc2lvbnMoaXRlbTogUm9vbUl0ZW1EYXRhKTogeyB3aWR0aDogbnVtYmVyOyBoZWlnaHQ6IG51bWJlciB9IHtcbiAgICBjb25zdCB0ZXhLZXkgPVxuICAgICAgaXRlbS5leHByZXNzaW9ucz8ubm9ybWFsPy50ZXh0dXJlS2V5ID8/XG4gICAgICAoaXRlbS5leHByZXNzaW9uc1xuICAgICAgICA/IE9iamVjdC52YWx1ZXMoaXRlbS5leHByZXNzaW9ucykuZmluZCgoZXgpID0+IGV4ICYmIHRoaXMudGV4dHVyZXMuZXhpc3RzKGV4LnRleHR1cmVLZXkpKT8udGV4dHVyZUtleVxuICAgICAgICA6IHVuZGVmaW5lZCkgPz9cbiAgICAgIGl0ZW0udGV4dHVyZUtleTtcbiAgICBpZiAoIXRleEtleSB8fCAhdGhpcy50ZXh0dXJlcy5leGlzdHModGV4S2V5KSkge1xuICAgICAgcmV0dXJuIHsgd2lkdGg6IDAsIGhlaWdodDogMCB9O1xuICAgIH1cbiAgICBjb25zdCBpbWcgPSB0aGlzLnRleHR1cmVzLmdldCh0ZXhLZXkpLmdldFNvdXJjZUltYWdlKCkgYXMgSFRNTEltYWdlRWxlbWVudCB8IEhUTUxDYW52YXNFbGVtZW50O1xuICAgIHJldHVybiB7IHdpZHRoOiBpbWc/LndpZHRoIHx8IDAsIGhlaWdodDogaW1nPy5oZWlnaHQgfHwgMCB9O1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlTGF5ZXJQbGFjZW1lbnQoXG4gICAgdGV4S2V5OiBzdHJpbmcsXG4gICAgZXhjbHVkZUlkPzogc3RyaW5nLFxuICAgIGZhbGxiYWNrUG9zPzogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgZmxpcFg/OiBib29sZWFuIH1cbiAgKTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgc2NhbGU6IG51bWJlcjsgZmxpcFg6IGJvb2xlYW47IHNhbWVDYW52YXM6IGJvb2xlYW4gfSB7XG4gICAgY29uc3QgbmV3SW1nID0gdGhpcy50ZXh0dXJlcy5leGlzdHModGV4S2V5KVxuICAgICAgPyAodGhpcy50ZXh0dXJlcy5nZXQodGV4S2V5KS5nZXRTb3VyY2VJbWFnZSgpIGFzIEhUTUxJbWFnZUVsZW1lbnQgfCBIVE1MQ2FudmFzRWxlbWVudClcbiAgICAgIDogdW5kZWZpbmVkO1xuICAgIGNvbnN0IGZ3ID0gbmV3SW1nPy53aWR0aCB8fCAyNTY7XG4gICAgY29uc3QgZmggPSBuZXdJbWc/LmhlaWdodCB8fCAyNTY7XG5cbiAgICBjb25zdCBjYW5kaWRhdGVzID0gdGhpcy5pdGVtcy5maWx0ZXIoXG4gICAgICAoaXQpID0+XG4gICAgICAgIGl0LmlkICE9PSBleGNsdWRlSWQgJiZcbiAgICAgICAgdGhpcy5pc0NoYXJhY3Rlckl0ZW0oaXQpICYmXG4gICAgICAgIChCb29sZWFuKGl0LmN1c3RvbURhdGFVcmwpIHx8IEJvb2xlYW4oaXQuZXhwcmVzc2lvbnMpKVxuICAgICk7XG4gICAgY29uc3QgYW5jaG9yID0gdGhpcy5nZXRDaGFyYWN0ZXJBbmNob3JJdGVtKCk7XG4gICAgY29uc3QgcmVmID1cbiAgICAgIChhbmNob3IgJiYgYW5jaG9yLmlkICE9PSBleGNsdWRlSWQgJiYgKGFuY2hvci5jdXN0b21EYXRhVXJsIHx8IGFuY2hvci5leHByZXNzaW9ucylcbiAgICAgICAgPyBhbmNob3JcbiAgICAgICAgOiB1bmRlZmluZWQpID8/IGNhbmRpZGF0ZXNbMF07XG5cbiAgICBpZiAocmVmKSB7XG4gICAgICBjb25zdCByZWZEaW0gPSB0aGlzLmdldEl0ZW1Tb3VyY2VEaW1lbnNpb25zKHJlZik7XG4gICAgICBjb25zdCBzYW1lQ2FudmFzID1cbiAgICAgICAgcmVmRGltLndpZHRoID4gMCAmJlxuICAgICAgICByZWZEaW0uaGVpZ2h0ID4gMCAmJlxuICAgICAgICBNYXRoLmFicyhmdyAtIHJlZkRpbS53aWR0aCkgPD0gOCAmJlxuICAgICAgICBNYXRoLmFicyhmaCAtIHJlZkRpbS5oZWlnaHQpIDw9IDg7XG5cbiAgICAgIGlmIChzYW1lQ2FudmFzKSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgeDogcmVmLngsXG4gICAgICAgICAgeTogcmVmLnksXG4gICAgICAgICAgc2NhbGU6IHJlZi5zY2FsZSxcbiAgICAgICAgICBmbGlwWDogcmVmLmZsaXBYLFxuICAgICAgICAgIHNhbWVDYW52YXM6IHRydWUsXG4gICAgICAgIH07XG4gICAgICB9XG4gICAgICBjb25zdCBhdXRvU2NhbGUgPSBOdW1iZXIoUGhhc2VyLk1hdGguQ2xhbXAoMjIwIC8gTWF0aC5tYXgoZncsIGZoKSwgMC4xOCwgMC44NSkudG9GaXhlZCgyKSk7XG4gICAgICByZXR1cm4ge1xuICAgICAgICB4OiByZWYueCxcbiAgICAgICAgeTogcmVmLnksXG4gICAgICAgIHNjYWxlOiBhdXRvU2NhbGUsXG4gICAgICAgIGZsaXBYOiByZWYuZmxpcFgsXG4gICAgICAgIHNhbWVDYW52YXM6IGZhbHNlLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICBjb25zdCBhdXRvU2NhbGUgPSBOdW1iZXIoUGhhc2VyLk1hdGguQ2xhbXAoMjIwIC8gTWF0aC5tYXgoZncsIGZoKSwgMC4xOCwgMC44NSkudG9GaXhlZCgyKSk7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IGZhbGxiYWNrUG9zPy54ID8/IDAuNDQsXG4gICAgICB5OiBmYWxsYmFja1Bvcz8ueSA/PyAwLjU2LFxuICAgICAgc2NhbGU6IGF1dG9TY2FsZSxcbiAgICAgIGZsaXBYOiBmYWxsYmFja1Bvcz8uZmxpcFggPz8gZmFsc2UsXG4gICAgICBzYW1lQ2FudmFzOiBmYWxzZSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIGFzeW5jIGFkZFBhcnRMYXllcihsYWJlbDogc3RyaW5nLCBkYXRhVXJsPzogc3RyaW5nLCBzaWxlbnQgPSBmYWxzZSk6IFByb21pc2U8Um9vbUl0ZW1EYXRhPiB7XG4gICAgY29uc3QgaW5oZXJpdGVkID0gdGhpcy5yZW1vdmVCdWlsdEluQ2hhcmFjdGVyUGFydHMoKTtcbiAgICBjb25zdCBleGlzdGluZ0FuY2hvciA9IHRoaXMuZ2V0Q2hhcmFjdGVyQW5jaG9ySXRlbSgpO1xuXG4gICAgbGV0IHRleEtleSA9ICcnO1xuICAgIGxldCBwbGFjZW1lbnQgPSB7XG4gICAgICB4OiBleGlzdGluZ0FuY2hvcj8ueCA/PyBpbmhlcml0ZWQueCxcbiAgICAgIHk6IGV4aXN0aW5nQW5jaG9yPy55ID8/IGluaGVyaXRlZC55LFxuICAgICAgc2NhbGU6IGV4aXN0aW5nQW5jaG9yPy5zY2FsZSA/PyAwLjQ1LFxuICAgICAgZmxpcFg6IGV4aXN0aW5nQW5jaG9yPy5mbGlwWCA/PyBpbmhlcml0ZWQuZmxpcFgsXG4gICAgICBzYW1lQ2FudmFzOiB0cnVlLFxuICAgIH07XG5cbiAgICBpZiAoZGF0YVVybCkge1xuICAgICAgdGV4S2V5ID0gYHBhcnRfJHtEYXRlLm5vdygpfV8ke01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDEwMDAwKX1gO1xuICAgICAgYXdhaXQgdGhpcy5lbnN1cmVUZXh0dXJlTG9hZGVkKHRleEtleSwgZGF0YVVybCk7XG4gICAgICBwbGFjZW1lbnQgPSB0aGlzLmNvbXB1dGVMYXllclBsYWNlbWVudCh0ZXhLZXksIHVuZGVmaW5lZCwge1xuICAgICAgICB4OiBleGlzdGluZ0FuY2hvcj8ueCA/PyBpbmhlcml0ZWQueCxcbiAgICAgICAgeTogZXhpc3RpbmdBbmNob3I/LnkgPz8gaW5oZXJpdGVkLnksXG4gICAgICAgIGZsaXBYOiBleGlzdGluZ0FuY2hvcj8uZmxpcFggPz8gaW5oZXJpdGVkLmZsaXBYLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgY29uc3QgbWF4Q2hhckRlcHRoID0gdGhpcy5pdGVtc1xuICAgICAgLmZpbHRlcigoaXQpID0+IHRoaXMuaXNDaGFyYWN0ZXJJdGVtKGl0KSlcbiAgICAgIC5yZWR1Y2UoKG0sIGl0KSA9PiBNYXRoLm1heChtLCBpdC5kZXB0aCksIDI4KTtcblxuICAgIGNvbnN0IGlzRmlyc3RBbmNob3IgPSAhZXhpc3RpbmdBbmNob3I7XG4gICAgY29uc3QgYW5jaG9yTW90aW9uID0gaXNGaXJzdEFuY2hvclxuICAgICAgPyBpbmhlcml0ZWQubW90aW9uLnR5cGUgPT09ICd3YW5kZXInXG4gICAgICAgID8geyAuLi5pbmhlcml0ZWQubW90aW9uIH1cbiAgICAgICAgOiB7IHR5cGU6ICdib2InIGFzIGNvbnN0LCBzcGVlZDogMS4wLCByYW5nZTogNCB9XG4gICAgICA6IHsgdHlwZTogJ25vbmUnIGFzIGNvbnN0LCBzcGVlZDogMS4wLCByYW5nZTogNCB9O1xuXG4gICAgY29uc3QgY2xlYW5MYWJlbCA9IGxhYmVsLnRyaW0oKS5zbGljZSgwLCAyNCkgfHwgYFx1MzBEMVx1MzBGQ1x1MzBDNCR7dGhpcy5nZXRDaGFyYWN0ZXJMYXllcnMoKS5sZW5ndGggKyAxfWA7XG4gICAgY29uc3QgbmV3SXRlbTogUm9vbUl0ZW1EYXRhID0ge1xuICAgICAgaWQ6IGBwYXJ0LSR7RGF0ZS5ub3coKX0tJHtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAxMDAwMCl9YCxcbiAgICAgIGxhYmVsOiBjbGVhbkxhYmVsLFxuICAgICAgc2xvdDogJ3BhcnQnLFxuICAgICAgdGV4dHVyZUtleTogdGV4S2V5LFxuICAgICAgY3VzdG9tRGF0YVVybDogZGF0YVVybCxcbiAgICAgIHZpc2libGU6IHRydWUsXG4gICAgICB4OiBwbGFjZW1lbnQueCxcbiAgICAgIHk6IHBsYWNlbWVudC55LFxuICAgICAgZGVwdGg6IG1heENoYXJEZXB0aCArIDIsXG4gICAgICBzY2FsZTogcGxhY2VtZW50LnNjYWxlLFxuICAgICAgZmxpcFg6IHBsYWNlbWVudC5mbGlwWCxcbiAgICAgIGdyb3VwVGFnOiAnY2hhcmFjdGVyJyxcbiAgICAgIG1vdGlvbjogYW5jaG9yTW90aW9uLFxuICAgICAgY2FyZToge1xuICAgICAgICBwZXR0YWJsZTogdHJ1ZSxcbiAgICAgICAgZmVlZGFibGU6IHRydWUsXG4gICAgICAgIGlzRm9vZDogZmFsc2UsXG4gICAgICB9LFxuICAgIH07XG5cbiAgICB0aGlzLml0ZW1zLnB1c2gobmV3SXRlbSk7XG4gICAgY29uc3QgZW50cnkgPSB0aGlzLmNyZWF0ZVNwcml0ZUVudHJ5KG5ld0l0ZW0sIDApO1xuICAgIGlmIChuZXdJdGVtLm1vdGlvbi50eXBlID09PSAnd2FuZGVyJykge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5waWNrV2FuZGVyVGFyZ2V0KG5ld0l0ZW0ueCwgbmV3SXRlbS55LCBuZXdJdGVtLm1vdGlvbi5yYW5nZSk7XG4gICAgICBlbnRyeS53YW5kZXJUYXJnZXRYID0gdGFyZ2V0Lng7XG4gICAgICBlbnRyeS53YW5kZXJUYXJnZXRZID0gdGFyZ2V0Lnk7XG4gICAgICBlbnRyeS53YW5kZXJQYXVzZVRpbWVyID0gMDtcbiAgICB9XG5cbiAgICB0aGlzLnNlbGVjdGVkSWQgPSBuZXdJdGVtLmlkO1xuICAgIHRoaXMucmVmcmVzaEFsbFRyYW5zZm9ybXMoKTtcbiAgICBpZiAoIXNpbGVudCkge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwbGFjZScpO1xuICAgICAgaWYgKGRhdGFVcmwpIHtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nRW1vamlzKG5ld0l0ZW0ueCwgbmV3SXRlbS55LCBbJ1x1MjcyOCcsICdcdUQ4M0NcdURGODAnLCAnXHUyNjZBJ10sIDMpO1xuICAgICAgfVxuICAgICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgICB9XG4gICAgcmV0dXJuIG5ld0l0ZW07XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgYWRkUGFydExheWVyc0JhdGNoKGVudHJpZXM6IEFycmF5PHsgbGFiZWw6IHN0cmluZzsgZGF0YVVybDogc3RyaW5nIH0+KTogUHJvbWlzZTxudW1iZXI+IHtcbiAgICBpZiAoZW50cmllcy5sZW5ndGggPT09IDApIHJldHVybiAwO1xuICAgIGxldCBsYXN0SXRlbTogUm9vbUl0ZW1EYXRhIHwgbnVsbCA9IG51bGw7XG4gICAgZm9yIChjb25zdCBpdGVtIG9mIGVudHJpZXMpIHtcbiAgICAgIGxhc3RJdGVtID0gYXdhaXQgdGhpcy5hZGRQYXJ0TGF5ZXIoaXRlbS5sYWJlbCwgaXRlbS5kYXRhVXJsLCB0cnVlKTtcbiAgICB9XG4gICAgaWYgKGxhc3RJdGVtKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BsYWNlJyk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdFbW9qaXMobGFzdEl0ZW0ueCwgbGFzdEl0ZW0ueSwgWydcdTI3MjgnLCAnXHVEODNDXHVERjgwJywgJ1x1MjY2QSddLCA0KTtcbiAgICAgIHRoaXMuc2hvd1NwZWVjaEJ1YmJsZShgJHtlbnRyaWVzLmxlbmd0aH1cdTUwMEJcdTMwNkVcdTMwRDFcdTMwRkNcdTMwQzRcdTMwOTJcdThGRkRcdTUyQTBcdTMwNTdcdTMwNUZcdTMwODhcdTI2NkFgLCBsYXN0SXRlbS54LCBsYXN0SXRlbS55IC0gMC4xNik7XG4gICAgICB0aGlzLmVtaXRTdGF0ZUNoYW5nZSgpO1xuICAgIH1cbiAgICByZXR1cm4gZW50cmllcy5sZW5ndGg7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcmVwbGFjZVBhcnRMYXllckltYWdlKGlkOiBzdHJpbmcsIGRhdGFVcmw6IHN0cmluZywgbmV3TGFiZWw/OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBjb25zdCBpdGVtID0gdGhpcy5pdGVtcy5maW5kKChpdCkgPT4gaXQuaWQgPT09IGlkKTtcbiAgICBpZiAoIWl0ZW0pIHJldHVybjtcblxuICAgIGlmIChpdGVtLnNsb3QgPT09ICdmYWNlJykge1xuICAgICAgYXdhaXQgdGhpcy5zZXRGYWNlRXhwcmVzc2lvbignbm9ybWFsJywgZGF0YVVybCwgbmV3TGFiZWwgfHwgaXRlbS5sYWJlbCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgaGFkSW1hZ2UgPSBCb29sZWFuKGl0ZW0uY3VzdG9tRGF0YVVybCk7XG4gICAgY29uc3QgdGV4S2V5ID0gYHBhcnRfJHtEYXRlLm5vdygpfV8ke01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDEwMDAwKX1gO1xuICAgIGF3YWl0IHRoaXMuZW5zdXJlVGV4dHVyZUxvYWRlZCh0ZXhLZXksIGRhdGFVcmwpO1xuXG4gICAgaWYgKCFoYWRJbWFnZSkge1xuICAgICAgY29uc3QgcGxhY2VtZW50ID0gdGhpcy5jb21wdXRlTGF5ZXJQbGFjZW1lbnQodGV4S2V5LCBpdGVtLmlkLCB7XG4gICAgICAgIHg6IGl0ZW0ueCxcbiAgICAgICAgeTogaXRlbS55LFxuICAgICAgICBmbGlwWDogaXRlbS5mbGlwWCxcbiAgICAgIH0pO1xuICAgICAgaXRlbS54ID0gcGxhY2VtZW50Lng7XG4gICAgICBpdGVtLnkgPSBwbGFjZW1lbnQueTtcbiAgICAgIGl0ZW0uc2NhbGUgPSBwbGFjZW1lbnQuc2NhbGU7XG4gICAgICBpdGVtLmZsaXBYID0gcGxhY2VtZW50LmZsaXBYO1xuICAgIH1cblxuICAgIGl0ZW0udGV4dHVyZUtleSA9IHRleEtleTtcbiAgICBpdGVtLmN1c3RvbURhdGFVcmwgPSBkYXRhVXJsO1xuICAgIGl0ZW0udmlzaWJsZSA9IHRydWU7XG4gICAgaWYgKG5ld0xhYmVsICYmIG5ld0xhYmVsLnRyaW0oKSkge1xuICAgICAgaXRlbS5sYWJlbCA9IG5ld0xhYmVsLnRyaW0oKS5zbGljZSgwLCAyNCk7XG4gICAgfVxuXG4gICAgY29uc3QgZW50cnkgPSB0aGlzLnNwcml0ZU1hcC5nZXQoaWQpO1xuICAgIGlmIChlbnRyeSkge1xuICAgICAgZW50cnkuc3ByaXRlLnNldFRleHR1cmUodGV4S2V5KTtcbiAgICAgIGVudHJ5LnNwcml0ZS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUsIHBpeGVsUGVyZmVjdDogdHJ1ZSwgYWxwaGFUb2xlcmFuY2U6IDggfSk7XG4gICAgICBlbnRyeS5yZWFjdFRpbWVyID0gMC4yNTtcbiAgICAgIGVudHJ5LnJlYWN0U2NhbGVCb29zdCA9IDAuMDg7XG4gICAgfVxuXG4gICAgdGhpcy5zZWxlY3RlZElkID0gaXRlbS5pZDtcbiAgICB0aGlzLnJlZnJlc2hBbGxUcmFuc2Zvcm1zKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzd2FwJyk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nRW1vamlzKGl0ZW0ueCwgaXRlbS55IC0gMC4wNCwgWydcdTI3MjgnLCAnXHUyNjZBJ10sIDIpO1xuICAgIHRoaXMuZW1pdFN0YXRlQ2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgY2xlYXJQYXJ0TGF5ZXJJbWFnZShpZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgaXRlbSA9IHRoaXMuaXRlbXMuZmluZCgoaXQpID0+IGl0LmlkID09PSBpZCk7XG4gICAgaWYgKCFpdGVtIHx8IGl0ZW0uc2xvdCAhPT0gJ3BhcnQnKSByZXR1cm47XG4gICAgaXRlbS5jdXN0b21EYXRhVXJsID0gdW5kZWZpbmVkO1xuICAgIGl0ZW0udGV4dHVyZUtleSA9ICcnO1xuICAgIHRoaXMucmVmcmVzaEFsbFRyYW5zZm9ybXMoKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5hbWVJdGVtKGlkOiBzdHJpbmcsIG5ld0xhYmVsOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBpdGVtID0gdGhpcy5pdGVtcy5maW5kKChpdCkgPT4gaXQuaWQgPT09IGlkKTtcbiAgICBjb25zdCB0cmltbWVkID0gbmV3TGFiZWwudHJpbSgpO1xuICAgIGlmICghaXRlbSB8fCAhdHJpbW1lZCkgcmV0dXJuO1xuICAgIGl0ZW0ubGFiZWwgPSB0cmltbWVkLnNsaWNlKDAsIDI0KTtcbiAgICB0aGlzLmVtaXRTdGF0ZUNoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZUl0ZW1WaXNpYmlsaXR5KGlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBjb25zdCBpdGVtID0gdGhpcy5pdGVtcy5maW5kKChpdCkgPT4gaXQuaWQgPT09IGlkKTtcbiAgICBpZiAoIWl0ZW0pIHJldHVybiB0cnVlO1xuICAgIGNvbnN0IG5leHRWaXNpYmxlID0gaXRlbS52aXNpYmxlID09PSBmYWxzZTtcbiAgICBpdGVtLnZpc2libGUgPSBuZXh0VmlzaWJsZTtcbiAgICB0aGlzLnJlZnJlc2hBbGxUcmFuc2Zvcm1zKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgIHRoaXMuZW1pdFN0YXRlQ2hhbmdlKCk7XG4gICAgcmV0dXJuIG5leHRWaXNpYmxlO1xuICB9XG5cbiAgcHVibGljIHN3YXBDaGFyYWN0ZXJMYXllck9yZGVyKGlkOiBzdHJpbmcsIGRpcjogJ3VwJyB8ICdkb3duJyk6IHZvaWQge1xuICAgIGNvbnN0IHNvcnRlZCA9IHRoaXMuaXRlbXMuZmlsdGVyKChpdCkgPT4gdGhpcy5pc0NoYXJhY3Rlckl0ZW0oaXQpKS5zb3J0KChhLCBiKSA9PiBhLmRlcHRoIC0gYi5kZXB0aCk7XG4gICAgY29uc3QgaWR4ID0gc29ydGVkLmZpbmRJbmRleCgoaXQpID0+IGl0LmlkID09PSBpZCk7XG4gICAgaWYgKGlkeCA9PT0gLTEpIHJldHVybjtcblxuICAgIGNvbnN0IHRhcmdldElkeCA9IGRpciA9PT0gJ3VwJyA/IGlkeCArIDEgOiBpZHggLSAxO1xuICAgIGlmICh0YXJnZXRJZHggPCAwIHx8IHRhcmdldElkeCA+PSBzb3J0ZWQubGVuZ3RoKSByZXR1cm47XG5cbiAgICBjb25zdCBkZXB0aHMgPSBzb3J0ZWQubWFwKChpdCkgPT4gaXQuZGVwdGgpO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDwgZGVwdGhzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoZGVwdGhzW2ldIDw9IGRlcHRoc1tpIC0gMV0pIHtcbiAgICAgICAgZGVwdGhzW2ldID0gZGVwdGhzW2kgLSAxXSArIDE7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgdG1wID0gc29ydGVkW2lkeF07XG4gICAgc29ydGVkW2lkeF0gPSBzb3J0ZWRbdGFyZ2V0SWR4XTtcbiAgICBzb3J0ZWRbdGFyZ2V0SWR4XSA9IHRtcDtcblxuICAgIHNvcnRlZC5mb3JFYWNoKChpdCwgaSkgPT4ge1xuICAgICAgaXQuZGVwdGggPSBkZXB0aHNbaV07XG4gICAgICBjb25zdCBlbnRyeSA9IHRoaXMuc3ByaXRlTWFwLmdldChpdC5pZCk7XG4gICAgICBpZiAoZW50cnkpIGVudHJ5LnNwcml0ZS5zZXREZXB0aChpdC5kZXB0aCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBudWRnZUl0ZW0oaWQ6IHN0cmluZywgZHg6IG51bWJlciwgZHk6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGl0ZW0gPSB0aGlzLml0ZW1zLmZpbmQoKGl0KSA9PiBpdC5pZCA9PT0gaWQpO1xuICAgIGlmICghaXRlbSkgcmV0dXJuO1xuICAgIGl0ZW0ueCA9IFBoYXNlci5NYXRoLkNsYW1wKGl0ZW0ueCArIGR4LCAwLjA2LCAwLjk0KTtcbiAgICBpdGVtLnkgPSBQaGFzZXIuTWF0aC5DbGFtcChpdGVtLnkgKyBkeSwgMC4xMiwgMC45Mik7XG4gICAgdGhpcy5yZWZyZXNoQWxsVHJhbnNmb3JtcygpO1xuICAgIHRoaXMuZW1pdFN0YXRlQ2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgYWxpZ25QYXJ0VG9BbmNob3IoaWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGl0ZW0gPSB0aGlzLml0ZW1zLmZpbmQoKGl0KSA9PiBpdC5pZCA9PT0gaWQpO1xuICAgIGNvbnN0IGFuY2hvciA9IHRoaXMuZ2V0Q2hhcmFjdGVyQW5jaG9ySXRlbSgpO1xuICAgIGlmICghaXRlbSB8fCAhYW5jaG9yIHx8IGl0ZW0uaWQgPT09IGFuY2hvci5pZCkgcmV0dXJuO1xuXG4gICAgaXRlbS54ID0gYW5jaG9yLng7XG4gICAgaXRlbS55ID0gYW5jaG9yLnk7XG4gICAgaXRlbS5mbGlwWCA9IGFuY2hvci5mbGlwWDtcblxuICAgIGNvbnN0IGl0ZW1EaW0gPSB0aGlzLmdldEl0ZW1Tb3VyY2VEaW1lbnNpb25zKGl0ZW0pO1xuICAgIGNvbnN0IGFuY2hvckRpbSA9IHRoaXMuZ2V0SXRlbVNvdXJjZURpbWVuc2lvbnMoYW5jaG9yKTtcbiAgICBpZiAoXG4gICAgICBpdGVtRGltLndpZHRoID4gMCAmJlxuICAgICAgYW5jaG9yRGltLndpZHRoID4gMCAmJlxuICAgICAgTWF0aC5hYnMoaXRlbURpbS53aWR0aCAtIGFuY2hvckRpbS53aWR0aCkgPD0gOCAmJlxuICAgICAgTWF0aC5hYnMoaXRlbURpbS5oZWlnaHQgLSBhbmNob3JEaW0uaGVpZ2h0KSA8PSA4XG4gICAgKSB7XG4gICAgICBpdGVtLnNjYWxlID0gYW5jaG9yLnNjYWxlO1xuICAgIH1cblxuICAgIHRoaXMucmVmcmVzaEFsbFRyYW5zZm9ybXMoKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N3YXAnKTtcbiAgICB0aGlzLmVtaXRTdGF0ZUNoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIHNjYWxlQ2hhcmFjdGVyR3JvdXAobmV3U2NhbGU6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGFuY2hvciA9IHRoaXMuZ2V0Q2hhcmFjdGVyQW5jaG9ySXRlbSgpO1xuICAgIGlmICghYW5jaG9yKSByZXR1cm47XG4gICAgY29uc3Qgb2xkU2NhbGUgPSBhbmNob3Iuc2NhbGUgfHwgMC40O1xuICAgIGNvbnN0IGNsYW1wZWQgPSBQaGFzZXIuTWF0aC5DbGFtcChuZXdTY2FsZSwgMC4xMiwgMS44KTtcbiAgICBjb25zdCByYXRpbyA9IG9sZFNjYWxlID4gMCA/IGNsYW1wZWQgLyBvbGRTY2FsZSA6IDE7XG4gICAgYW5jaG9yLnNjYWxlID0gY2xhbXBlZDtcbiAgICBmb3IgKGNvbnN0IG90aGVyIG9mIHRoaXMuaXRlbXMpIHtcbiAgICAgIGlmIChvdGhlci5pZCAhPT0gYW5jaG9yLmlkICYmIG90aGVyLmdyb3VwVGFnID09PSAnY2hhcmFjdGVyJykge1xuICAgICAgICBvdGhlci5zY2FsZSA9IE51bWJlcihQaGFzZXIuTWF0aC5DbGFtcChvdGhlci5zY2FsZSAqIHJhdGlvLCAwLjEsIDIuMCkudG9GaXhlZCgzKSk7XG4gICAgICAgIG90aGVyLnggPSBQaGFzZXIuTWF0aC5DbGFtcChhbmNob3IueCArIChvdGhlci54IC0gYW5jaG9yLngpICogcmF0aW8sIDAuMDgsIDAuOTIpO1xuICAgICAgICBvdGhlci55ID0gUGhhc2VyLk1hdGguQ2xhbXAoYW5jaG9yLnkgKyAob3RoZXIueSAtIGFuY2hvci55KSAqIHJhdGlvLCAwLjEyLCAwLjkyKTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5yZWZyZXNoQWxsVHJhbnNmb3JtcygpO1xuICAgIHRoaXMuZW1pdFN0YXRlQ2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgaXNDaGFyYWN0ZXJXYWxraW5nKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGJvZHkgPSB0aGlzLmdldENoYXJhY3RlckFuY2hvckl0ZW0oKTtcbiAgICBpZiAoYm9keSkge1xuICAgICAgY29uc3QgZW50cnkgPSB0aGlzLnNwcml0ZU1hcC5nZXQoYm9keS5pZCk7XG4gICAgICBpZiAoZW50cnkpIHJldHVybiBlbnRyeS5pc1dhbmRlcmluZ01vdmU7XG4gICAgfVxuICAgIGZvciAoY29uc3QgZW50cnkgb2YgdGhpcy5zcHJpdGVNYXAudmFsdWVzKCkpIHtcbiAgICAgIGlmIChlbnRyeS5kYXRhLmdyb3VwVGFnID09PSAnY2hhcmFjdGVyJyAmJiBlbnRyeS5pc1dhbmRlcmluZ01vdmUpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRDaGFyYWN0ZXJXYWxrRmxpcCgpOiBib29sZWFuIHtcbiAgICBjb25zdCBib2R5ID0gdGhpcy5nZXRDaGFyYWN0ZXJBbmNob3JJdGVtKCk7XG4gICAgaWYgKGJvZHkpIHtcbiAgICAgIGNvbnN0IGVudHJ5ID0gdGhpcy5zcHJpdGVNYXAuZ2V0KGJvZHkuaWQpO1xuICAgICAgaWYgKGVudHJ5KSByZXR1cm4gZW50cnkud2Fsa0ZsaXA7XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHByaXZhdGUgaXNDaGFyYWN0ZXJJdGVtKGl0ZW06IFJvb21JdGVtRGF0YSk6IGJvb2xlYW4ge1xuICAgIHJldHVybiAoXG4gICAgICBpdGVtLmdyb3VwVGFnID09PSAnY2hhcmFjdGVyJyB8fFxuICAgICAgaXRlbS5zbG90ID09PSAnYm9keScgfHxcbiAgICAgIGl0ZW0uc2xvdCA9PT0gJ2ZhY2UnIHx8XG4gICAgICBpdGVtLnNsb3QgPT09ICdleWVzJyB8fFxuICAgICAgaXRlbS5zbG90ID09PSAnaGFpcicgfHxcbiAgICAgIGl0ZW0uc2xvdCA9PT0gJ2FjY2Vzc29yeScgfHxcbiAgICAgIGl0ZW0uc2xvdCA9PT0gJ3BhcnQnXG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRDaGFyYWN0ZXJFeWVzSXRlbSgpOiBSb29tSXRlbURhdGEgfCBudWxsIHtcbiAgICByZXR1cm4gKFxuICAgICAgdGhpcy5pdGVtcy5maW5kKChpdCkgPT4gaXQuZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInICYmIGl0LnNsb3QgPT09ICdleWVzJykgPz9cbiAgICAgIHRoaXMuaXRlbXMuZmluZCgoaXQpID0+IGl0LnNsb3QgPT09ICdleWVzJykgPz9cbiAgICAgIG51bGxcbiAgICApO1xuICB9XG5cbiAgcHVibGljIGdldEFjdGl2ZUV5ZVRleHR1cmUoKTogc3RyaW5nIHwgbnVsbCB7XG4gICAgY29uc3QgZXllcyA9IHRoaXMuZ2V0Q2hhcmFjdGVyRXllc0l0ZW0oKTtcbiAgICBpZiAoIWV5ZXMpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGVudHJ5ID0gdGhpcy5zcHJpdGVNYXAuZ2V0KGV5ZXMuaWQpO1xuICAgIHJldHVybiBlbnRyeT8uc3ByaXRlLnRleHR1cmU/LmtleSA/PyBleWVzLnRleHR1cmVLZXk7XG4gIH1cblxuICBwdWJsaWMgZ2V0QWN0aXZlRmFjZVRleHR1cmUoKTogc3RyaW5nIHwgbnVsbCB7XG4gICAgY29uc3QgZmFjZSA9IHRoaXMuZ2V0RmFjZUxheWVySXRlbSgpO1xuICAgIGlmICghZmFjZSkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgZW50cnkgPSB0aGlzLnNwcml0ZU1hcC5nZXQoZmFjZS5pZCk7XG4gICAgaWYgKCFlbnRyeSkgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIGVudHJ5LnNwcml0ZS52aXNpYmxlID8gZW50cnkuc3ByaXRlLnRleHR1cmU/LmtleSA/PyBudWxsIDogbnVsbDtcbiAgfVxuXG4gIHByaXZhdGUgcGF1c2VDaGFyYWN0ZXJXYW5kZXJCcmllZmx5KHNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGJvZHkgPSB0aGlzLmdldENoYXJhY3RlckFuY2hvckl0ZW0oKTtcbiAgICBpZiAoYm9keSkge1xuICAgICAgY29uc3QgZW50cnkgPSB0aGlzLnNwcml0ZU1hcC5nZXQoYm9keS5pZCk7XG4gICAgICBpZiAoZW50cnkgJiYgZW50cnkuZGF0YS5tb3Rpb24udHlwZSA9PT0gJ3dhbmRlcicpIHtcbiAgICAgICAgZW50cnkud2FuZGVyUGF1c2VUaW1lciA9IE1hdGgubWF4KGVudHJ5LndhbmRlclBhdXNlVGltZXIsIHNlY29uZHMpO1xuICAgICAgICBlbnRyeS5pc1dhbmRlcmluZ01vdmUgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG4gICAgZm9yIChjb25zdCBlbnRyeSBvZiB0aGlzLnNwcml0ZU1hcC52YWx1ZXMoKSkge1xuICAgICAgaWYgKGVudHJ5LmRhdGEuZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInICYmIGVudHJ5LmRhdGEubW90aW9uLnR5cGUgPT09ICd3YW5kZXInKSB7XG4gICAgICAgIGVudHJ5LndhbmRlclBhdXNlVGltZXIgPSBNYXRoLm1heChlbnRyeS53YW5kZXJQYXVzZVRpbWVyLCBzZWNvbmRzKTtcbiAgICAgICAgZW50cnkuaXNXYW5kZXJpbmdNb3ZlID0gZmFsc2U7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZXNvbHZlUHJlc2V0RXllVGV4dHVyZShiYXNlS2V5OiBzdHJpbmcsIHN0YXRlOiBBY3RpdmVFeHByZXNzaW9uU3RhdGUpOiBzdHJpbmcge1xuICAgIGlmIChzdGF0ZSA9PT0gJ2hhcHB5JyB8fCBzdGF0ZSA9PT0gJ2VhdCcpIHtcbiAgICAgIHJldHVybiBiYXNlS2V5ID09PSAnZXllc193aW5rJyA/ICdleWVzX2NhdCcgOiAnZXllc193aW5rJztcbiAgICB9XG4gICAgaWYgKHN0YXRlID09PSAndGFwJykge1xuICAgICAgcmV0dXJuIGJhc2VLZXkgPT09ICdleWVzX2NhdCcgPyAnZXllc193aW5rJyA6ICdleWVzX2NhdCc7XG4gICAgfVxuICAgIHJldHVybiBiYXNlS2V5O1xuICB9XG5cbiAgcHJpdmF0ZSBnZXREZXNpcmVkQ2hhcmFjdGVyU3RhdGUoKTogQWN0aXZlRXhwcmVzc2lvblN0YXRlIHwgbnVsbCB7XG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ3Bob3RvJyAmJiB0aGlzLnBob3RvRXhwcmVzc2lvbk92ZXJyaWRlKSB7XG4gICAgICByZXR1cm4gdGhpcy5waG90b0V4cHJlc3Npb25PdmVycmlkZTtcbiAgICB9XG4gICAgaWYgKHRoaXMuYWN0aXZlRXhwcmVzc2lvbiAmJiB0aGlzLmFjdGl2ZUV4cHJlc3Npb25UaW1lciA+IDApIHtcbiAgICAgIHJldHVybiB0aGlzLmFjdGl2ZUV4cHJlc3Npb247XG4gICAgfVxuICAgIGlmICh0aGlzLmlzQ2hhcmFjdGVyV2Fsa2luZygpKSB7XG4gICAgICByZXR1cm4gJ3dhbGsnO1xuICAgIH1cbiAgICByZXR1cm4gJ25vcm1hbCc7XG4gIH1cblxuICBwdWJsaWMgZ2V0RGVzaXJlZEV4cHJlc3Npb24oZmFjZUl0ZW06IFJvb21JdGVtRGF0YSk6IEV4cHJlc3Npb25UeXBlIHwgbnVsbCB7XG4gICAgY29uc3QgZXhwcnMgPSBmYWNlSXRlbS5leHByZXNzaW9ucztcbiAgICBpZiAoIWV4cHJzKSB7XG4gICAgICByZXR1cm4gZmFjZUl0ZW0uY3VzdG9tRGF0YVVybCA/ICdub3JtYWwnIDogbnVsbDtcbiAgICB9XG4gICAgaWYgKHRoaXMubW9kZSA9PT0gJ3Bob3RvJyAmJiB0aGlzLnBob3RvRXhwcmVzc2lvbk92ZXJyaWRlKSB7XG4gICAgICBpZiAoZXhwcnNbdGhpcy5waG90b0V4cHJlc3Npb25PdmVycmlkZV0pIHJldHVybiB0aGlzLnBob3RvRXhwcmVzc2lvbk92ZXJyaWRlO1xuICAgIH1cbiAgICBpZiAodGhpcy5hY3RpdmVFeHByZXNzaW9uICYmIHRoaXMuYWN0aXZlRXhwcmVzc2lvblRpbWVyID4gMCkge1xuICAgICAgaWYgKHRoaXMuYWN0aXZlRXhwcmVzc2lvbiA9PT0gJ3RhcCcpIHtcbiAgICAgICAgaWYgKGV4cHJzLmhhcHB5KSByZXR1cm4gJ2hhcHB5JztcbiAgICAgICAgaWYgKGV4cHJzLmVhdCkgcmV0dXJuICdlYXQnO1xuICAgICAgICBpZiAoZXhwcnMud2FsaykgcmV0dXJuICd3YWxrJztcbiAgICAgICAgaWYgKGV4cHJzLm5vcm1hbCkgcmV0dXJuICdub3JtYWwnO1xuICAgICAgfSBlbHNlIGlmIChleHByc1t0aGlzLmFjdGl2ZUV4cHJlc3Npb25dKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmFjdGl2ZUV4cHJlc3Npb247XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuYWN0aXZlRXhwcmVzc2lvbiA9PT0gJ2VhdCcgJiYgZXhwcnMuaGFwcHkpIHtcbiAgICAgICAgcmV0dXJuICdoYXBweSc7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuYWN0aXZlRXhwcmVzc2lvbiA9PT0gJ2hhcHB5JyAmJiBleHBycy5lYXQpIHtcbiAgICAgICAgcmV0dXJuICdlYXQnO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy5pc0NoYXJhY3RlcldhbGtpbmcoKSAmJiBleHBycy53YWxrKSB7XG4gICAgICByZXR1cm4gJ3dhbGsnO1xuICAgIH1cbiAgICBpZiAoZXhwcnMubm9ybWFsKSB7XG4gICAgICByZXR1cm4gJ25vcm1hbCc7XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHVibGljIGdldEN1cnJlbnRFeHByZXNzaW9uKCk6IEV4cHJlc3Npb25UeXBlIHwgJ25vbmUnIHtcbiAgICBjb25zdCBmYWNlID0gdGhpcy5nZXRGYWNlTGF5ZXJJdGVtKCk7XG4gICAgaWYgKGZhY2UpIHtcbiAgICAgIHJldHVybiB0aGlzLmdldERlc2lyZWRFeHByZXNzaW9uKGZhY2UpID8/ICdub25lJztcbiAgICB9XG4gICAgY29uc3QgZXllcyA9IHRoaXMuZ2V0Q2hhcmFjdGVyRXllc0l0ZW0oKTtcbiAgICBjb25zdCBib2R5ID0gdGhpcy5nZXRDaGFyYWN0ZXJBbmNob3JJdGVtKCk7XG4gICAgaWYgKCFleWVzICYmICFib2R5KSByZXR1cm4gJ25vbmUnO1xuXG4gICAgY29uc3Qgc3RhdGUgPSB0aGlzLmdldERlc2lyZWRDaGFyYWN0ZXJTdGF0ZSgpO1xuICAgIGlmICghc3RhdGUpIHJldHVybiAnbm9uZSc7XG4gICAgcmV0dXJuIHN0YXRlID09PSAndGFwJyA/ICdoYXBweScgOiBzdGF0ZTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRQaG90b0V4cHJlc3Npb24oKTogRXhwcmVzc2lvblR5cGUgfCBudWxsIHtcbiAgICByZXR1cm4gdGhpcy5waG90b0V4cHJlc3Npb25PdmVycmlkZTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQaG90b0V4cHJlc3Npb24oZXhwcjogRXhwcmVzc2lvblR5cGUgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy5waG90b0V4cHJlc3Npb25PdmVycmlkZSA9IGV4cHI7XG4gICAgdGhpcy5yZWZyZXNoQWxsVHJhbnNmb3JtcygpO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc3dhcCcpO1xuICAgIHRoaXMuZW1pdFN0YXRlQ2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlckV4cHJlc3Npb25QcmV2aWV3KGV4cHI6IEV4cHJlc3Npb25UeXBlLCBkdXJhdGlvbiA9IDEuNik6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlRXhwcmVzc2lvbiA9IGV4cHI7XG4gICAgdGhpcy5hY3RpdmVFeHByZXNzaW9uVGltZXIgPSBkdXJhdGlvbjtcbiAgICB0aGlzLnJlZnJlc2hBbGxUcmFuc2Zvcm1zKCk7XG4gICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVDaGFyYWN0ZXJXYW5kZXIoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgdGFyZ2V0ID0gdGhpcy5nZXRDaGFyYWN0ZXJBbmNob3JJdGVtKCkgPz8gdGhpcy5nZXRGYWNlTGF5ZXJJdGVtKCk7XG4gICAgaWYgKCF0YXJnZXQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBpc05vd1dhbmRlciA9IHRhcmdldC5tb3Rpb24udHlwZSAhPT0gJ3dhbmRlcic7XG4gICAgaWYgKGlzTm93V2FuZGVyKSB7XG4gICAgICB0YXJnZXQubW90aW9uID0ge1xuICAgICAgICAuLi50YXJnZXQubW90aW9uLFxuICAgICAgICB0eXBlOiAnd2FuZGVyJyxcbiAgICAgICAgcmFuZ2U6IE1hdGgubWF4KDEwLCB0YXJnZXQubW90aW9uLnJhbmdlIHx8IDEwKSxcbiAgICAgIH07XG4gICAgICBjb25zdCBlbnRyeSA9IHRoaXMuc3ByaXRlTWFwLmdldCh0YXJnZXQuaWQpO1xuICAgICAgaWYgKGVudHJ5KSB7XG4gICAgICAgIGNvbnN0IG5leHQgPSB0aGlzLnBpY2tXYW5kZXJUYXJnZXQodGFyZ2V0LngsIHRhcmdldC55LCB0YXJnZXQubW90aW9uLnJhbmdlKTtcbiAgICAgICAgZW50cnkud2FuZGVyVGFyZ2V0WCA9IG5leHQueDtcbiAgICAgICAgZW50cnkud2FuZGVyVGFyZ2V0WSA9IG5leHQueTtcbiAgICAgICAgZW50cnkud2FuZGVyUGF1c2VUaW1lciA9IDA7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRhcmdldC5tb3Rpb24gPSB7XG4gICAgICAgIC4uLnRhcmdldC5tb3Rpb24sXG4gICAgICAgIHR5cGU6ICdib2InLFxuICAgICAgICByYW5nZTogTWF0aC5taW4oOCwgdGFyZ2V0Lm1vdGlvbi5yYW5nZSB8fCA0KSxcbiAgICAgIH07XG4gICAgICBjb25zdCBlbnRyeSA9IHRoaXMuc3ByaXRlTWFwLmdldCh0YXJnZXQuaWQpO1xuICAgICAgaWYgKGVudHJ5KSB7XG4gICAgICAgIGVudHJ5LmlzV2FuZGVyaW5nTW92ZSA9IGZhbHNlO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgdGhpcy5yZWZyZXNoQWxsVHJhbnNmb3JtcygpO1xuICAgIHRoaXMuZW1pdFN0YXRlQ2hhbmdlKCk7XG4gICAgcmV0dXJuIGlzTm93V2FuZGVyO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHNldEZhY2VFeHByZXNzaW9uKGV4cHJUeXBlOiBFeHByZXNzaW9uVHlwZSwgZGF0YVVybDogc3RyaW5nLCBsYWJlbD86IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IHRleEtleSA9IGBmYWNlXyR7ZXhwclR5cGV9XyR7RGF0ZS5ub3coKX1fJHtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAxMDAwKX1gO1xuICAgIGF3YWl0IHRoaXMuZW5zdXJlVGV4dHVyZUxvYWRlZCh0ZXhLZXksIGRhdGFVcmwpO1xuXG4gICAgbGV0IGZhY2VJdGVtID0gdGhpcy5nZXRGYWNlTGF5ZXJJdGVtKCk7XG4gICAgY29uc3QgYW5jaG9yID0gdGhpcy5nZXRDaGFyYWN0ZXJBbmNob3JJdGVtKCk7XG5cbiAgICBpZiAoIWZhY2VJdGVtKSB7XG4gICAgICAvLyBSZW1vdmUgbm9uLWN1c3RvbSBwcmVzZXQgZXllcyBzbyB0aGV5IGRvbid0IG92ZXJsYXAgYSBmdWxsLWZhY2UgUE5HIG92ZXJsYXlcbiAgICAgIGNvbnN0IHByZXNldEV5ZXMgPSB0aGlzLml0ZW1zLmZpbHRlcigoaXQpID0+IGl0LnNsb3QgPT09ICdleWVzJyAmJiAhaXQuY3VzdG9tRGF0YVVybCk7XG4gICAgICBmb3IgKGNvbnN0IG9sZCBvZiBwcmVzZXRFeWVzKSB7XG4gICAgICAgIGNvbnN0IG9sZEVudHJ5ID0gdGhpcy5zcHJpdGVNYXAuZ2V0KG9sZC5pZCk7XG4gICAgICAgIGlmIChvbGRFbnRyeSkge1xuICAgICAgICAgIG9sZEVudHJ5LnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgICAgdGhpcy5zcHJpdGVNYXAuZGVsZXRlKG9sZC5pZCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChwcmVzZXRFeWVzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3Qgcm1TZXQgPSBuZXcgU2V0KHByZXNldEV5ZXMubWFwKChlKSA9PiBlLmlkKSk7XG4gICAgICAgIHRoaXMuaXRlbXMgPSB0aGlzLml0ZW1zLmZpbHRlcigoaXQpID0+ICFybVNldC5oYXMoaXQuaWQpKTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgZmFjZUltZyA9IHRoaXMudGV4dHVyZXMuZ2V0KHRleEtleSkuZ2V0U291cmNlSW1hZ2UoKSBhcyBIVE1MSW1hZ2VFbGVtZW50IHwgSFRNTENhbnZhc0VsZW1lbnQ7XG4gICAgICBjb25zdCBmdyA9IGZhY2VJbWc/LndpZHRoIHx8IDI1NjtcbiAgICAgIGNvbnN0IGZoID0gZmFjZUltZz8uaGVpZ2h0IHx8IDI1NjtcblxuICAgICAgbGV0IHggPSAwLjQ0O1xuICAgICAgbGV0IHkgPSAwLjU0O1xuICAgICAgbGV0IHNjYWxlID0gTnVtYmVyKFBoYXNlci5NYXRoLkNsYW1wKDE4MCAvIE1hdGgubWF4KGZ3LCBmaCksIDAuMTgsIDAuODUpLnRvRml4ZWQoMikpO1xuICAgICAgbGV0IGRlcHRoID0gdGhpcy5pdGVtcy5yZWR1Y2UoKG0sIGl0KSA9PiBNYXRoLm1heChtLCBpdC5kZXB0aCksIDIwKSArIDI7XG4gICAgICBsZXQgZmxpcFggPSBmYWxzZTtcblxuICAgICAgaWYgKGFuY2hvcikge1xuICAgICAgICBjb25zdCBhbmNob3JEaW0gPSB0aGlzLmdldEl0ZW1Tb3VyY2VEaW1lbnNpb25zKGFuY2hvcik7XG4gICAgICAgIGNvbnN0IHNhbWVDYW52YXMgPVxuICAgICAgICAgIGFuY2hvckRpbS53aWR0aCA+IDAgJiZcbiAgICAgICAgICBhbmNob3JEaW0uaGVpZ2h0ID4gMCAmJlxuICAgICAgICAgIE1hdGguYWJzKGZ3IC0gYW5jaG9yRGltLndpZHRoKSA8PSA4ICYmXG4gICAgICAgICAgTWF0aC5hYnMoZmggLSBhbmNob3JEaW0uaGVpZ2h0KSA8PSA4O1xuXG4gICAgICAgIGlmIChzYW1lQ2FudmFzKSB7XG4gICAgICAgICAgeCA9IGFuY2hvci54O1xuICAgICAgICAgIHkgPSBhbmNob3IueTtcbiAgICAgICAgICBzY2FsZSA9IGFuY2hvci5zY2FsZTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB4ID0gYW5jaG9yLng7XG4gICAgICAgICAgY29uc3Qgb2Zmc2V0WSA9IGFuY2hvci5jdXN0b21EYXRhVXJsID8gLTAuMDQ1IDogLTAuMDA4O1xuICAgICAgICAgIHkgPSBNYXRoLm1heCgwLjE2LCBhbmNob3IueSArIG9mZnNldFkpO1xuICAgICAgICAgIHNjYWxlID0gTnVtYmVyKFBoYXNlci5NYXRoLkNsYW1wKDE0MCAvIE1hdGgubWF4KGZ3LCBmaCksIDAuMTYsIDAuODUpLnRvRml4ZWQoMikpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGhhc0N1c3RvbVBhcnRzID0gdGhpcy5pdGVtcy5zb21lKChpdCkgPT4gaXQuc2xvdCA9PT0gJ3BhcnQnKTtcbiAgICAgICAgY29uc3QgbWF4Q2hhckRlcHRoID0gdGhpcy5pdGVtc1xuICAgICAgICAgIC5maWx0ZXIoKGl0KSA9PiB0aGlzLmlzQ2hhcmFjdGVySXRlbShpdCkpXG4gICAgICAgICAgLnJlZHVjZSgobSwgaXQpID0+IE1hdGgubWF4KG0sIGl0LmRlcHRoKSwgYW5jaG9yLmRlcHRoKTtcbiAgICAgICAgZGVwdGggPSBoYXNDdXN0b21QYXJ0cyA/IG1heENoYXJEZXB0aCArIDIgOiBhbmNob3IuZGVwdGggKyAxO1xuICAgICAgICBmbGlwWCA9IGFuY2hvci5mbGlwWDtcbiAgICAgIH1cblxuICAgICAgZmFjZUl0ZW0gPSB7XG4gICAgICAgIGlkOiBgY2hhci1mYWNlLSR7RGF0ZS5ub3coKX0tJHtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAxMDAwKX1gLFxuICAgICAgICBsYWJlbDogJ1x1OTg1NFx1RkYwOFx1NjExRlx1NjBDNVx1NURFRVx1NTIwNlx1RkYwOScsXG4gICAgICAgIHNsb3Q6ICdmYWNlJyxcbiAgICAgICAgdGV4dHVyZUtleTogdGV4S2V5LFxuICAgICAgICBjdXN0b21EYXRhVXJsOiBleHByVHlwZSA9PT0gJ25vcm1hbCcgPyBkYXRhVXJsIDogdW5kZWZpbmVkLFxuICAgICAgICB2aXNpYmxlOiB0cnVlLFxuICAgICAgICB4LFxuICAgICAgICB5LFxuICAgICAgICBkZXB0aCxcbiAgICAgICAgc2NhbGUsXG4gICAgICAgIGZsaXBYLFxuICAgICAgICBncm91cFRhZzogJ2NoYXJhY3RlcicsXG4gICAgICAgIG1vdGlvbjogeyB0eXBlOiAnbm9uZScsIHNwZWVkOiAxLjAsIHJhbmdlOiA0IH0sXG4gICAgICAgIGNhcmU6IHsgcGV0dGFibGU6IHRydWUsIGZlZWRhYmxlOiB0cnVlLCBpc0Zvb2Q6IGZhbHNlIH0sXG4gICAgICAgIGV4cHJlc3Npb25zOiB7XG4gICAgICAgICAgW2V4cHJUeXBlXTogeyB0ZXh0dXJlS2V5OiB0ZXhLZXksIGN1c3RvbURhdGFVcmw6IGRhdGFVcmwsIGxhYmVsOiBsYWJlbCB8fCBleHByVHlwZSB9LFxuICAgICAgICB9LFxuICAgICAgfTtcblxuICAgICAgdGhpcy5pdGVtcy5wdXNoKGZhY2VJdGVtKTtcbiAgICAgIHRoaXMuY3JlYXRlU3ByaXRlRW50cnkoZmFjZUl0ZW0sIDApO1xuICAgIH0gZWxzZSB7XG4gICAgICBmYWNlSXRlbS5leHByZXNzaW9ucyA9IHtcbiAgICAgICAgLi4uKGZhY2VJdGVtLmV4cHJlc3Npb25zIHx8IHt9KSxcbiAgICAgICAgW2V4cHJUeXBlXTogeyB0ZXh0dXJlS2V5OiB0ZXhLZXksIGN1c3RvbURhdGFVcmw6IGRhdGFVcmwsIGxhYmVsOiBsYWJlbCB8fCBleHByVHlwZSB9LFxuICAgICAgfTtcbiAgICAgIGlmIChleHByVHlwZSA9PT0gJ25vcm1hbCcpIHtcbiAgICAgICAgZmFjZUl0ZW0udGV4dHVyZUtleSA9IHRleEtleTtcbiAgICAgICAgZmFjZUl0ZW0uY3VzdG9tRGF0YVVybCA9IGRhdGFVcmw7XG4gICAgICB9XG4gICAgICBmYWNlSXRlbS52aXNpYmxlID0gdHJ1ZTtcbiAgICB9XG5cbiAgICAvLyBJZiB1c2VyIHVwbG9hZGVkIGEgd2Fsa2luZyBleHByZXNzaW9uIGFuZCBjaGFyYWN0ZXIgYW5jaG9yIGlzIG9uIGRlZmF1bHQgYm9iL25vbmUsIHN0YXJ0IHdhbmRlcmluZyBzbyB0aGV5IHNlZSBpdCBpbW1lZGlhdGVseVxuICAgIGlmIChleHByVHlwZSA9PT0gJ3dhbGsnICYmIGFuY2hvciAmJiAoYW5jaG9yLm1vdGlvbi50eXBlID09PSAnYm9iJyB8fCBhbmNob3IubW90aW9uLnR5cGUgPT09ICdub25lJykpIHtcbiAgICAgIGFuY2hvci5tb3Rpb24gPSB7IC4uLmFuY2hvci5tb3Rpb24sIHR5cGU6ICd3YW5kZXInLCByYW5nZTogTWF0aC5tYXgoMTAsIGFuY2hvci5tb3Rpb24ucmFuZ2UgfHwgMTApIH07XG4gICAgICBjb25zdCBhbmNob3JFbnRyeSA9IHRoaXMuc3ByaXRlTWFwLmdldChhbmNob3IuaWQpO1xuICAgICAgaWYgKGFuY2hvckVudHJ5KSB7XG4gICAgICAgIGNvbnN0IG5leHQgPSB0aGlzLnBpY2tXYW5kZXJUYXJnZXQoYW5jaG9yLngsIGFuY2hvci55LCBhbmNob3IubW90aW9uLnJhbmdlKTtcbiAgICAgICAgYW5jaG9yRW50cnkud2FuZGVyVGFyZ2V0WCA9IG5leHQueDtcbiAgICAgICAgYW5jaG9yRW50cnkud2FuZGVyVGFyZ2V0WSA9IG5leHQueTtcbiAgICAgICAgYW5jaG9yRW50cnkud2FuZGVyUGF1c2VUaW1lciA9IDA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5hY3RpdmVFeHByZXNzaW9uID0gZXhwclR5cGU7XG4gICAgdGhpcy5hY3RpdmVFeHByZXNzaW9uVGltZXIgPSAxLjY7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwbGFjZScpO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ0Vtb2ppcyhmYWNlSXRlbS54LCBmYWNlSXRlbS55IC0gMC4wNSwgWydcdTI3MjgnLCAnXHVEODNEXHVERTBBJywgJ1x1RDgzRFx1REM5NiddLCAzKTtcbiAgICB0aGlzLnJlZnJlc2hBbGxUcmFuc2Zvcm1zKCk7XG4gICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBjbGVhckZhY2VFeHByZXNzaW9uKGV4cHJUeXBlOiBFeHByZXNzaW9uVHlwZSk6IHZvaWQge1xuICAgIGNvbnN0IGZhY2VJdGVtID0gdGhpcy5nZXRGYWNlTGF5ZXJJdGVtKCk7XG4gICAgaWYgKCFmYWNlSXRlbSB8fCAhZmFjZUl0ZW0uZXhwcmVzc2lvbnMpIHJldHVybjtcbiAgICBkZWxldGUgZmFjZUl0ZW0uZXhwcmVzc2lvbnNbZXhwclR5cGVdO1xuICAgIGlmIChleHByVHlwZSA9PT0gJ25vcm1hbCcpIHtcbiAgICAgIGZhY2VJdGVtLmN1c3RvbURhdGFVcmwgPSB1bmRlZmluZWQ7XG4gICAgfVxuXG4gICAgY29uc3QgcmVtYWluaW5nID0gT2JqZWN0LnZhbHVlcyhmYWNlSXRlbS5leHByZXNzaW9ucykuZmlsdGVyKEJvb2xlYW4pO1xuICAgIGlmIChyZW1haW5pbmcubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLmRlbGV0ZUl0ZW0oZmFjZUl0ZW0uaWQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmFjdGl2ZUV4cHJlc3Npb24gPT09IGV4cHJUeXBlKSB7XG4gICAgICB0aGlzLmFjdGl2ZUV4cHJlc3Npb24gPSBudWxsO1xuICAgICAgdGhpcy5hY3RpdmVFeHByZXNzaW9uVGltZXIgPSAwO1xuICAgIH1cbiAgICBpZiAodGhpcy5waG90b0V4cHJlc3Npb25PdmVycmlkZSA9PT0gZXhwclR5cGUpIHtcbiAgICAgIHRoaXMucGhvdG9FeHByZXNzaW9uT3ZlcnJpZGUgPSBudWxsO1xuICAgIH1cbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgdGhpcy5yZWZyZXNoQWxsVHJhbnNmb3JtcygpO1xuICAgIHRoaXMuZW1pdFN0YXRlQ2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgZmxpcENoYXJhY3Rlckdyb3VwKGl0ZW1JZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgaXRlbSA9IHRoaXMuaXRlbXMuZmluZCgoaXQpID0+IGl0LmlkID09PSBpdGVtSWQpO1xuICAgIGlmICghaXRlbSkgcmV0dXJuO1xuXG4gICAgaWYgKHRoaXMuc2V0dGluZ3MuZ3JvdXBNb3ZlQ2hhcmFjdGVyICYmIGl0ZW0uZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInKSB7XG4gICAgICBjb25zdCBhbmNob3IgPSB0aGlzLmdldENoYXJhY3RlckFuY2hvckl0ZW0oKTtcbiAgICAgIGNvbnN0IHBpdm90WCA9IGFuY2hvciA/IGFuY2hvci54IDogaXRlbS54O1xuICAgICAgZm9yIChjb25zdCBpdCBvZiB0aGlzLml0ZW1zKSB7XG4gICAgICAgIGlmIChpdC5ncm91cFRhZyA9PT0gJ2NoYXJhY3RlcicpIHtcbiAgICAgICAgICBpdC5mbGlwWCA9ICFpdC5mbGlwWDtcbiAgICAgICAgICBpZiAoaXQuaWQgIT09IGFuY2hvcj8uaWQpIHtcbiAgICAgICAgICAgIGl0LnggPSBQaGFzZXIuTWF0aC5DbGFtcChwaXZvdFggLSAoaXQueCAtIHBpdm90WCksIDAuMDgsIDAuOTIpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjb25zdCBlbnRyeSA9IHRoaXMuc3ByaXRlTWFwLmdldChpdC5pZCk7XG4gICAgICAgICAgaWYgKGVudHJ5KSBlbnRyeS5zcHJpdGUuc2V0RmxpcFgoaXQuZmxpcFgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGl0ZW0uZmxpcFggPSAhaXRlbS5mbGlwWDtcbiAgICAgIGNvbnN0IGVudHJ5ID0gdGhpcy5zcHJpdGVNYXAuZ2V0KGl0ZW0uaWQpO1xuICAgICAgaWYgKGVudHJ5KSBlbnRyeS5zcHJpdGUuc2V0RmxpcFgoaXRlbS5mbGlwWCk7XG4gICAgfVxuICAgIHRoaXMucmVmcmVzaEFsbFRyYW5zZm9ybXMoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZUNoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIHNjYWxlSXRlbVdpdGhHcm91cChpdGVtSWQ6IHN0cmluZywgbmV3U2NhbGU6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGl0ZW0gPSB0aGlzLml0ZW1zLmZpbmQoKGl0KSA9PiBpdC5pZCA9PT0gaXRlbUlkKTtcbiAgICBpZiAoIWl0ZW0pIHJldHVybjtcbiAgICBjb25zdCBvbGRTY2FsZSA9IGl0ZW0uc2NhbGUgfHwgMC40O1xuICAgIGNvbnN0IGNsYW1wZWQgPSBQaGFzZXIuTWF0aC5DbGFtcChuZXdTY2FsZSwgMC4xMiwgMS44KTtcbiAgICBjb25zdCByYXRpbyA9IG9sZFNjYWxlID4gMCA/IGNsYW1wZWQgLyBvbGRTY2FsZSA6IDE7XG4gICAgaXRlbS5zY2FsZSA9IGNsYW1wZWQ7XG5cbiAgICBjb25zdCBhbmNob3IgPSB0aGlzLmdldENoYXJhY3RlckFuY2hvckl0ZW0oKTtcbiAgICBpZiAodGhpcy5zZXR0aW5ncy5ncm91cE1vdmVDaGFyYWN0ZXIgJiYgaXRlbS5pZCA9PT0gYW5jaG9yPy5pZCAmJiBpdGVtLmdyb3VwVGFnID09PSAnY2hhcmFjdGVyJykge1xuICAgICAgZm9yIChjb25zdCBvdGhlciBvZiB0aGlzLml0ZW1zKSB7XG4gICAgICAgIGlmIChvdGhlci5pZCAhPT0gaXRlbS5pZCAmJiBvdGhlci5ncm91cFRhZyA9PT0gJ2NoYXJhY3RlcicpIHtcbiAgICAgICAgICBvdGhlci5zY2FsZSA9IE51bWJlcihQaGFzZXIuTWF0aC5DbGFtcChvdGhlci5zY2FsZSAqIHJhdGlvLCAwLjEsIDIuMCkudG9GaXhlZCgzKSk7XG4gICAgICAgICAgb3RoZXIueCA9IFBoYXNlci5NYXRoLkNsYW1wKGl0ZW0ueCArIChvdGhlci54IC0gaXRlbS54KSAqIHJhdGlvLCAwLjA4LCAwLjkyKTtcbiAgICAgICAgICBvdGhlci55ID0gUGhhc2VyLk1hdGguQ2xhbXAoaXRlbS55ICsgKG90aGVyLnkgLSBpdGVtLnkpICogcmF0aW8sIDAuMTIsIDAuOTIpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMucmVmcmVzaEFsbFRyYW5zZm9ybXMoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZUNoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIHN3YXBDaGFyYWN0ZXJTbG90KHNsb3Q6IFBhcnRTbG90LCBwcmVzZXQ6IFByZXNldEFzc2V0KTogdm9pZCB7XG4gICAgY29uc3QgZXhpc3RpbmcgPVxuICAgICAgdGhpcy5pdGVtcy5maW5kKChpdCkgPT4gaXQuZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInICYmIGl0LnNsb3QgPT09IHNsb3QpID8/XG4gICAgICB0aGlzLml0ZW1zLmZpbmQoKGl0KSA9PiBpdC5zbG90ID09PSBzbG90KTtcblxuICAgIGlmIChleGlzdGluZykge1xuICAgICAgZXhpc3RpbmcudGV4dHVyZUtleSA9IHByZXNldC5rZXk7XG4gICAgICBleGlzdGluZy5jdXN0b21EYXRhVXJsID0gdW5kZWZpbmVkO1xuICAgICAgZXhpc3RpbmcubGFiZWwgPSBwcmVzZXQubGFiZWw7XG4gICAgICBleGlzdGluZy52aXNpYmxlID0gdHJ1ZTtcbiAgICAgIGlmIChwcmVzZXQuZGVmYXVsdFNjYWxlKSB7XG4gICAgICAgIGV4aXN0aW5nLnNjYWxlID0gcHJlc2V0LmRlZmF1bHRTY2FsZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGVudHJ5ID0gdGhpcy5zcHJpdGVNYXAuZ2V0KGV4aXN0aW5nLmlkKTtcbiAgICAgIGlmIChlbnRyeSkge1xuICAgICAgICBlbnRyeS5zcHJpdGUuc2V0VGV4dHVyZShwcmVzZXQua2V5KTtcbiAgICAgICAgZW50cnkucmVhY3RUaW1lciA9IDAuMjU7XG4gICAgICAgIGVudHJ5LnJlYWN0U2NhbGVCb29zdCA9IDAuMTQ7XG4gICAgICB9XG4gICAgICBpZiAoc2xvdCA9PT0gJ2V5ZXMnKSB7XG4gICAgICAgIHRoaXMuYWN0aXZlRXhwcmVzc2lvbiA9IG51bGw7XG4gICAgICAgIHRoaXMuYWN0aXZlRXhwcmVzc2lvblRpbWVyID0gMDtcbiAgICAgIH1cbiAgICAgIHRoaXMuc2VsZWN0ZWRJZCA9IGV4aXN0aW5nLmlkO1xuICAgICAgdGhpcy5yZWZyZXNoQWxsVHJhbnNmb3JtcygpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzd2FwJyk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdFbW9qaXMoZXhpc3RpbmcueCwgZXhpc3RpbmcueSAtIDAuMDQsIFsnXHUyNzI4JywgJ1x1RDgzRFx1REM5NSddLCAzKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlQ2hhbmdlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gSWYgbm9uZSBleGlzdHMgeWV0LCBwbGFjZSBuZWFyIGFuY2hvclxuICAgIGNvbnN0IGFuY2hvciA9IHRoaXMuZ2V0Q2hhcmFjdGVyQW5jaG9ySXRlbSgpO1xuICAgIGNvbnN0IGJhc2VYID0gYW5jaG9yID8gYW5jaG9yLnggOiAwLjQ0O1xuICAgIGNvbnN0IGJhc2VZID0gYW5jaG9yID8gYW5jaG9yLnkgOiAwLjU3O1xuICAgIGNvbnN0IG9mZnNldFkgPSBzbG90ID09PSAnZXllcycgPyAtMC4wNTUgOiBzbG90ID09PSAnaGFpcicgPyAtMC4wNiA6IHNsb3QgPT09ICdhY2Nlc3NvcnknID8gLTAuMTY1IDogMDtcbiAgICBjb25zdCBkZXB0aEJhc2UgPSBhbmNob3IgPyBhbmNob3IuZGVwdGggOiAzMDtcbiAgICBjb25zdCBkZXB0aE9mZnNldCA9IHNsb3QgPT09ICdleWVzJyA/IDIgOiBzbG90ID09PSAnaGFpcicgPyA0IDogc2xvdCA9PT0gJ2FjY2Vzc29yeScgPyA2IDogMDtcblxuICAgIGNvbnN0IG5ld0l0ZW06IFJvb21JdGVtRGF0YSA9IHtcbiAgICAgIGlkOiBgY2hhci0ke3Nsb3R9LSR7RGF0ZS5ub3coKX1gLFxuICAgICAgbGFiZWw6IHByZXNldC5sYWJlbCxcbiAgICAgIHNsb3QsXG4gICAgICB0ZXh0dXJlS2V5OiBwcmVzZXQua2V5LFxuICAgICAgdmlzaWJsZTogdHJ1ZSxcbiAgICAgIHg6IGJhc2VYLFxuICAgICAgeTogYmFzZVkgKyBvZmZzZXRZLFxuICAgICAgZGVwdGg6IGRlcHRoQmFzZSArIGRlcHRoT2Zmc2V0LFxuICAgICAgc2NhbGU6IHByZXNldC5kZWZhdWx0U2NhbGUgPz8gMC40MixcbiAgICAgIGZsaXBYOiBmYWxzZSxcbiAgICAgIGdyb3VwVGFnOiAnY2hhcmFjdGVyJyxcbiAgICAgIG1vdGlvbjogeyB0eXBlOiAnYm9iJywgc3BlZWQ6IDEuMCwgcmFuZ2U6IDQgfSxcbiAgICAgIGNhcmU6IHtcbiAgICAgICAgcGV0dGFibGU6IHRydWUsXG4gICAgICAgIGZlZWRhYmxlOiBzbG90ICE9PSAnYWNjZXNzb3J5JyxcbiAgICAgICAgaXNGb29kOiBmYWxzZSxcbiAgICAgIH0sXG4gICAgfTtcbiAgICB0aGlzLml0ZW1zLnB1c2gobmV3SXRlbSk7XG4gICAgdGhpcy5jcmVhdGVTcHJpdGVFbnRyeShuZXdJdGVtLCAwKTtcbiAgICB0aGlzLnNlbGVjdGVkSWQgPSBuZXdJdGVtLmlkO1xuICAgIHRoaXMucmVmcmVzaEFsbFRyYW5zZm9ybXMoKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N3YXAnKTtcbiAgICB0aGlzLmVtaXRTdGF0ZUNoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZUl0ZW0oaWQ6IHN0cmluZywgcGF0Y2g6IFBhcnRpYWw8Um9vbUl0ZW1EYXRhPik6IHZvaWQge1xuICAgIGNvbnN0IGl0ZW0gPSB0aGlzLml0ZW1zLmZpbmQoKGl0KSA9PiBpdC5pZCA9PT0gaWQpO1xuICAgIGlmICghaXRlbSkgcmV0dXJuO1xuICAgIGNvbnN0IHByZXZNb3Rpb25UeXBlID0gaXRlbS5tb3Rpb24udHlwZTtcbiAgICBpZiAocGF0Y2gubW90aW9uKSB7XG4gICAgICBpdGVtLm1vdGlvbiA9IHsgLi4uaXRlbS5tb3Rpb24sIC4uLnBhdGNoLm1vdGlvbiB9O1xuICAgIH1cbiAgICBpZiAocGF0Y2guY2FyZSkge1xuICAgICAgaXRlbS5jYXJlID0geyAuLi5pdGVtLmNhcmUsIC4uLnBhdGNoLmNhcmUgfTtcbiAgICB9XG4gICAgT2JqZWN0LmFzc2lnbihpdGVtLCB7XG4gICAgICAuLi5wYXRjaCxcbiAgICAgIG1vdGlvbjogaXRlbS5tb3Rpb24sXG4gICAgICBjYXJlOiBpdGVtLmNhcmUsXG4gICAgfSk7XG4gICAgY29uc3QgZW50cnkgPSB0aGlzLnNwcml0ZU1hcC5nZXQoaWQpO1xuICAgIGlmIChlbnRyeSkge1xuICAgICAgZW50cnkuc3ByaXRlLnNldERlcHRoKGl0ZW0uZGVwdGgpO1xuICAgICAgZW50cnkuc3ByaXRlLnNldEZsaXBYKGl0ZW0uZmxpcFgpO1xuICAgICAgaWYgKGl0ZW0ubW90aW9uLnR5cGUgPT09ICd3YW5kZXInICYmIHByZXZNb3Rpb25UeXBlICE9PSAnd2FuZGVyJykge1xuICAgICAgICBjb25zdCBuZXh0ID0gdGhpcy5waWNrV2FuZGVyVGFyZ2V0KGl0ZW0ueCwgaXRlbS55LCBpdGVtLm1vdGlvbi5yYW5nZSk7XG4gICAgICAgIGVudHJ5LndhbmRlclRhcmdldFggPSBuZXh0Lng7XG4gICAgICAgIGVudHJ5LndhbmRlclRhcmdldFkgPSBuZXh0Lnk7XG4gICAgICAgIGVudHJ5LndhbmRlclBhdXNlVGltZXIgPSAwO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnJlZnJlc2hBbGxUcmFuc2Zvcm1zKCk7XG4gICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBtb3ZlSXRlbUxheWVyKGlkOiBzdHJpbmcsIGRpcjogJ3VwJyB8ICdkb3duJyB8ICd0b3AnIHwgJ2JvdHRvbScpOiB2b2lkIHtcbiAgICBjb25zdCBpdGVtID0gdGhpcy5pdGVtcy5maW5kKChpdCkgPT4gaXQuaWQgPT09IGlkKTtcbiAgICBpZiAoIWl0ZW0pIHJldHVybjtcblxuICAgIGNvbnN0IHNvcnRlZCA9IFsuLi50aGlzLml0ZW1zXS5zb3J0KChhLCBiKSA9PiBhLmRlcHRoIC0gYi5kZXB0aCk7XG4gICAgY29uc3QgaWR4ID0gc29ydGVkLmZpbmRJbmRleCgoaXQpID0+IGl0LmlkID09PSBpZCk7XG4gICAgaWYgKGlkeCA9PT0gLTEpIHJldHVybjtcblxuICAgIGlmIChkaXIgPT09ICd1cCcgJiYgaWR4IDwgc29ydGVkLmxlbmd0aCAtIDEpIHtcbiAgICAgIGNvbnN0IG5leHQgPSBzb3J0ZWRbaWR4ICsgMV07XG4gICAgICBjb25zdCB0bXAgPSBpdGVtLmRlcHRoO1xuICAgICAgaXRlbS5kZXB0aCA9IG5leHQuZGVwdGggPT09IHRtcCA/IHRtcCArIDEgOiBuZXh0LmRlcHRoO1xuICAgICAgbmV4dC5kZXB0aCA9IHRtcDtcbiAgICB9IGVsc2UgaWYgKGRpciA9PT0gJ2Rvd24nICYmIGlkeCA+IDApIHtcbiAgICAgIGNvbnN0IHByZXYgPSBzb3J0ZWRbaWR4IC0gMV07XG4gICAgICBjb25zdCB0bXAgPSBpdGVtLmRlcHRoO1xuICAgICAgaXRlbS5kZXB0aCA9IHByZXYuZGVwdGggPT09IHRtcCA/IE1hdGgubWF4KDUsIHRtcCAtIDEpIDogcHJldi5kZXB0aDtcbiAgICAgIHByZXYuZGVwdGggPSB0bXA7XG4gICAgfSBlbHNlIGlmIChkaXIgPT09ICd0b3AnKSB7XG4gICAgICBjb25zdCBtYXhEID0gc29ydGVkW3NvcnRlZC5sZW5ndGggLSAxXS5kZXB0aDtcbiAgICAgIGl0ZW0uZGVwdGggPSBtYXhEICsgMjtcbiAgICB9IGVsc2UgaWYgKGRpciA9PT0gJ2JvdHRvbScpIHtcbiAgICAgIGNvbnN0IG1pbkQgPSBzb3J0ZWRbMF0uZGVwdGg7XG4gICAgICBpdGVtLmRlcHRoID0gTWF0aC5tYXgoNSwgbWluRCAtIDIpO1xuICAgICAgaWYgKG1pbkQgPD0gNSkge1xuICAgICAgICBzb3J0ZWQuZm9yRWFjaCgoaXQsIGkpID0+IHtcbiAgICAgICAgICBpdC5kZXB0aCA9IGl0LmlkID09PSBpZCA/IDUgOiA4ICsgaSAqIDI7XG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoY29uc3QgaXQgb2YgdGhpcy5pdGVtcykge1xuICAgICAgY29uc3QgZW50cnkgPSB0aGlzLnNwcml0ZU1hcC5nZXQoaXQuaWQpO1xuICAgICAgaWYgKGVudHJ5KSBlbnRyeS5zcHJpdGUuc2V0RGVwdGgoaXQuZGVwdGgpO1xuICAgIH1cbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBkZWxldGVJdGVtKGlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBpZHggPSB0aGlzLml0ZW1zLmZpbmRJbmRleCgoaXQpID0+IGl0LmlkID09PSBpZCk7XG4gICAgaWYgKGlkeCA9PT0gLTEpIHJldHVybjtcbiAgICBjb25zdCByZW1vdmVkID0gdGhpcy5pdGVtc1tpZHhdO1xuICAgIGNvbnN0IHdhc0FuY2hvciA9IHRoaXMuZ2V0Q2hhcmFjdGVyQW5jaG9ySXRlbSgpPy5pZCA9PT0gaWQ7XG4gICAgY29uc3QgcmVtb3ZlZEVudHJ5ID0gdGhpcy5zcHJpdGVNYXAuZ2V0KGlkKTtcbiAgICBjb25zdCBwcmV2V2Fsa0ZsaXAgPSByZW1vdmVkRW50cnk/LndhbGtGbGlwID8/IGZhbHNlO1xuXG4gICAgdGhpcy5pdGVtcy5zcGxpY2UoaWR4LCAxKTtcbiAgICBpZiAocmVtb3ZlZEVudHJ5KSB7XG4gICAgICByZW1vdmVkRW50cnkuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgIHRoaXMuc3ByaXRlTWFwLmRlbGV0ZShpZCk7XG4gICAgfVxuXG4gICAgaWYgKHdhc0FuY2hvciAmJiByZW1vdmVkLm1vdGlvbi50eXBlID09PSAnd2FuZGVyJykge1xuICAgICAgY29uc3QgbmV4dEFuY2hvciA9IHRoaXMuZ2V0Q2hhcmFjdGVyQW5jaG9ySXRlbSgpO1xuICAgICAgaWYgKG5leHRBbmNob3IpIHtcbiAgICAgICAgbmV4dEFuY2hvci5tb3Rpb24gPSB7IC4uLnJlbW92ZWQubW90aW9uIH07XG4gICAgICAgIGNvbnN0IG5leHRFbnRyeSA9IHRoaXMuc3ByaXRlTWFwLmdldChuZXh0QW5jaG9yLmlkKTtcbiAgICAgICAgaWYgKG5leHRFbnRyeSkge1xuICAgICAgICAgIG5leHRFbnRyeS53YWxrRmxpcCA9IHByZXZXYWxrRmxpcDtcbiAgICAgICAgICBjb25zdCBuZXh0ID0gdGhpcy5waWNrV2FuZGVyVGFyZ2V0KG5leHRBbmNob3IueCwgbmV4dEFuY2hvci55LCBuZXh0QW5jaG9yLm1vdGlvbi5yYW5nZSk7XG4gICAgICAgICAgbmV4dEVudHJ5LndhbmRlclRhcmdldFggPSBuZXh0Lng7XG4gICAgICAgICAgbmV4dEVudHJ5LndhbmRlclRhcmdldFkgPSBuZXh0Lnk7XG4gICAgICAgICAgbmV4dEVudHJ5LndhbmRlclBhdXNlVGltZXIgPSAwO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRJZCA9PT0gaWQpIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRJZCA9IHRoaXMuZ2V0Q2hhcmFjdGVyQW5jaG9ySXRlbSgpPy5pZCA/PyB0aGlzLml0ZW1zWzBdPy5pZCA/PyBudWxsO1xuICAgIH1cbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgdGhpcy5yZWZyZXNoQWxsVHJhbnNmb3JtcygpO1xuICAgIHRoaXMucmVkcmF3U2VsZWN0aW9uQm94KCk7XG4gICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBhZGRTdGlja2VyKGVtb2ppOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBzdDogU3RpY2tlckRhdGEgPSB7XG4gICAgICBpZDogYHN0LSR7RGF0ZS5ub3coKX0tJHtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAxMDAwKX1gLFxuICAgICAgZW1vamksXG4gICAgICB4OiBQaGFzZXIuTWF0aC5DbGFtcCgwLjQ1ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC4yNSwgMC4xMiwgMC44OCksXG4gICAgICB5OiBQaGFzZXIuTWF0aC5DbGFtcCgwLjQyICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC4yNSwgMC4xNSwgMC44NSksXG4gICAgICBzY2FsZTogMS4wLFxuICAgIH07XG4gICAgdGhpcy5zdGlja2Vycy5wdXNoKHN0KTtcbiAgICB0aGlzLmNyZWF0ZVN0aWNrZXJFbnRyeShzdCk7XG4gICAgdGhpcy5yZWZyZXNoQWxsVHJhbnNmb3JtcygpO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncGxhY2UnKTtcbiAgICB0aGlzLmVtaXRTdGF0ZUNoYW5nZSgpO1xuICB9XG5cbiAgcHVibGljIGNsZWFyU3RpY2tlcnMoKTogdm9pZCB7XG4gICAgdGhpcy5zdGlja2VycyA9IFtdO1xuICAgIGZvciAoY29uc3Qgc3Qgb2YgdGhpcy5zdGlja2VyTWFwLnZhbHVlcygpKSB7XG4gICAgICBzdC50ZXh0T2JqLmRlc3Ryb3koKTtcbiAgICB9XG4gICAgdGhpcy5zdGlja2VyTWFwLmNsZWFyKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgIHRoaXMuZW1pdFN0YXRlQ2hhbmdlKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0UGhvdG9GcmFtZShmcmFtZTogUGhvdG9GcmFtZVR5cGUpOiB2b2lkIHtcbiAgICB0aGlzLnBob3RvRnJhbWUgPSBmcmFtZTtcbiAgICB0aGlzLnJlZHJhd1Bob3RvRnJhbWUoKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRQaG90b0ZyYW1lKCk6IFBob3RvRnJhbWVUeXBlIHtcbiAgICByZXR1cm4gdGhpcy5waG90b0ZyYW1lO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIGNhcHR1cmVTbmFwc2hvdCgpOiBQcm9taXNlPHN0cmluZz4ge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnc2h1dHRlcicpO1xuICAgIGNvbnN0IHsgdywgaCB9ID0gdGhpcy5nZXRSb29tTWV0cmljcygpO1xuXG4gICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG4gICAgICAvLyBFbnN1cmUgc2VsZWN0aW9uIG91dGxpbmUgaXMgaGlkZGVuIGJlZm9yZSBjYXB0dXJpbmcsIHRoZW4gZmxhc2ggQUZURVIgc25hcHNob3RcbiAgICAgIHRoaXMuc2VsZWN0aW9uR3JhcGhpY3MuY2xlYXIoKTtcbiAgICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCgyMCwgKCkgPT4ge1xuICAgICAgICB0aGlzLmdhbWUucmVuZGVyZXIuc25hcHNob3QoKGltYWdlKSA9PiB7XG4gICAgICAgICAgY29uc3QgZWwgPSBpbWFnZSBhcyBIVE1MSW1hZ2VFbGVtZW50O1xuICAgICAgICAgIGNvbnN0IGZsYXNoID0gdGhpcy5hZGQucmVjdGFuZ2xlKHcgLyAyLCBoIC8gMiwgdywgaCwgMHhmZmZmZmYsIDAuODUpLnNldERlcHRoKDk1MDApO1xuICAgICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgICB0YXJnZXRzOiBmbGFzaCxcbiAgICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgICAgZHVyYXRpb246IDI4MCxcbiAgICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IGZsYXNoLmRlc3Ryb3koKSxcbiAgICAgICAgICB9KTtcbiAgICAgICAgICByZXNvbHZlKGVsPy5zcmMgfHwgJycpO1xuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBwaWNrVG9wSXRlbUZyb21PdmVyKGN1cnJlbnRseU92ZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5HYW1lT2JqZWN0W10pOiBSb29tSXRlbURhdGEgfCBudWxsIHtcbiAgICBjb25zdCBoaXRJdGVtcyA9IGN1cnJlbnRseU92ZXJcbiAgICAgIC5tYXAoKGdvKSA9PiB7XG4gICAgICAgIGNvbnN0IGlkID0gZ28uZ2V0RGF0YSgnaXRlbUlkJykgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgICAgICBpZiAoIWlkKSByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgICBjb25zdCBlbnRyeSA9IHRoaXMuc3ByaXRlTWFwLmdldChpZCk7XG4gICAgICAgIGlmICghZW50cnkgfHwgIWVudHJ5LnNwcml0ZS52aXNpYmxlKSByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgICByZXR1cm4gZW50cnkuZGF0YTtcbiAgICAgIH0pXG4gICAgICAuZmlsdGVyKChpdCk6IGl0IGlzIFJvb21JdGVtRGF0YSA9PiBCb29sZWFuKGl0KSlcbiAgICAgIC5zb3J0KChhLCBiKSA9PiBiLmRlcHRoIC0gYS5kZXB0aCk7XG4gICAgcmV0dXJuIGhpdEl0ZW1zWzBdID8/IG51bGw7XG4gIH1cblxuICBwcml2YXRlIGJpbmRQb2ludGVyRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyLCBjdXJyZW50bHlPdmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuR2FtZU9iamVjdFtdKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmlzUG9pbnRlckRvd24gPSB0cnVlO1xuICAgICAgdGhpcy5kcmFnTW92ZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0UG9pbnRlci5zZXQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgdGhpcy5sYXN0UnViUG9pbnRlclBvcy5zZXQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuXG4gICAgICBjb25zdCB7IHcsIGggfSA9IHRoaXMuZ2V0Um9vbU1ldHJpY3MoKTtcblxuICAgICAgLy8gQ2hlY2sgc3RpY2tlcnMgZmlyc3QgaW4gcGhvdG8gbW9kZVxuICAgICAgY29uc3Qgc3RpY2tlckdvID0gY3VycmVudGx5T3Zlci5maW5kKChnbykgPT4gZ28uZ2V0RGF0YSgnc3RpY2tlcklkJykpO1xuICAgICAgaWYgKHN0aWNrZXJHbyAmJiB0aGlzLm1vZGUgPT09ICdwaG90bycpIHtcbiAgICAgICAgY29uc3Qgc3RJZCA9IHN0aWNrZXJHby5nZXREYXRhKCdzdGlja2VySWQnKSBhcyBzdHJpbmc7XG4gICAgICAgIGNvbnN0IHN0ID0gdGhpcy5zdGlja2Vycy5maW5kKChzKSA9PiBzLmlkID09PSBzdElkKTtcbiAgICAgICAgaWYgKHN0KSB7XG4gICAgICAgICAgdGhpcy5kcmFnZ2luZ1N0aWNrZXJJZCA9IHN0SWQ7XG4gICAgICAgICAgdGhpcy5kcmFnSW5pdGlhbFBvc2l0aW9ucy5jbGVhcigpO1xuICAgICAgICAgIHRoaXMuZHJhZ0luaXRpYWxQb3NpdGlvbnMuc2V0KHN0SWQsIHsgeDogc3QueCwgeTogc3QueSB9KTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3QgdG9wSXRlbSA9IHRoaXMucGlja1RvcEl0ZW1Gcm9tT3ZlcihjdXJyZW50bHlPdmVyKTtcbiAgICAgIGlmICghdG9wSXRlbSkge1xuICAgICAgICBpZiAodGhpcy5tb2RlID09PSAnbW92ZScpIHtcbiAgICAgICAgICB0aGlzLnNlbGVjdEl0ZW0obnVsbCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy5tb2RlID09PSAncGV0Jykge1xuICAgICAgICB0aGlzLnRyaWdnZXJQZXRSZWFjdGlvbih0b3BJdGVtLCBwb2ludGVyLnggLyB3LCBwb2ludGVyLnkgLyBoLCBmYWxzZSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMubW9kZSA9PT0gJ2ZlZWQnKSB7XG4gICAgICAgIGlmICh0b3BJdGVtLmNhcmUuaXNGb29kKSB7XG4gICAgICAgICAgLy8gQWxsb3cgZHJhZ2dpbmcgZm9vZCBvbnRvIGNoYXJhY3Rlciwgb3IgaWYgY2xpY2tlZCwgZmVlZCBuZWFyZXN0IGNoYXJhY3RlclxuICAgICAgICAgIHRoaXMuZHJhZ2dpbmdJdGVtSWQgPSB0b3BJdGVtLmlkO1xuICAgICAgICAgIHRoaXMuZHJhZ0luaXRpYWxQb3NpdGlvbnMuY2xlYXIoKTtcbiAgICAgICAgICB0aGlzLmRyYWdJbml0aWFsUG9zaXRpb25zLnNldCh0b3BJdGVtLmlkLCB7IHg6IHRvcEl0ZW0ueCwgeTogdG9wSXRlbS55IH0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMudHJpZ2dlckZlZWRSZWFjdGlvbih0b3BJdGVtKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIE1vdmUgLyBQaG90byBhcnJhbmdlbWVudFxuICAgICAgdGhpcy5zZWxlY3RJdGVtKHRvcEl0ZW0uaWQpO1xuICAgICAgdGhpcy5kcmFnZ2luZ0l0ZW1JZCA9IHRvcEl0ZW0uaWQ7XG4gICAgICB0aGlzLmRyYWdJbml0aWFsUG9zaXRpb25zLmNsZWFyKCk7XG5cbiAgICAgIGlmICh0aGlzLnNldHRpbmdzLmdyb3VwTW92ZUNoYXJhY3RlciAmJiB0b3BJdGVtLmdyb3VwVGFnID09PSAnY2hhcmFjdGVyJykge1xuICAgICAgICBmb3IgKGNvbnN0IGl0IG9mIHRoaXMuaXRlbXMpIHtcbiAgICAgICAgICBpZiAoaXQuZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInKSB7XG4gICAgICAgICAgICB0aGlzLmRyYWdJbml0aWFsUG9zaXRpb25zLnNldChpdC5pZCwgeyB4OiBpdC54LCB5OiBpdC55IH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5kcmFnSW5pdGlhbFBvc2l0aW9ucy5zZXQodG9wSXRlbS5pZCwgeyB4OiB0b3BJdGVtLngsIHk6IHRvcEl0ZW0ueSB9KTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJtb3ZlJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyLCBjdXJyZW50bHlPdmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuR2FtZU9iamVjdFtdKSA9PiB7XG4gICAgICBjb25zdCB7IHcsIGggfSA9IHRoaXMuZ2V0Um9vbU1ldHJpY3MoKTtcbiAgICAgIGNvbnN0IGhpdEl0ZW0gPSB0aGlzLnBpY2tUb3BJdGVtRnJvbU92ZXIoY3VycmVudGx5T3Zlcik7XG5cbiAgICAgIGlmICh0aGlzLmlzUG9pbnRlckRvd24gJiYgdGhpcy5tb2RlID09PSAncGV0Jykge1xuICAgICAgICBpZiAoaGl0SXRlbSAmJiBNYXRoLmh5cG90KHBvaW50ZXIueCAtIHRoaXMubGFzdFJ1YlBvaW50ZXJQb3MueCwgcG9pbnRlci55IC0gdGhpcy5sYXN0UnViUG9pbnRlclBvcy55KSA+PSAyKSB7XG4gICAgICAgICAgdGhpcy5sYXN0UnViUG9pbnRlclBvcy5zZXQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgICAgIHRoaXMudHJpZ2dlclBldFJlYWN0aW9uKGhpdEl0ZW0sIHBvaW50ZXIueCAvIHcsIHBvaW50ZXIueSAvIGgsIHRydWUpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgLy8gUG9pbnRlciBwcmVzc2VkIG9uIGVtcHR5IHNwYWNlIGFuZCBzd2lwZWQvcnViYmVkIGFjcm9zcyBjaGFyYWN0ZXIgaW4gbW92ZS9waG90byBtb2RlXG4gICAgICBpZiAodGhpcy5pc1BvaW50ZXJEb3duICYmICF0aGlzLmRyYWdnaW5nSXRlbUlkICYmICF0aGlzLmRyYWdnaW5nU3RpY2tlcklkKSB7XG4gICAgICAgIGlmIChcbiAgICAgICAgICAodGhpcy5tb2RlID09PSAnbW92ZScgfHwgdGhpcy5tb2RlID09PSAncGhvdG8nKSAmJlxuICAgICAgICAgIGhpdEl0ZW0gJiZcbiAgICAgICAgICB0aGlzLnNldHRpbmdzLmdsb2JhbFBldEVuYWJsZWQgJiZcbiAgICAgICAgICBoaXRJdGVtLmNhcmUucGV0dGFibGUgJiZcbiAgICAgICAgICB0aGlzLmlzQ2hhcmFjdGVySXRlbShoaXRJdGVtKSAmJlxuICAgICAgICAgIE1hdGguaHlwb3QocG9pbnRlci54IC0gdGhpcy5sYXN0UnViUG9pbnRlclBvcy54LCBwb2ludGVyLnkgLSB0aGlzLmxhc3RSdWJQb2ludGVyUG9zLnkpID49IDNcbiAgICAgICAgKSB7XG4gICAgICAgICAgdGhpcy5sYXN0UnViUG9pbnRlclBvcy5zZXQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgICAgIHRoaXMudHJpZ2dlclBldFJlYWN0aW9uKGhpdEl0ZW0sIHBvaW50ZXIueCAvIHcsIHBvaW50ZXIueSAvIGgsIHRydWUpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgLy8gSG92ZXItcnViYmluZyAoXHUzMDZBXHUzMDVFXHUzMDhCKSB3aXRob3V0IGNsaWNraW5nIGluIG1vdmUgb3IgcGV0IG1vZGUgd2hlbiBjYXJlL3BldCBpcyBlbmFibGVkXG4gICAgICBpZiAoIXRoaXMuaXNQb2ludGVyRG93bikge1xuICAgICAgICBpZiAoXG4gICAgICAgICAgKHRoaXMubW9kZSA9PT0gJ21vdmUnIHx8IHRoaXMubW9kZSA9PT0gJ3BldCcpICYmXG4gICAgICAgICAgdGhpcy5zZXR0aW5ncy5nbG9iYWxQZXRFbmFibGVkICYmXG4gICAgICAgICAgaGl0SXRlbSAmJlxuICAgICAgICAgIGhpdEl0ZW0uY2FyZS5wZXR0YWJsZSAmJlxuICAgICAgICAgIHRoaXMuaXNDaGFyYWN0ZXJJdGVtKGhpdEl0ZW0pXG4gICAgICAgICkge1xuICAgICAgICAgIGNvbnN0IG5vdyA9IHRoaXMudGltZS5ub3c7XG4gICAgICAgICAgY29uc3QgdGFyZ2V0S2V5ID0gaGl0SXRlbS5ncm91cFRhZyA9PT0gJ2NoYXJhY3RlcicgPyAnY2hhcmFjdGVyJyA6IGhpdEl0ZW0uaWQ7XG4gICAgICAgICAgaWYgKG5vdyAtIHRoaXMuaG92ZXJSdWJMYXN0TW92ZUF0ID4gNjAwIHx8IHRoaXMuaG92ZXJSdWJJdGVtSWQgIT09IHRhcmdldEtleSkge1xuICAgICAgICAgICAgdGhpcy5ob3ZlclJ1Ykl0ZW1JZCA9IHRhcmdldEtleTtcbiAgICAgICAgICAgIHRoaXMuaG92ZXJSdWJMYXN0UG9zLnNldChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICAgICAgICB0aGlzLmhvdmVyUnViTGFzdER4ID0gMDtcbiAgICAgICAgICAgIHRoaXMuaG92ZXJSdWJMYXN0RHkgPSAwO1xuICAgICAgICAgICAgdGhpcy5ob3ZlclJ1YkFjY3VtRGlzdCA9IDA7XG4gICAgICAgICAgICB0aGlzLmhvdmVyUnViUmV2ZXJzYWxzID0gMDtcbiAgICAgICAgICAgIHRoaXMuaG92ZXJSdWJMYXN0TW92ZUF0ID0gbm93O1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGNvbnN0IGR4ID0gcG9pbnRlci54IC0gdGhpcy5ob3ZlclJ1Ykxhc3RQb3MueDtcbiAgICAgICAgICBjb25zdCBkeSA9IHBvaW50ZXIueSAtIHRoaXMuaG92ZXJSdWJMYXN0UG9zLnk7XG4gICAgICAgICAgY29uc3Qgc3RlcERpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICAgICAgaWYgKHN0ZXBEaXN0IDwgMykgcmV0dXJuO1xuXG4gICAgICAgICAgaWYgKFxuICAgICAgICAgICAgKHRoaXMuaG92ZXJSdWJMYXN0RHggIT09IDAgJiYgZHggKiB0aGlzLmhvdmVyUnViTGFzdER4IDwgLTYpIHx8XG4gICAgICAgICAgICAodGhpcy5ob3ZlclJ1Ykxhc3REeSAhPT0gMCAmJiBkeSAqIHRoaXMuaG92ZXJSdWJMYXN0RHkgPCAtNilcbiAgICAgICAgICApIHtcbiAgICAgICAgICAgIHRoaXMuaG92ZXJSdWJSZXZlcnNhbHMgKz0gMTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5ob3ZlclJ1YkFjY3VtRGlzdCArPSBzdGVwRGlzdDtcbiAgICAgICAgICB0aGlzLmhvdmVyUnViTGFzdER4ID0gZHg7XG4gICAgICAgICAgdGhpcy5ob3ZlclJ1Ykxhc3REeSA9IGR5O1xuICAgICAgICAgIHRoaXMuaG92ZXJSdWJMYXN0UG9zLnNldChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICAgICAgdGhpcy5ob3ZlclJ1Ykxhc3RNb3ZlQXQgPSBub3c7XG5cbiAgICAgICAgICBpZiAodGhpcy5ob3ZlclJ1YlJldmVyc2FscyA+PSAxICYmIHRoaXMuaG92ZXJSdWJBY2N1bURpc3QgPj0gNDApIHtcbiAgICAgICAgICAgIHRoaXMuaG92ZXJSdWJBY3RpdmVVbnRpbCA9IG5vdyArIDc1MDtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKG5vdyA8PSB0aGlzLmhvdmVyUnViQWN0aXZlVW50aWwgJiYgTWF0aC5oeXBvdChwb2ludGVyLnggLSB0aGlzLmxhc3RSdWJQb2ludGVyUG9zLngsIHBvaW50ZXIueSAtIHRoaXMubGFzdFJ1YlBvaW50ZXJQb3MueSkgPj0gMykge1xuICAgICAgICAgICAgdGhpcy5sYXN0UnViUG9pbnRlclBvcy5zZXQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgICAgICAgdGhpcy50cmlnZ2VyUGV0UmVhY3Rpb24oaGl0SXRlbSwgcG9pbnRlci54IC8gdywgcG9pbnRlci55IC8gaCwgdHJ1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuaG92ZXJSdWJJdGVtSWQgPSBudWxsO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgY29uc3QgbW92ZURpc3QgPSBNYXRoLmh5cG90KHBvaW50ZXIueCAtIHRoaXMuZHJhZ1N0YXJ0UG9pbnRlci54LCBwb2ludGVyLnkgLSB0aGlzLmRyYWdTdGFydFBvaW50ZXIueSk7XG4gICAgICBpZiAoIXRoaXMuZHJhZ01vdmVkICYmIG1vdmVEaXN0IDw9IDcpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdGhpcy5kcmFnTW92ZWQgPSB0cnVlO1xuXG4gICAgICBjb25zdCBkeE5vcm0gPSAocG9pbnRlci54IC0gdGhpcy5kcmFnU3RhcnRQb2ludGVyLngpIC8gdztcbiAgICAgIGNvbnN0IGR5Tm9ybSA9IChwb2ludGVyLnkgLSB0aGlzLmRyYWdTdGFydFBvaW50ZXIueSkgLyBoO1xuXG4gICAgICBpZiAodGhpcy5kcmFnZ2luZ1N0aWNrZXJJZCkge1xuICAgICAgICBjb25zdCBpbml0ID0gdGhpcy5kcmFnSW5pdGlhbFBvc2l0aW9ucy5nZXQodGhpcy5kcmFnZ2luZ1N0aWNrZXJJZCk7XG4gICAgICAgIGNvbnN0IHN0ID0gdGhpcy5zdGlja2Vycy5maW5kKChzKSA9PiBzLmlkID09PSB0aGlzLmRyYWdnaW5nU3RpY2tlcklkKTtcbiAgICAgICAgaWYgKGluaXQgJiYgc3QpIHtcbiAgICAgICAgICBzdC54ID0gUGhhc2VyLk1hdGguQ2xhbXAoaW5pdC54ICsgZHhOb3JtLCAwLjA2LCAwLjk0KTtcbiAgICAgICAgICBzdC55ID0gUGhhc2VyLk1hdGguQ2xhbXAoaW5pdC55ICsgZHlOb3JtLCAwLjA4LCAwLjkyKTtcbiAgICAgICAgICB0aGlzLnJlZnJlc2hBbGxUcmFuc2Zvcm1zKCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy5kcmFnZ2luZ0l0ZW1JZCkge1xuICAgICAgICBmb3IgKGNvbnN0IFtpZCwgaW5pdF0gb2YgdGhpcy5kcmFnSW5pdGlhbFBvc2l0aW9ucy5lbnRyaWVzKCkpIHtcbiAgICAgICAgICBjb25zdCBpdCA9IHRoaXMuaXRlbXMuZmluZCgoaXRlbSkgPT4gaXRlbS5pZCA9PT0gaWQpO1xuICAgICAgICAgIGlmIChpdCkge1xuICAgICAgICAgICAgaXQueCA9IFBoYXNlci5NYXRoLkNsYW1wKGluaXQueCArIGR4Tm9ybSwgMC4wNiwgMC45NCk7XG4gICAgICAgICAgICBpdC55ID0gUGhhc2VyLk1hdGguQ2xhbXAoaW5pdC55ICsgZHlOb3JtLCAwLjEyLCAwLjkyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5yZWZyZXNoQWxsVHJhbnNmb3JtcygpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcnVwJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBjb25zdCB7IHcsIGggfSA9IHRoaXMuZ2V0Um9vbU1ldHJpY3MoKTtcbiAgICAgIGlmICh0aGlzLmRyYWdnaW5nSXRlbUlkKSB7XG4gICAgICAgIGNvbnN0IGRyYWdnZWQgPSB0aGlzLml0ZW1zLmZpbmQoKGl0KSA9PiBpdC5pZCA9PT0gdGhpcy5kcmFnZ2luZ0l0ZW1JZCk7XG4gICAgICAgIGlmIChkcmFnZ2VkICYmIGRyYWdnZWQuY2FyZS5pc0Zvb2QpIHtcbiAgICAgICAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmZpbmROZWFyZXN0RmVlZGFibGUoZHJhZ2dlZCk7XG4gICAgICAgICAgaWYgKHRhcmdldCAmJiAodGhpcy5tb2RlID09PSAnZmVlZCcgfHwgdGhpcy5kcmFnTW92ZWQpKSB7XG4gICAgICAgICAgICBpZiAodGhpcy5tb2RlID09PSAnZmVlZCcgJiYgIXRoaXMuZHJhZ01vdmVkKSB7XG4gICAgICAgICAgICAgIC8vIFRhcHBlZCBmb29kIGluIGZlZWQgbW9kZSAtPiBmZWVkIHRhcmdldCFcbiAgICAgICAgICAgICAgdGhpcy50cmlnZ2VyRmVlZFJlYWN0aW9uKHRhcmdldCwgZHJhZ2dlZCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAvLyBEcm9wcGVkIGZvb2QgbmVhciBmZWVkYWJsZSB0YXJnZXRcbiAgICAgICAgICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHJhZ2dlZC54IC0gdGFyZ2V0LngsIGRyYWdnZWQueSAtIHRhcmdldC55KTtcbiAgICAgICAgICAgICAgaWYgKGRpc3QgPCAwLjE2KSB7XG4gICAgICAgICAgICAgICAgdGhpcy50cmlnZ2VyRmVlZFJlYWN0aW9uKHRhcmdldCwgZHJhZ2dlZCk7XG4gICAgICAgICAgICAgICAgY29uc3QgaW5pdCA9IHRoaXMuZHJhZ0luaXRpYWxQb3NpdGlvbnMuZ2V0KGRyYWdnZWQuaWQpO1xuICAgICAgICAgICAgICAgIGlmIChpbml0KSB7XG4gICAgICAgICAgICAgICAgICBkcmFnZ2VkLnggPSBpbml0Lng7XG4gICAgICAgICAgICAgICAgICBkcmFnZ2VkLnkgPSBpbml0Lnk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKGRyYWdnZWQgJiYgIXRoaXMuZHJhZ01vdmVkKSB7XG4gICAgICAgICAgaWYgKHRoaXMubW9kZSA9PT0gJ21vdmUnIHx8ICh0aGlzLm1vZGUgPT09ICdwaG90bycgJiYgdGhpcy5waG90b0V4cHJlc3Npb25PdmVycmlkZSA9PT0gbnVsbCkpIHtcbiAgICAgICAgICAgIGlmICh0aGlzLmlzQ2hhcmFjdGVySXRlbShkcmFnZ2VkKSkge1xuICAgICAgICAgICAgICB0aGlzLnRyaWdnZXJUYXBSZWFjdGlvbihkcmFnZ2VkLCBwb2ludGVyLnggLyB3LCBwb2ludGVyLnkgLyBoKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZHJhZ2dlZC5jYXJlLnBldHRhYmxlICYmIHRoaXMuc2V0dGluZ3MuZ2xvYmFsUGV0RW5hYmxlZCkge1xuICAgICAgICAgICAgICB0aGlzLnRyaWdnZXJQZXRSZWFjdGlvbihkcmFnZ2VkLCBwb2ludGVyLnggLyB3LCBwb2ludGVyLnkgLyBoLCBmYWxzZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLmRyYWdNb3ZlZCkge1xuICAgICAgICAgIGZvciAoY29uc3QgaWQgb2YgdGhpcy5kcmFnSW5pdGlhbFBvc2l0aW9ucy5rZXlzKCkpIHtcbiAgICAgICAgICAgIGNvbnN0IGVudHJ5ID0gdGhpcy5zcHJpdGVNYXAuZ2V0KGlkKTtcbiAgICAgICAgICAgIGlmIChlbnRyeSAmJiBlbnRyeS5kYXRhLm1vdGlvbi50eXBlID09PSAnd2FuZGVyJykge1xuICAgICAgICAgICAgICBlbnRyeS53YW5kZXJUYXJnZXRYID0gZW50cnkuZGF0YS54O1xuICAgICAgICAgICAgICBlbnRyeS53YW5kZXJUYXJnZXRZID0gZW50cnkuZGF0YS55O1xuICAgICAgICAgICAgICBlbnRyeS53YW5kZXJQYXVzZVRpbWVyID0gMC42O1xuICAgICAgICAgICAgICBlbnRyeS5pc1dhbmRlcmluZ01vdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwbGFjZScpO1xuICAgICAgICAgIHRoaXMuZW1pdFN0YXRlQ2hhbmdlKCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgdGhpcy5pc1BvaW50ZXJEb3duID0gZmFsc2U7XG4gICAgICB0aGlzLmRyYWdnaW5nSXRlbUlkID0gbnVsbDtcbiAgICAgIHRoaXMuZHJhZ2dpbmdTdGlja2VySWQgPSBudWxsO1xuICAgICAgdGhpcy5kcmFnSW5pdGlhbFBvc2l0aW9ucy5jbGVhcigpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kTmVhcmVzdEZlZWRhYmxlKGZvb2Q6IFJvb21JdGVtRGF0YSk6IFJvb21JdGVtRGF0YSB8IG51bGwge1xuICAgIGxldCBiZXN0OiBSb29tSXRlbURhdGEgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdERpc3QgPSBJbmZpbml0eTtcbiAgICBmb3IgKGNvbnN0IGl0IG9mIHRoaXMuaXRlbXMpIHtcbiAgICAgIGlmICghaXQuY2FyZS5mZWVkYWJsZSB8fCBpdC5pZCA9PT0gZm9vZC5pZCkgY29udGludWU7XG4gICAgICBjb25zdCBkID0gTWF0aC5oeXBvdChpdC54IC0gZm9vZC54LCBpdC55IC0gZm9vZC55KTtcbiAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgYmVzdERpc3QgPSBkO1xuICAgICAgICBiZXN0ID0gaXQ7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiZXN0O1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyVGFwUmVhY3Rpb24oaXRlbTogUm9vbUl0ZW1EYXRhLCBub3JtWDogbnVtYmVyLCBub3JtWTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2FuQWZmZWN0aW9uID0gdGhpcy5zZXR0aW5ncy5nbG9iYWxQZXRFbmFibGVkICYmIGl0ZW0uY2FyZS5wZXR0YWJsZTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoY2FuQWZmZWN0aW9uID8gJ3BldCcgOiAnc3dhcCcpO1xuICAgIGlmIChjYW5BZmZlY3Rpb24pIHtcbiAgICAgIHRoaXMuc2V0dGluZ3MuYWZmZWN0aW9uICs9IDE7XG4gICAgfVxuXG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nRW1vamlzKG5vcm1YLCBub3JtWSAtIDAuMDQsIFsnXHUyNzI4JywgJ1x1RDgzRFx1REM5NScsICdcdTI2NkEnLCAnXHVEODNEXHVERTBBJ10sIDMpO1xuXG4gICAgY29uc3QgcmVhY3RJZHMgPVxuICAgICAgaXRlbS5ncm91cFRhZyA9PT0gJ2NoYXJhY3RlcidcbiAgICAgICAgPyB0aGlzLml0ZW1zLmZpbHRlcigoaXQpID0+IGl0Lmdyb3VwVGFnID09PSAnY2hhcmFjdGVyJykubWFwKChpdCkgPT4gaXQuaWQpXG4gICAgICAgIDogW2l0ZW0uaWRdO1xuICAgIGZvciAoY29uc3QgaWQgb2YgcmVhY3RJZHMpIHtcbiAgICAgIGNvbnN0IGVudHJ5ID0gdGhpcy5zcHJpdGVNYXAuZ2V0KGlkKTtcbiAgICAgIGlmIChlbnRyeSkge1xuICAgICAgICBlbnRyeS5yZWFjdFRpbWVyID0gMC4yODtcbiAgICAgICAgZW50cnkucmVhY3RTY2FsZUJvb3N0ID0gMC4xMTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnBhdXNlQ2hhcmFjdGVyV2FuZGVyQnJpZWZseSgwLjkpO1xuICAgIHRoaXMuYWN0aXZlRXhwcmVzc2lvbiA9ICd0YXAnO1xuICAgIHRoaXMuYWN0aXZlRXhwcmVzc2lvblRpbWVyID0gMS43O1xuICAgIHRoaXMucmVmcmVzaEFsbFRyYW5zZm9ybXMoKTtcblxuICAgIGNvbnN0IGxpbmVzID0gWydcdTMwNDhcdTMwNzhcdTMwNzhcdTI2NkEnLCAnXHUzMDZBXHUzMDQyXHUzMDZCXHVGRjFGXHUyNzI4JywgJ1x1MzA3NVx1MzA3NVx1MzA2M1x1MjY2MScsICdcdTMwOEZcdTMwNDFcdTMwMDFcdTMwODhcdTMwOTNcdTMwNjBcdUZGMUZcdTI2NkEnXTtcbiAgICBjb25zdCBtc2cgPSBsaW5lc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBsaW5lcy5sZW5ndGgpXTtcbiAgICB0aGlzLnNob3dTcGVlY2hCdWJibGUobXNnLCBpdGVtLngsIGl0ZW0ueSAtIDAuMTYpO1xuICAgIHRoaXMuZW1pdFN0YXRlQ2hhbmdlKCk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJQZXRSZWFjdGlvbihpdGVtOiBSb29tSXRlbURhdGEsIG5vcm1YOiBudW1iZXIsIG5vcm1ZOiBudW1iZXIsIGlzUnViID0gZmFsc2UpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2V0dGluZ3MuZ2xvYmFsUGV0RW5hYmxlZCB8fCAhaXRlbS5jYXJlLnBldHRhYmxlKSB7XG4gICAgICBpZiAoIWlzUnViKSB7XG4gICAgICAgIHRoaXMuc2hvd1NwZWVjaEJ1YmJsZSgnXHUzMDUzXHUzMDZFXHUzMEQxXHUzMEZDXHUzMEM0XHUzMDZGXHUzMDBDXHUzMDZBXHUzMDY3XHUzMDhCXHUzMDBEXHUzMEFBXHUzMEQ1XHU0RTJEXHUzMDYwXHUzMDg4Jywgbm9ybVgsIG5vcm1ZIC0gMC4wOCk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgbm93ID0gdGhpcy50aW1lLm5vdztcbiAgICBpZiAoIWlzUnViIHx8IG5vdyAtIHRoaXMubGFzdFBldFNmeEF0ID4gMjYwKSB7XG4gICAgICB0aGlzLmxhc3RQZXRTZnhBdCA9IG5vdztcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncGV0Jyk7XG4gICAgICB0aGlzLnNldHRpbmdzLmFmZmVjdGlvbiArPSAxO1xuICAgICAgdGhpcy5lbWl0U3RhdGVDaGFuZ2UoKTtcbiAgICB9XG5cbiAgICBpZiAoIWlzUnViIHx8IG5vdyAtIHRoaXMubGFzdFBldFBhcnRpY2xlQXQgPiAxNDApIHtcbiAgICAgIHRoaXMubGFzdFBldFBhcnRpY2xlQXQgPSBub3c7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdFbW9qaXMobm9ybVgsIG5vcm1ZIC0gMC4wMywgWydcdUQ4M0RcdURDOTYnLCAnXHUyNzI4JywgJ1x1RDgzRFx1REUwQScsICdcdUQ4M0NcdURGMzgnLCAnXHUyNjZBJ10sIGlzUnViID8gMiA6IDQpO1xuICAgIH1cblxuICAgIC8vIEJvdW5jZSByZWFjdGluZyBpdGVtIChhbmQgaXRzIGNoYXJhY3RlciBncm91cCBpZiBhcHBsaWNhYmxlKVxuICAgIGNvbnN0IHJlYWN0SWRzID1cbiAgICAgIGl0ZW0uZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInXG4gICAgICAgID8gdGhpcy5pdGVtcy5maWx0ZXIoKGl0KSA9PiBpdC5ncm91cFRhZyA9PT0gJ2NoYXJhY3RlcicpLm1hcCgoaXQpID0+IGl0LmlkKVxuICAgICAgICA6IFtpdGVtLmlkXTtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIHJlYWN0SWRzKSB7XG4gICAgICBjb25zdCBlbnRyeSA9IHRoaXMuc3ByaXRlTWFwLmdldChpZCk7XG4gICAgICBpZiAoZW50cnkpIHtcbiAgICAgICAgZW50cnkucmVhY3RUaW1lciA9IDAuMjU7XG4gICAgICAgIGVudHJ5LnJlYWN0U2NhbGVCb29zdCA9IDAuMDk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuaXNDaGFyYWN0ZXJJdGVtKGl0ZW0pKSB7XG4gICAgICB0aGlzLnBhdXNlQ2hhcmFjdGVyV2FuZGVyQnJpZWZseShpc1J1YiA/IDAuNiA6IDEuMCk7XG4gICAgICB0aGlzLmFjdGl2ZUV4cHJlc3Npb24gPSAnaGFwcHknO1xuICAgICAgdGhpcy5hY3RpdmVFeHByZXNzaW9uVGltZXIgPSBpc1J1YiA/IDEuNCA6IDEuODtcbiAgICAgIHRoaXMucmVmcmVzaEFsbFRyYW5zZm9ybXMoKTtcbiAgICB9XG5cbiAgICBpZiAoIWlzUnViKSB7XG4gICAgICBjb25zdCBsaW5lcyA9IFsnXHUzMDZBXHUzMDY3XHUzMDZBXHUzMDY3XHUzMDQ2XHUzMDhDXHUzMDU3XHUzMDQ0XHUyNjZBJywgJ1x1MzA0OFx1MzA3OFx1MzA3OFx1MzAwMVx1MzA3RFx1MzA0Qlx1MzA3RFx1MzA0Qlx1MjY2MScsICdcdTMwOEZcdTMwNDFcdTMwMDFcdTMwNkFcdTMwNjdcdTMwNjZcdTMwNEZcdTMwOENcdTMwNUZcdUZGMDEnLCAnXHUzMDU0XHUzMDREXHUzMDUyXHUzMDkzXHUzMDFDXHUyNzI4J107XG4gICAgICBjb25zdCBtc2cgPSBsaW5lc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBsaW5lcy5sZW5ndGgpXTtcbiAgICAgIHRoaXMuc2hvd1NwZWVjaEJ1YmJsZShtc2csIGl0ZW0ueCwgaXRlbS55IC0gMC4xNik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyRmVlZFJlYWN0aW9uKHRhcmdldDogUm9vbUl0ZW1EYXRhLCBmb29kPzogUm9vbUl0ZW1EYXRhKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNldHRpbmdzLmdsb2JhbEZlZWRFbmFibGVkIHx8ICF0YXJnZXQuY2FyZS5mZWVkYWJsZSkge1xuICAgICAgdGhpcy5zaG93U3BlZWNoQnViYmxlKCdcdTMwMENcdTMwNTRcdTMwNkZcdTMwOTNcdTMwMERcdTUzQ0RcdTVGRENcdTMwNkZcdTMwQUFcdTMwRDVcdTRFMkRcdTMwNjBcdTMwODgnLCB0YXJnZXQueCwgdGFyZ2V0LnkgLSAwLjE0KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2ZlZWQnKTtcbiAgICB0aGlzLnNldHRpbmdzLmFmZmVjdGlvbiArPSAyO1xuICAgIHRoaXMuZW1pdFN0YXRlQ2hhbmdlKCk7XG5cbiAgICBjb25zdCBlbW9qaXMgPSBmb29kPy50ZXh0dXJlS2V5ID09PSAnZm9vZF9wdWRkaW5nJ1xuICAgICAgPyBbJ1x1RDgzQ1x1REY2RScsICdcdUQ4M0RcdURDOTYnLCAnXHVEODNEXHVERTBCJywgJ1x1MjcyOCddXG4gICAgICA6IGZvb2Q/LnRleHR1cmVLZXkgPT09ICdmb29kX3BhbmNha2UnXG4gICAgICA/IFsnXHVEODNFXHVERDVFJywgJ1x1RDgzRFx1REM5NicsICdcdUQ4M0RcdURFMEInLCAnXHVEODNDXHVERjUzJ11cbiAgICAgIDogWydcdUQ4M0NcdURGNzAnLCAnXHVEODNEXHVEQzk2JywgJ1x1RDgzRFx1REUwQicsICdcdTI3MjgnXTtcblxuICAgIHRoaXMuc3Bhd25GbG9hdGluZ0Vtb2ppcyh0YXJnZXQueCwgdGFyZ2V0LnkgLSAwLjA4LCBlbW9qaXMsIDUpO1xuXG4gICAgY29uc3QgcmVhY3RJZHMgPVxuICAgICAgdGFyZ2V0Lmdyb3VwVGFnID09PSAnY2hhcmFjdGVyJ1xuICAgICAgICA/IHRoaXMuaXRlbXMuZmlsdGVyKChpdCkgPT4gaXQuZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInKS5tYXAoKGl0KSA9PiBpdC5pZClcbiAgICAgICAgOiBbdGFyZ2V0LmlkXTtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIHJlYWN0SWRzKSB7XG4gICAgICBjb25zdCBlbnRyeSA9IHRoaXMuc3ByaXRlTWFwLmdldChpZCk7XG4gICAgICBpZiAoZW50cnkpIHtcbiAgICAgICAgZW50cnkucmVhY3RUaW1lciA9IDAuMzY7XG4gICAgICAgIGVudHJ5LnJlYWN0U2NhbGVCb29zdCA9IDAuMTQ7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuaXNDaGFyYWN0ZXJJdGVtKHRhcmdldCkpIHtcbiAgICAgIHRoaXMucGF1c2VDaGFyYWN0ZXJXYW5kZXJCcmllZmx5KDEuMik7XG4gICAgICB0aGlzLmFjdGl2ZUV4cHJlc3Npb24gPSAnZWF0JztcbiAgICAgIHRoaXMuYWN0aXZlRXhwcmVzc2lvblRpbWVyID0gMi4wO1xuICAgICAgdGhpcy5yZWZyZXNoQWxsVHJhbnNmb3JtcygpO1xuICAgIH1cblxuICAgIGNvbnN0IGxpbmVzID0gWydcdTMwODJcdTMwNTBcdTMwODJcdTMwNTBcdTIwMjZcdTMwNEFcdTMwNDRcdTMwNTdcdTMwNDRcdUZGMDEnLCAnXHUzMDQyXHUzMDdFXHUzMDRGXHUzMDY2XHUzMDU3XHUzMDQyXHUzMDhGXHUzMDVCXHUzMDFDXHUyNjZBJywgJ1x1MzA1NFx1MzA2MVx1MzA1RFx1MzA0Nlx1MzA1NVx1MzA3RVx1MjY2MScsICdcdTMwN0JcdTMwNjNcdTMwN0FcdTMwNENcdTg0M0RcdTMwNjFcdTMwNURcdTMwNDZcdTI3MjgnXTtcbiAgICB0aGlzLnNob3dTcGVlY2hCdWJibGUobGluZXNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogbGluZXMubGVuZ3RoKV0sIHRhcmdldC54LCB0YXJnZXQueSAtIDAuMTgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nRW1vamlzKG5vcm1YOiBudW1iZXIsIG5vcm1ZOiBudW1iZXIsIHBvb2w6IHN0cmluZ1tdLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcG9zID0gdGhpcy5ub3JtVG9TY3JlZW4obm9ybVgsIG5vcm1ZKTtcbiAgICBjb25zdCBiYXNlWCA9IHBvcy54O1xuICAgIGNvbnN0IGJhc2VZID0gcG9zLnk7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGVtb2ppID0gcG9vbFtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwb29sLmxlbmd0aCldO1xuICAgICAgY29uc3Qgb2Zmc2V0WCA9IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDcwO1xuICAgICAgY29uc3Qgb2Zmc2V0WSA9IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDI0O1xuICAgICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoYmFzZVggKyBvZmZzZXRYLCBiYXNlWSArIG9mZnNldFksIGVtb2ppLCB7XG4gICAgICAgICAgZm9udFNpemU6IGAkezIyICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogMTApfXB4YCxcbiAgICAgICAgICBmb250RmFtaWx5OiAnc2Fucy1zZXJpZicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0RGVwdGgoODIwMCk7XG5cbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgICAgeTogdHh0LnkgLSAoNTUgKyBNYXRoLnJhbmRvbSgpICogNDUpLFxuICAgICAgICB4OiB0eHQueCArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDI4LFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgc2NhbGU6IDEuMjUsXG4gICAgICAgIGR1cmF0aW9uOiA4NTAgKyBNYXRoLnJhbmRvbSgpICogMzUwLFxuICAgICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNob3dTcGVlY2hCdWJibGUobWVzc2FnZTogc3RyaW5nLCBub3JtWDogbnVtYmVyLCBub3JtWTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zcGVlY2hCdWJibGVDb250YWluZXI/LmRlc3Ryb3koKTtcbiAgICBjb25zdCB7IHcsIGggfSA9IHRoaXMuZ2V0Um9vbU1ldHJpY3MoKTtcbiAgICBjb25zdCBwb3MgPSB0aGlzLm5vcm1Ub1NjcmVlbihub3JtWCwgbm9ybVkpO1xuICAgIGNvbnN0IGJ4ID0gUGhhc2VyLk1hdGguQ2xhbXAocG9zLngsIDEyMCwgdyAtIDEyMCk7XG4gICAgY29uc3QgYnkgPSBQaGFzZXIuTWF0aC5DbGFtcChwb3MueSwgNzAsIGggLSA2MCk7XG5cbiAgICBjb25zdCB0ZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsIG1lc3NhZ2UsIHtcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBcIkhpcmFnaW5vIE1hcnUgR290aGljIFByb05cIiwgXCJJUEEgUFx1MzBCNFx1MzBCN1x1MzBDM1x1MzBBRlwiLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgY29sb3I6ICcjNTkzZTM0JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgcGFkWCA9IDE0O1xuICAgIGNvbnN0IHBhZFkgPSA4O1xuICAgIGNvbnN0IGJ3ID0gdGV4dC53aWR0aCArIHBhZFggKiAyO1xuICAgIGNvbnN0IGJoID0gdGV4dC5oZWlnaHQgKyBwYWRZICogMjtcblxuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBiZy5maWxsU3R5bGUoMHhmZmZhZjQsIDAuOTYpO1xuICAgIGJnLmxpbmVTdHlsZSgyLCAweGQ5YjhhNiwgMSk7XG4gICAgYmcuZmlsbFJvdW5kZWRSZWN0KC1idyAvIDIsIC1iaCAvIDIsIGJ3LCBiaCwgMTQpO1xuICAgIGJnLnN0cm9rZVJvdW5kZWRSZWN0KC1idyAvIDIsIC1iaCAvIDIsIGJ3LCBiaCwgMTQpO1xuXG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKGJ4LCBieSwgW2JnLCB0ZXh0XSkuc2V0RGVwdGgoODMwMCk7XG4gICAgdGhpcy5zcGVlY2hCdWJibGVDb250YWluZXIgPSBjb250YWluZXI7XG4gICAgdGhpcy5zcGVlY2hCdWJibGVUaW1lciA9IDIuMDtcblxuICAgIGNvbnRhaW5lci5zZXRTY2FsZSgwLjgpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBjb250YWluZXIsXG4gICAgICBzY2FsZTogMSxcbiAgICAgIGR1cmF0aW9uOiAxNjAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc2ltQWR2YW5jZShkZWx0YSAvIDEwMDApO1xuICB9XG5cbiAgcHVibGljIHNpbUFkdmFuY2UoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghTnVtYmVyLmlzRmluaXRlKGR0KSB8fCBkdCA8PSAwKSByZXR1cm47XG4gICAgbGV0IHJlbWFpbmluZyA9IE1hdGgubWluKGR0LCA2MCk7XG4gICAgd2hpbGUgKHJlbWFpbmluZyA+IDApIHtcbiAgICAgIGNvbnN0IHN0ZXAgPSBNYXRoLm1pbigwLjA1LCByZW1haW5pbmcpO1xuICAgICAgdGhpcy5zdGVwU2ltdWxhdGlvbihzdGVwKTtcbiAgICAgIHJlbWFpbmluZyAtPSBzdGVwO1xuICAgIH1cbiAgICB0aGlzLnJlZnJlc2hBbGxUcmFuc2Zvcm1zKCk7XG4gIH1cblxuICBwcml2YXRlIHBpY2tXYW5kZXJUYXJnZXQoY3VyWDogbnVtYmVyLCBjdXJZOiBudW1iZXIsIHJhbmdlOiBudW1iZXIpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IG1pblggPSAwLjE2O1xuICAgIGNvbnN0IG1heFggPSAwLjg0O1xuICAgIGNvbnN0IG1pblkgPSAwLjQ4O1xuICAgIGNvbnN0IG1heFkgPSAwLjgwO1xuICAgIGNvbnN0IHNwcmVhZFggPSBQaGFzZXIuTWF0aC5DbGFtcCgwLjA4ICsgcmFuZ2UgKiAwLjAxNCwgMC4xLCAwLjM2KTtcbiAgICBjb25zdCBzcHJlYWRZID0gUGhhc2VyLk1hdGguQ2xhbXAoMC4wNCArIHJhbmdlICogMC4wMDYsIDAuMDUsIDAuMTYpO1xuXG4gICAgbGV0IHR4ID0gY3VyWDtcbiAgICBsZXQgdHkgPSBjdXJZO1xuICAgIGZvciAobGV0IGF0dGVtcHQgPSAwOyBhdHRlbXB0IDwgNjsgYXR0ZW1wdCsrKSB7XG4gICAgICBjb25zdCBjYW5kWCA9IFBoYXNlci5NYXRoLkNsYW1wKGN1clggKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIHNwcmVhZFgsIG1pblgsIG1heFgpO1xuICAgICAgY29uc3QgY2FuZFkgPSBQaGFzZXIuTWF0aC5DbGFtcChjdXJZICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBzcHJlYWRZLCBtaW5ZLCBtYXhZKTtcbiAgICAgIGlmIChNYXRoLmh5cG90KGNhbmRYIC0gY3VyWCwgY2FuZFkgLSBjdXJZKSA+PSAwLjA2IHx8IGF0dGVtcHQgPT09IDUpIHtcbiAgICAgICAgdHggPSBjYW5kWDtcbiAgICAgICAgdHkgPSBjYW5kWTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB7IHg6IHR4LCB5OiB0eSB9O1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwU2ltdWxhdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkVGltZSArPSBkdDtcblxuICAgIGlmICh0aGlzLmFjdGl2ZUV4cHJlc3Npb25UaW1lciA+IDApIHtcbiAgICAgIHRoaXMuYWN0aXZlRXhwcmVzc2lvblRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5hY3RpdmVFeHByZXNzaW9uVGltZXIgLSBkdCk7XG4gICAgICBpZiAodGhpcy5hY3RpdmVFeHByZXNzaW9uVGltZXIgPT09IDApIHtcbiAgICAgICAgdGhpcy5hY3RpdmVFeHByZXNzaW9uID0gbnVsbDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5zcGVlY2hCdWJibGVUaW1lciA+IDAgJiYgdGhpcy5zcGVlY2hCdWJibGVDb250YWluZXIpIHtcbiAgICAgIHRoaXMuc3BlZWNoQnViYmxlVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5zcGVlY2hCdWJibGVUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuc3BlZWNoQnViYmxlQ29udGFpbmVyLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5zcGVlY2hCdWJibGVDb250YWluZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgYW5jaG9ySXRlbSA9IHRoaXMuZ2V0Q2hhcmFjdGVyQW5jaG9ySXRlbSgpO1xuICAgIGNvbnN0IGhhc0NoYXJBbmNob3JXYW5kZXIgPSBCb29sZWFuKGFuY2hvckl0ZW0gJiYgYW5jaG9ySXRlbS5tb3Rpb24udHlwZSA9PT0gJ3dhbmRlcicpO1xuXG4gICAgZm9yIChjb25zdCBlbnRyeSBvZiB0aGlzLnNwcml0ZU1hcC52YWx1ZXMoKSkge1xuICAgICAgaWYgKGVudHJ5LnJlYWN0VGltZXIgPiAwKSB7XG4gICAgICAgIGVudHJ5LnJlYWN0VGltZXIgPSBNYXRoLm1heCgwLCBlbnRyeS5yZWFjdFRpbWVyIC0gZHQpO1xuICAgICAgICBpZiAoZW50cnkucmVhY3RUaW1lciA9PT0gMCkgZW50cnkucmVhY3RTY2FsZUJvb3N0ID0gMDtcbiAgICAgIH1cbiAgICAgIGlmIChlbnRyeS5kYXRhLm1vdGlvbi50eXBlID09PSAnY3cnICYmIGVudHJ5LmRhdGEubW90aW9uLnJhbmdlID4gMCkge1xuICAgICAgICBlbnRyeS5zcGluQW5nbGUgPSAoZW50cnkuc3BpbkFuZ2xlICsgZHQgKiBlbnRyeS5kYXRhLm1vdGlvbi5zcGVlZCAqIGVudHJ5LmRhdGEubW90aW9uLnJhbmdlICogNSkgJSAzNjA7XG4gICAgICB9IGVsc2UgaWYgKGVudHJ5LmRhdGEubW90aW9uLnR5cGUgPT09ICdjY3cnICYmIGVudHJ5LmRhdGEubW90aW9uLnJhbmdlID4gMCkge1xuICAgICAgICBlbnRyeS5zcGluQW5nbGUgPSAoZW50cnkuc3BpbkFuZ2xlIC0gZHQgKiBlbnRyeS5kYXRhLm1vdGlvbi5zcGVlZCAqIGVudHJ5LmRhdGEubW90aW9uLnJhbmdlICogNSkgJSAzNjA7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBlbnRyeS5zcGluQW5nbGUgPSAwO1xuICAgICAgfVxuXG4gICAgICBpZiAoZW50cnkuZGF0YS5tb3Rpb24udHlwZSA9PT0gJ3dhbmRlcicpIHtcbiAgICAgICAgY29uc3QgaXNHcm91cEZvbGxvd2VyID1cbiAgICAgICAgICBoYXNDaGFyQW5jaG9yV2FuZGVyICYmXG4gICAgICAgICAgZW50cnkuZGF0YS5ncm91cFRhZyA9PT0gJ2NoYXJhY3RlcicgJiZcbiAgICAgICAgICBlbnRyeS5kYXRhLmlkICE9PSBhbmNob3JJdGVtIS5pZCAmJlxuICAgICAgICAgIChlbnRyeS5kYXRhLnNsb3QgPT09ICdmYWNlJyB8fCBlbnRyeS5kYXRhLnNsb3QgPT09ICdwYXJ0JyB8fCB0aGlzLnNldHRpbmdzLmdyb3VwTW92ZUNoYXJhY3Rlcik7XG4gICAgICAgIGNvbnN0IGlzRHJhZ2dlZCA9XG4gICAgICAgICAgdGhpcy5kcmFnZ2luZ0l0ZW1JZCAhPT0gbnVsbCAmJiB0aGlzLmRyYWdJbml0aWFsUG9zaXRpb25zLmhhcyhlbnRyeS5kYXRhLmlkKTtcblxuICAgICAgICBpZiAoXG4gICAgICAgICAgaXNHcm91cEZvbGxvd2VyIHx8XG4gICAgICAgICAgaXNEcmFnZ2VkIHx8XG4gICAgICAgICAgdGhpcy5tb2RlID09PSAncGhvdG8nIHx8XG4gICAgICAgICAgZW50cnkuZGF0YS5tb3Rpb24ucmFuZ2UgPD0gMCB8fFxuICAgICAgICAgIGVudHJ5LmRhdGEubW90aW9uLnNwZWVkIDw9IDBcbiAgICAgICAgKSB7XG4gICAgICAgICAgZW50cnkuaXNXYW5kZXJpbmdNb3ZlID0gZmFsc2U7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoZW50cnkud2FuZGVyUGF1c2VUaW1lciA+IDApIHtcbiAgICAgICAgICBlbnRyeS5pc1dhbmRlcmluZ01vdmUgPSBmYWxzZTtcbiAgICAgICAgICBlbnRyeS53YW5kZXJQYXVzZVRpbWVyID0gTWF0aC5tYXgoMCwgZW50cnkud2FuZGVyUGF1c2VUaW1lciAtIGR0KTtcbiAgICAgICAgICBpZiAoZW50cnkud2FuZGVyUGF1c2VUaW1lciA9PT0gMCkge1xuICAgICAgICAgICAgY29uc3QgbmV4dCA9IHRoaXMucGlja1dhbmRlclRhcmdldChlbnRyeS5kYXRhLngsIGVudHJ5LmRhdGEueSwgZW50cnkuZGF0YS5tb3Rpb24ucmFuZ2UpO1xuICAgICAgICAgICAgZW50cnkud2FuZGVyVGFyZ2V0WCA9IG5leHQueDtcbiAgICAgICAgICAgIGVudHJ5LndhbmRlclRhcmdldFkgPSBuZXh0Lnk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZHggPSBlbnRyeS53YW5kZXJUYXJnZXRYIC0gZW50cnkuZGF0YS54O1xuICAgICAgICBjb25zdCBkeSA9IGVudHJ5LndhbmRlclRhcmdldFkgLSBlbnRyeS5kYXRhLnk7XG4gICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG5cbiAgICAgICAgaWYgKGRpc3QgPCAwLjAxMikge1xuICAgICAgICAgIGVudHJ5LmlzV2FuZGVyaW5nTW92ZSA9IGZhbHNlO1xuICAgICAgICAgIGVudHJ5LndhbmRlclBhdXNlVGltZXIgPSAwLjggKyBNYXRoLnJhbmRvbSgpICogMS40O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGVudHJ5LmlzV2FuZGVyaW5nTW92ZSA9IHRydWU7XG4gICAgICAgICAgaWYgKGR4IDwgLTAuMDA4KSB7XG4gICAgICAgICAgICBlbnRyeS53YWxrRmxpcCA9IHRydWU7XG4gICAgICAgICAgfSBlbHNlIGlmIChkeCA+IDAuMDA4KSB7XG4gICAgICAgICAgICBlbnRyeS53YWxrRmxpcCA9IGZhbHNlO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGNvbnN0IHNwZWVkTm9ybSA9ICgwLjA0ICsgZW50cnkuZGF0YS5tb3Rpb24ucmFuZ2UgKiAwLjAwNCkgKiBlbnRyeS5kYXRhLm1vdGlvbi5zcGVlZDtcbiAgICAgICAgICBjb25zdCBzdGVwID0gTWF0aC5taW4oZGlzdCwgc3BlZWROb3JtICogZHQpO1xuICAgICAgICAgIGNvbnN0IHN0ZXBYID0gKGR4IC8gZGlzdCkgKiBzdGVwO1xuICAgICAgICAgIGNvbnN0IHN0ZXBZID0gKGR5IC8gZGlzdCkgKiBzdGVwO1xuXG4gICAgICAgICAgZW50cnkuZGF0YS54ID0gUGhhc2VyLk1hdGguQ2xhbXAoZW50cnkuZGF0YS54ICsgc3RlcFgsIDAuMTIsIDAuODgpO1xuICAgICAgICAgIGVudHJ5LmRhdGEueSA9IFBoYXNlci5NYXRoLkNsYW1wKGVudHJ5LmRhdGEueSArIHN0ZXBZLCAwLjE4LCAwLjg4KTtcblxuICAgICAgICAgIGlmIChlbnRyeS5kYXRhLmdyb3VwVGFnID09PSAnY2hhcmFjdGVyJykge1xuICAgICAgICAgICAgZm9yIChjb25zdCBvdGhlciBvZiB0aGlzLml0ZW1zKSB7XG4gICAgICAgICAgICAgIGlmIChvdGhlci5pZCA9PT0gZW50cnkuZGF0YS5pZCB8fCBvdGhlci5ncm91cFRhZyAhPT0gJ2NoYXJhY3RlcicpIGNvbnRpbnVlO1xuICAgICAgICAgICAgICBjb25zdCBzaG91bGRGb2xsb3cgPVxuICAgICAgICAgICAgICAgIHRoaXMuc2V0dGluZ3MuZ3JvdXBNb3ZlQ2hhcmFjdGVyIHx8XG4gICAgICAgICAgICAgICAgKGVudHJ5LmRhdGEuaWQgPT09IGFuY2hvckl0ZW0/LmlkICYmIChvdGhlci5zbG90ID09PSAnZmFjZScgfHwgb3RoZXIuc2xvdCA9PT0gJ3BhcnQnKSk7XG4gICAgICAgICAgICAgIGlmIChzaG91bGRGb2xsb3cpIHtcbiAgICAgICAgICAgICAgICBvdGhlci54ID0gUGhhc2VyLk1hdGguQ2xhbXAob3RoZXIueCArIHN0ZXBYLCAwLjA4LCAwLjkyKTtcbiAgICAgICAgICAgICAgICBvdGhlci55ID0gUGhhc2VyLk1hdGguQ2xhbXAob3RoZXIueSArIHN0ZXBZLCAwLjEyLCAwLjkyKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZW50cnkuaXNXYW5kZXJpbmdNb3ZlID0gZmFsc2U7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlRW50cnlNb3Rpb24oXG4gICAgZW50cnk6IFNwcml0ZUVudHJ5LFxuICAgIHJvb21TY2FsZTogbnVtYmVyLFxuICAgIHQ6IG51bWJlcixcbiAgICB3YWxrRmxpcE92ZXJyaWRlPzogYm9vbGVhblxuICApOiB7IG94OiBudW1iZXI7IG95OiBudW1iZXI7IGFuZ2xlOiBudW1iZXI7IHJlYWN0UHVsc2U6IG51bWJlciB9IHtcbiAgICBjb25zdCB7IGRhdGEsIHBoYXNlIH0gPSBlbnRyeTtcbiAgICBjb25zdCBtID0gZGF0YS5tb3Rpb247XG4gICAgY29uc3QgZGlyU2lnbiA9ICh3YWxrRmxpcE92ZXJyaWRlID8/IGVudHJ5LndhbGtGbGlwKSA/IC0xIDogMTtcblxuICAgIGxldCBveCA9IDA7XG4gICAgbGV0IG95ID0gMDtcbiAgICBsZXQgYW5nbGUgPSAwO1xuXG4gICAgaWYgKG0udHlwZSA9PT0gJ2JvYicpIHtcbiAgICAgIG95ID0gTWF0aC5zaW4odCAqIG0uc3BlZWQgKiAyLjUgKyBwaGFzZSkgKiBtLnJhbmdlICogcm9vbVNjYWxlO1xuICAgIH0gZWxzZSBpZiAobS50eXBlID09PSAnc3dheScpIHtcbiAgICAgIG94ID0gZGlyU2lnbiAqIE1hdGguc2luKHQgKiBtLnNwZWVkICogMi4xICsgcGhhc2UpICogbS5yYW5nZSAqIHJvb21TY2FsZTtcbiAgICAgIGFuZ2xlID0gZGlyU2lnbiAqIE1hdGguc2luKHQgKiBtLnNwZWVkICogMi4xICsgcGhhc2UpICogTWF0aC5taW4oOCwgbS5yYW5nZSAqIDAuNDUpO1xuICAgIH0gZWxzZSBpZiAobS50eXBlID09PSAnY3cnIHx8IG0udHlwZSA9PT0gJ2NjdycpIHtcbiAgICAgIGFuZ2xlID0gZGlyU2lnbiAqIGVudHJ5LnNwaW5BbmdsZTtcbiAgICB9IGVsc2UgaWYgKG0udHlwZSA9PT0gJ3dhbmRlcicgJiYgbS5yYW5nZSA+IDApIHtcbiAgICAgIGlmIChlbnRyeS5pc1dhbmRlcmluZ01vdmUpIHtcbiAgICAgICAgY29uc3Qgd2Fsa1BoYXNlID0gdCAqIG0uc3BlZWQgKiA4LjAgKyBwaGFzZTtcbiAgICAgICAgb3kgPSAtTWF0aC5hYnMoTWF0aC5zaW4od2Fsa1BoYXNlKSkgKiBNYXRoLm1pbigxMiwgMyArIG0ucmFuZ2UgKiAwLjQ1KSAqIHJvb21TY2FsZTtcbiAgICAgICAgYW5nbGUgPSBkaXJTaWduICogTWF0aC5zaW4od2Fsa1BoYXNlKSAqIE1hdGgubWluKDgsIDIuNSArIG0ucmFuZ2UgKiAwLjI1KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGlkbGVQaGFzZSA9IHQgKiBtLnNwZWVkICogMi41ICsgcGhhc2U7XG4gICAgICAgIG95ID0gTWF0aC5zaW4oaWRsZVBoYXNlKSAqIE1hdGgubWluKDYsIDEuNSArIG0ucmFuZ2UgKiAwLjI1KSAqIHJvb21TY2FsZTtcbiAgICAgICAgYW5nbGUgPSBkaXJTaWduICogTWF0aC5zaW4oaWRsZVBoYXNlICogMC42KSAqIE1hdGgubWluKDMsIG0ucmFuZ2UgKiAwLjE1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCByZWFjdFB1bHNlID1cbiAgICAgIGVudHJ5LnJlYWN0VGltZXIgPiAwID8gTWF0aC5zaW4oKGVudHJ5LnJlYWN0VGltZXIgLyAwLjMpICogTWF0aC5QSSkgKiBlbnRyeS5yZWFjdFNjYWxlQm9vc3QgOiAwO1xuXG4gICAgcmV0dXJuIHsgb3gsIG95LCBhbmdsZSwgcmVhY3RQdWxzZSB9O1xuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoQWxsVHJhbnNmb3JtcygpOiB2b2lkIHtcbiAgICBjb25zdCB7IHJvb21TY2FsZSB9ID0gdGhpcy5nZXRSb29tTWV0cmljcygpO1xuICAgIGNvbnN0IHQgPSB0aGlzLmVsYXBzZWRUaW1lO1xuXG4gICAgY29uc3QgYm9keUl0ZW0gPSB0aGlzLmdldENoYXJhY3RlckFuY2hvckl0ZW0oKTtcbiAgICBjb25zdCBib2R5RW50cnkgPSBib2R5SXRlbSA/IHRoaXMuc3ByaXRlTWFwLmdldChib2R5SXRlbS5pZCkgOiB1bmRlZmluZWQ7XG4gICAgY29uc3QgYm9keU1vdGlvbiA9IGJvZHlFbnRyeSA/IHRoaXMuY29tcHV0ZUVudHJ5TW90aW9uKGJvZHlFbnRyeSwgcm9vbVNjYWxlLCB0KSA6IG51bGw7XG4gICAgY29uc3QgYm9keUJhc2UgPSBib2R5RW50cnkgPyB0aGlzLm5vcm1Ub1NjcmVlbihib2R5RW50cnkuZGF0YS54LCBib2R5RW50cnkuZGF0YS55KSA6IG51bGw7XG4gICAgY29uc3QgYWN0aXZlRmFjZSA9IHRoaXMuZ2V0RmFjZUxheWVySXRlbSgpO1xuICAgIGNvbnN0IGZhY2VTaG93c0V4cHJlc3Npb24gPSBCb29sZWFuKFxuICAgICAgYWN0aXZlRmFjZSAmJiBhY3RpdmVGYWNlLnZpc2libGUgIT09IGZhbHNlICYmIHRoaXMuZ2V0RGVzaXJlZEV4cHJlc3Npb24oYWN0aXZlRmFjZSkgIT09IG51bGxcbiAgICApO1xuICAgIGNvbnN0IGNoYXJTdGF0ZSA9IHRoaXMuZ2V0RGVzaXJlZENoYXJhY3RlclN0YXRlKCkgPz8gJ25vcm1hbCc7XG5cbiAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIHRoaXMuc3ByaXRlTWFwLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCB7IGRhdGEsIHNwcml0ZSB9ID0gZW50cnk7XG4gICAgICBjb25zdCBiYXNlUG9zID0gdGhpcy5ub3JtVG9TY3JlZW4oZGF0YS54LCBkYXRhLnkpO1xuXG4gICAgICBsZXQgZmluYWxYID0gYmFzZVBvcy54O1xuICAgICAgbGV0IGZpbmFsWSA9IGJhc2VQb3MueTtcbiAgICAgIGxldCBmaW5hbEFuZ2xlID0gMDtcbiAgICAgIGxldCBmaW5hbFNjYWxlID0gZGF0YS5zY2FsZSAqIHJvb21TY2FsZTtcbiAgICAgIGxldCBmaW5hbEZsaXBYID0gQm9vbGVhbihkYXRhLmZsaXBYKSAhPT0gZW50cnkud2Fsa0ZsaXA7XG5cbiAgICAgIGNvbnN0IGxvY2tUb0JvZHkgPVxuICAgICAgICBCb29sZWFuKGJvZHlFbnRyeSAmJiBib2R5TW90aW9uICYmIGJvZHlCYXNlKSAmJlxuICAgICAgICBlbnRyeSAhPT0gYm9keUVudHJ5ICYmXG4gICAgICAgIGRhdGEuZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInICYmXG4gICAgICAgIChkYXRhLnNsb3QgPT09ICdmYWNlJyB8fFxuICAgICAgICAgIGRhdGEuc2xvdCA9PT0gJ3BhcnQnIHx8XG4gICAgICAgICAgKHRoaXMuc2V0dGluZ3MuZ3JvdXBNb3ZlQ2hhcmFjdGVyICYmXG4gICAgICAgICAgICAoYm9keUVudHJ5IS5kYXRhLm1vdGlvbi50eXBlID09PSAnd2FuZGVyJyB8fFxuICAgICAgICAgICAgICBib2R5RW50cnkhLndhbGtGbGlwIHx8XG4gICAgICAgICAgICAgIGJvZHlFbnRyeSEucmVhY3RUaW1lciA+IDApKSk7XG5cbiAgICAgIGlmIChsb2NrVG9Cb2R5ICYmIGJvZHlFbnRyeSAmJiBib2R5TW90aW9uICYmIGJvZHlCYXNlKSB7XG4gICAgICAgIGNvbnN0IGJvZHlXYWxrRmxpcCA9IGJvZHlFbnRyeS53YWxrRmxpcDtcbiAgICAgICAgY29uc3QgcmVsWFJhdyA9IGJhc2VQb3MueCAtIGJvZHlCYXNlLng7XG4gICAgICAgIGNvbnN0IHJlbFlSYXcgPSBiYXNlUG9zLnkgLSBib2R5QmFzZS55O1xuICAgICAgICBjb25zdCByZWxYID0gYm9keVdhbGtGbGlwID8gLXJlbFhSYXcgOiByZWxYUmF3O1xuICAgICAgICBjb25zdCByZWxZID0gcmVsWVJhdztcbiAgICAgICAgY29uc3QgcmFkID0gKGJvZHlNb3Rpb24uYW5nbGUgKiBNYXRoLlBJKSAvIDE4MDtcbiAgICAgICAgY29uc3QgY29zQSA9IE1hdGguY29zKHJhZCk7XG4gICAgICAgIGNvbnN0IHNpbkEgPSBNYXRoLnNpbihyYWQpO1xuICAgICAgICBjb25zdCBzY2FsZUZhY3RvciA9IDEgKyBib2R5TW90aW9uLnJlYWN0UHVsc2U7XG4gICAgICAgIGNvbnN0IHJvdFggPSAocmVsWCAqIGNvc0EgLSByZWxZICogc2luQSkgKiBzY2FsZUZhY3RvcjtcbiAgICAgICAgY29uc3Qgcm90WSA9IChyZWxYICogc2luQSArIHJlbFkgKiBjb3NBKSAqIHNjYWxlRmFjdG9yO1xuXG4gICAgICAgIGZpbmFsWCA9IGJvZHlCYXNlLnggKyBib2R5TW90aW9uLm94ICsgcm90WDtcbiAgICAgICAgZmluYWxZID0gYm9keUJhc2UueSArIGJvZHlNb3Rpb24ub3kgKyByb3RZO1xuICAgICAgICBmaW5hbEFuZ2xlID0gYm9keU1vdGlvbi5hbmdsZTtcbiAgICAgICAgZmluYWxTY2FsZSA9IGRhdGEuc2NhbGUgKiByb29tU2NhbGUgKiBzY2FsZUZhY3RvcjtcbiAgICAgICAgZmluYWxGbGlwWCA9IEJvb2xlYW4oZGF0YS5mbGlwWCkgIT09IGJvZHlXYWxrRmxpcDtcblxuICAgICAgICBpZiAoZGF0YS5zbG90ID09PSAncGFydCcgJiYgZGF0YS5tb3Rpb24udHlwZSAhPT0gJ25vbmUnICYmIGRhdGEubW90aW9uLnR5cGUgIT09ICd3YW5kZXInKSB7XG4gICAgICAgICAgY29uc3QgbG9jYWxPd24gPSB0aGlzLmNvbXB1dGVFbnRyeU1vdGlvbihlbnRyeSwgcm9vbVNjYWxlLCB0LCBib2R5V2Fsa0ZsaXApO1xuICAgICAgICAgIGZpbmFsWCArPSBsb2NhbE93bi5veDtcbiAgICAgICAgICBmaW5hbFkgKz0gbG9jYWxPd24ub3k7XG4gICAgICAgICAgZmluYWxBbmdsZSArPSBsb2NhbE93bi5hbmdsZTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3Qgb3duID0gdGhpcy5jb21wdXRlRW50cnlNb3Rpb24oZW50cnksIHJvb21TY2FsZSwgdCk7XG4gICAgICAgIGZpbmFsWCA9IGJhc2VQb3MueCArIG93bi5veDtcbiAgICAgICAgZmluYWxZID0gYmFzZVBvcy55ICsgb3duLm95O1xuICAgICAgICBmaW5hbEFuZ2xlID0gb3duLmFuZ2xlO1xuICAgICAgICBmaW5hbFNjYWxlID0gZGF0YS5zY2FsZSAqIHJvb21TY2FsZSAqICgxICsgb3duLnJlYWN0UHVsc2UpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBpc0VtcHR5UGFydCA9IGRhdGEuc2xvdCA9PT0gJ3BhcnQnICYmICFkYXRhLmN1c3RvbURhdGFVcmw7XG4gICAgICBjb25zdCBpc0hpZGRlbkxheWVyID0gZGF0YS52aXNpYmxlID09PSBmYWxzZSB8fCBpc0VtcHR5UGFydDtcblxuICAgICAgaWYgKGRhdGEuc2xvdCA9PT0gJ2ZhY2UnKSB7XG4gICAgICAgIGlmIChpc0hpZGRlbkxheWVyKSB7XG4gICAgICAgICAgc3ByaXRlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbnN0IGRlc2lyZWQgPSB0aGlzLmdldERlc2lyZWRFeHByZXNzaW9uKGRhdGEpO1xuICAgICAgICAgIGlmIChkZXNpcmVkKSB7XG4gICAgICAgICAgICBjb25zdCB0ZXhLZXkgPSBkYXRhLmV4cHJlc3Npb25zPy5bZGVzaXJlZF0/LnRleHR1cmVLZXkgPz8gZGF0YS50ZXh0dXJlS2V5O1xuICAgICAgICAgICAgaWYgKHRoaXMudGV4dHVyZXMuZXhpc3RzKHRleEtleSkpIHtcbiAgICAgICAgICAgICAgaWYgKHNwcml0ZS50ZXh0dXJlLmtleSAhPT0gdGV4S2V5KSB7XG4gICAgICAgICAgICAgICAgc3ByaXRlLnNldFRleHR1cmUodGV4S2V5KTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBzcHJpdGUuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIHNwcml0ZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgc3ByaXRlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgaWYgKGRhdGEuc2xvdCA9PT0gJ2V5ZXMnICYmICFkYXRhLmN1c3RvbURhdGFVcmwgJiYgIWZhY2VTaG93c0V4cHJlc3Npb24pIHtcbiAgICAgICAgICBjb25zdCBkaXNwbGF5S2V5ID0gdGhpcy5yZXNvbHZlUHJlc2V0RXllVGV4dHVyZShkYXRhLnRleHR1cmVLZXksIGNoYXJTdGF0ZSk7XG4gICAgICAgICAgaWYgKHRoaXMudGV4dHVyZXMuZXhpc3RzKGRpc3BsYXlLZXkpICYmIHNwcml0ZS50ZXh0dXJlLmtleSAhPT0gZGlzcGxheUtleSkge1xuICAgICAgICAgICAgc3ByaXRlLnNldFRleHR1cmUoZGlzcGxheUtleSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHNwcml0ZS5zZXRWaXNpYmxlKCFpc0hpZGRlbkxheWVyKTtcbiAgICAgIH1cblxuICAgICAgc3ByaXRlLnNldFBvc2l0aW9uKGZpbmFsWCwgZmluYWxZKTtcbiAgICAgIHNwcml0ZS5zZXRTY2FsZShmaW5hbFNjYWxlKTtcbiAgICAgIHNwcml0ZS5zZXRBbmdsZShmaW5hbEFuZ2xlKTtcbiAgICAgIHNwcml0ZS5zZXRGbGlwWChmaW5hbEZsaXBYKTtcbiAgICAgIHNwcml0ZS5zZXREZXB0aChkYXRhLmRlcHRoKTtcbiAgICB9XG5cbiAgICBjb25zdCBjdXJFeHByID0gdGhpcy5nZXRDdXJyZW50RXhwcmVzc2lvbigpO1xuICAgIGlmIChjdXJFeHByICE9PSB0aGlzLmxhc3REaXNwbGF5ZWRFeHByZXNzaW9uKSB7XG4gICAgICB0aGlzLmxhc3REaXNwbGF5ZWRFeHByZXNzaW9uID0gY3VyRXhwcjtcbiAgICAgIHRoaXMuZW1pdEV4cHJlc3Npb25DaGFuZ2UoKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RpY2tlck1hcC52YWx1ZXMoKSkge1xuICAgICAgY29uc3Qgc3RQb3MgPSB0aGlzLm5vcm1Ub1NjcmVlbihzdC5kYXRhLngsIHN0LmRhdGEueSk7XG4gICAgICBzdC50ZXh0T2JqLnNldFBvc2l0aW9uKHN0UG9zLngsIHN0UG9zLnkpO1xuICAgICAgc3QudGV4dE9iai5zZXRTY2FsZShzdC5kYXRhLnNjYWxlICogcm9vbVNjYWxlKTtcbiAgICB9XG5cbiAgICB0aGlzLnJlZHJhd1NlbGVjdGlvbkJveCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRPcGFxdWVUcmltTm9ybSh0ZXhLZXk6IHN0cmluZyk6IHsgeDA6IG51bWJlcjsgeTA6IG51bWJlcjsgeDE6IG51bWJlcjsgeTE6IG51bWJlciB9IHtcbiAgICBjb25zdCBjYWNoZWQgPSB0aGlzLnRyaW1DYWNoZS5nZXQodGV4S2V5KTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGZhbGxiYWNrID0geyB4MDogMCwgeTA6IDAsIHgxOiAxLCB5MTogMSB9O1xuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHModGV4S2V5KSkgcmV0dXJuIGZhbGxiYWNrO1xuXG4gICAgY29uc3Qgc3JjID0gdGhpcy50ZXh0dXJlcy5nZXQodGV4S2V5KS5nZXRTb3VyY2VJbWFnZSgpIGFzIEhUTUxJbWFnZUVsZW1lbnQgfCBIVE1MQ2FudmFzRWxlbWVudDtcbiAgICBjb25zdCB3ID0gc3JjPy53aWR0aCB8fCAwO1xuICAgIGNvbnN0IGggPSBzcmM/LmhlaWdodCB8fCAwO1xuICAgIGlmICghdyB8fCAhaCkgcmV0dXJuIGZhbGxiYWNrO1xuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2NhbnZhcycpO1xuICAgICAgY2FudmFzLndpZHRoID0gdztcbiAgICAgIGNhbnZhcy5oZWlnaHQgPSBoO1xuICAgICAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gICAgICBpZiAoIWN0eCkgcmV0dXJuIGZhbGxiYWNrO1xuICAgICAgY3R4LmRyYXdJbWFnZShzcmMsIDAsIDApO1xuICAgICAgY29uc3QgZGF0YSA9IGN0eC5nZXRJbWFnZURhdGEoMCwgMCwgdywgaCkuZGF0YTtcbiAgICAgIGxldCBtaW5YID0gdywgbWluWSA9IGgsIG1heFggPSAtMSwgbWF4WSA9IC0xO1xuICAgICAgZm9yIChsZXQgeSA9IDA7IHkgPCBoOyB5ICs9IDIpIHtcbiAgICAgICAgZm9yIChsZXQgeCA9IDA7IHggPCB3OyB4ICs9IDIpIHtcbiAgICAgICAgICBpZiAoZGF0YVsoeSAqIHcgKyB4KSAqIDQgKyAzXSA+IDIwKSB7XG4gICAgICAgICAgICBpZiAoeCA8IG1pblgpIG1pblggPSB4O1xuICAgICAgICAgICAgaWYgKHggPiBtYXhYKSBtYXhYID0geDtcbiAgICAgICAgICAgIGlmICh5IDwgbWluWSkgbWluWSA9IHk7XG4gICAgICAgICAgICBpZiAoeSA+IG1heFkpIG1heFkgPSB5O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKG1heFggPCBtaW5YIHx8IG1heFkgPCBtaW5ZKSByZXR1cm4gZmFsbGJhY2s7XG4gICAgICBjb25zdCBub3JtID0ge1xuICAgICAgICB4MDogbWluWCAvIHcsXG4gICAgICAgIHkwOiBtaW5ZIC8gaCxcbiAgICAgICAgeDE6IChtYXhYICsgMikgLyB3LFxuICAgICAgICB5MTogKG1heFkgKyAyKSAvIGgsXG4gICAgICB9O1xuICAgICAgdGhpcy50cmltQ2FjaGUuc2V0KHRleEtleSwgbm9ybSk7XG4gICAgICByZXR1cm4gbm9ybTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBmYWxsYmFjaztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNob3dTZWxlY3Rpb25Cb3ggPSBmYWxzZTtcblxuICBwdWJsaWMgc2V0U2hvd1NlbGVjdGlvbkJveChzaG93OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zaG93U2VsZWN0aW9uQm94ID0gc2hvdztcbiAgICB0aGlzLnJlZHJhd1NlbGVjdGlvbkJveCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWRyYXdTZWxlY3Rpb25Cb3goKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3Rpb25HcmFwaGljcy5jbGVhcigpO1xuICAgIGlmICghdGhpcy5zaG93U2VsZWN0aW9uQm94IHx8IHRoaXMubW9kZSAhPT0gJ21vdmUnIHx8ICF0aGlzLnNlbGVjdGVkSWQpIHJldHVybjtcbiAgICBjb25zdCBlbnRyeSA9IHRoaXMuc3ByaXRlTWFwLmdldCh0aGlzLnNlbGVjdGVkSWQpO1xuICAgIGlmICghZW50cnkgfHwgIWVudHJ5LnNwcml0ZS52aXNpYmxlKSByZXR1cm47XG5cbiAgICBjb25zdCBib3VuZHMgPSBlbnRyeS5zcHJpdGUuZ2V0Qm91bmRzKCk7XG4gICAgY29uc3QgYWN0aXZlVGV4S2V5ID0gZW50cnkuc3ByaXRlLnRleHR1cmU/LmtleSB8fCBlbnRyeS5kYXRhLnRleHR1cmVLZXk7XG4gICAgY29uc3QgdHJpbSA9IHRoaXMuZ2V0T3BhcXVlVHJpbU5vcm0oYWN0aXZlVGV4S2V5KTtcbiAgICBjb25zdCBpc0ZsaXBwZWQgPSBlbnRyeS5zcHJpdGUuZmxpcFg7XG4gICAgY29uc3QgeDAgPSBpc0ZsaXBwZWQgPyBib3VuZHMueCArICgxIC0gdHJpbS54MSkgKiBib3VuZHMud2lkdGggOiBib3VuZHMueCArIHRyaW0ueDAgKiBib3VuZHMud2lkdGg7XG4gICAgY29uc3QgeDEgPSBpc0ZsaXBwZWQgPyBib3VuZHMueCArICgxIC0gdHJpbS54MCkgKiBib3VuZHMud2lkdGggOiBib3VuZHMueCArIHRyaW0ueDEgKiBib3VuZHMud2lkdGg7XG4gICAgY29uc3QgeTAgPSBib3VuZHMueSArIHRyaW0ueTAgKiBib3VuZHMuaGVpZ2h0O1xuICAgIGNvbnN0IHkxID0gYm91bmRzLnkgKyB0cmltLnkxICogYm91bmRzLmhlaWdodDtcblxuICAgIGNvbnN0IHBhZCA9IDY7XG4gICAgY29uc3QgcnggPSB4MCAtIHBhZDtcbiAgICBjb25zdCByeSA9IHkwIC0gcGFkO1xuICAgIGNvbnN0IHJ3ID0gTWF0aC5tYXgoMTYsIHgxIC0geDAgKyBwYWQgKiAyKTtcbiAgICBjb25zdCByaCA9IE1hdGgubWF4KDE2LCB5MSAtIHkwICsgcGFkICogMik7XG5cbiAgICB0aGlzLnNlbGVjdGlvbkdyYXBoaWNzLmxpbmVTdHlsZSgyLjUsIDB4ZjA2MjkyLCAwLjk1KTtcbiAgICB0aGlzLnNlbGVjdGlvbkdyYXBoaWNzLnN0cm9rZVJvdW5kZWRSZWN0KHJ4LCByeSwgcncsIHJoLCAxMik7XG4gICAgdGhpcy5zZWxlY3Rpb25HcmFwaGljcy5maWxsU3R5bGUoMHhmZmZmZmYsIDAuOTUpO1xuICAgIGNvbnN0IGNvcm5lcnMgPSBbXG4gICAgICBbcngsIHJ5XSxcbiAgICAgIFtyeCArIHJ3LCByeV0sXG4gICAgICBbcngsIHJ5ICsgcmhdLFxuICAgICAgW3J4ICsgcncsIHJ5ICsgcmhdLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBbY3gsIGN5XSBvZiBjb3JuZXJzKSB7XG4gICAgICB0aGlzLnNlbGVjdGlvbkdyYXBoaWNzLmZpbGxDaXJjbGUoY3gsIGN5LCA0KTtcbiAgICAgIHRoaXMuc2VsZWN0aW9uR3JhcGhpY3Muc3Ryb2tlQ2lyY2xlKGN4LCBjeSwgNCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWRyYXdQaG90b0ZyYW1lKCk6IHZvaWQge1xuICAgIHRoaXMucGhvdG9GcmFtZUdyYXBoaWNzLmNsZWFyKCk7XG4gICAgaWYgKHRoaXMubW9kZSAhPT0gJ3Bob3RvJyB8fCB0aGlzLnBob3RvRnJhbWUgPT09ICdub25lJykgcmV0dXJuO1xuICAgIGNvbnN0IHsgdywgaCB9ID0gdGhpcy5nZXRSb29tTWV0cmljcygpO1xuXG4gICAgaWYgKHRoaXMucGhvdG9GcmFtZSA9PT0gJ3BvbGFyb2lkJykge1xuICAgICAgdGhpcy5waG90b0ZyYW1lR3JhcGhpY3MubGluZVN0eWxlKDI2LCAweGZmZmFmNCwgMSk7XG4gICAgICB0aGlzLnBob3RvRnJhbWVHcmFwaGljcy5zdHJva2VSZWN0KDEzLCAxMywgdyAtIDI2LCBoIC0gMjYpO1xuICAgICAgdGhpcy5waG90b0ZyYW1lR3JhcGhpY3MuZmlsbFN0eWxlKDB4ZmZmYWY0LCAxKTtcbiAgICAgIHRoaXMucGhvdG9GcmFtZUdyYXBoaWNzLmZpbGxSZWN0KDAsIGggLSA1NCwgdywgNTQpO1xuICAgICAgdGhpcy5waG90b0ZyYW1lR3JhcGhpY3MubGluZVN0eWxlKDMsIDB4ZDliOGE2LCAwLjkpO1xuICAgICAgdGhpcy5waG90b0ZyYW1lR3JhcGhpY3Muc3Ryb2tlUmVjdCgyNiwgMjYsIHcgLSA1MiwgaCAtIDgwKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMucGhvdG9GcmFtZSA9PT0gJ3JpYmJvbicpIHtcbiAgICAgIHRoaXMucGhvdG9GcmFtZUdyYXBoaWNzLmxpbmVTdHlsZSgxOCwgMHhmZmQzZTIsIDAuOTUpO1xuICAgICAgdGhpcy5waG90b0ZyYW1lR3JhcGhpY3Muc3Ryb2tlUm91bmRlZFJlY3QoOSwgOSwgdyAtIDE4LCBoIC0gMTgsIDI4KTtcbiAgICAgIHRoaXMucGhvdG9GcmFtZUdyYXBoaWNzLmxpbmVTdHlsZSg0LCAweGY0OGZiMSwgMC45NSk7XG4gICAgICB0aGlzLnBob3RvRnJhbWVHcmFwaGljcy5zdHJva2VSb3VuZGVkUmVjdCgyMCwgMjAsIHcgLSA0MCwgaCAtIDQwLCAyMik7XG4gICAgfSBlbHNlIGlmICh0aGlzLnBob3RvRnJhbWUgPT09ICdzcGFya2xlJykge1xuICAgICAgdGhpcy5waG90b0ZyYW1lR3JhcGhpY3MubGluZVN0eWxlKDE0LCAweGZmZjBiOCwgMC45NSk7XG4gICAgICB0aGlzLnBob3RvRnJhbWVHcmFwaGljcy5zdHJva2VSb3VuZGVkUmVjdCg3LCA3LCB3IC0gMTQsIGggLSAxNCwgMjQpO1xuICAgICAgdGhpcy5waG90b0ZyYW1lR3JhcGhpY3MuZmlsbFN0eWxlKDB4ZmZkNTRmLCAwLjkpO1xuICAgICAgY29uc3QgcHRzID0gW1xuICAgICAgICBbMzYsIDM2XSxcbiAgICAgICAgW3cgLSAzNiwgMzZdLFxuICAgICAgICBbMzYsIGggLSAzNl0sXG4gICAgICAgIFt3IC0gMzYsIGggLSAzNl0sXG4gICAgICBdO1xuICAgICAgZm9yIChjb25zdCBbcHgsIHB5XSBvZiBwdHMpIHtcbiAgICAgICAgdGhpcy5waG90b0ZyYW1lR3JhcGhpY3MuZmlsbENpcmNsZShweCwgcHksIDgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgRXhwcmVzc2lvblR5cGUsIFBnMnZTYXZlRGF0YSwgUGFydFNsb3QgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBQcmVzZXRBc3NldCB7XG4gIGtleTogc3RyaW5nO1xuICBsYWJlbDogc3RyaW5nO1xuICBwYXRoOiBzdHJpbmc7XG4gIHNsb3Q/OiBQYXJ0U2xvdDtcbiAgZGVmYXVsdFNjYWxlPzogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEV4cHJlc3Npb25TbG90TWV0YSB7XG4gIHR5cGU6IEV4cHJlc3Npb25UeXBlO1xuICBsYWJlbDogc3RyaW5nO1xuICBoaW50OiBzdHJpbmc7XG4gIGVtb2ppOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBFWFBSRVNTSU9OX1NMT1RTOiBFeHByZXNzaW9uU2xvdE1ldGFbXSA9IFtcbiAgeyB0eXBlOiAnbm9ybWFsJywgbGFiZWw6ICdcdTkwMUFcdTVFMzgnLCBoaW50OiAnXHUzMDQ0XHUzMDY0XHUzMDgyXHUzMDZFXHU5ODU0JywgZW1vamk6ICdcdUQ4M0RcdURFMTAnIH0sXG4gIHsgdHlwZTogJ3dhbGsnLCBsYWJlbDogJ1x1NkI2OVx1MzA0RCcsIGhpbnQ6ICdcdTMwNEFcdTMwNTVcdTMwOTNcdTMwN0RcdTRFMkQnLCBlbW9qaTogJ1x1RDgzRFx1REVCNicgfSxcbiAgeyB0eXBlOiAnaGFwcHknLCBsYWJlbDogJ1x1NTU5Q1x1MzA3MycsIGhpbnQ6ICdcdTMwNkFcdTMwNjdcdTMwODlcdTMwOENcdTY2NDInLCBlbW9qaTogJ1x1RDgzRVx1REQ3MCcgfSxcbiAgeyB0eXBlOiAnZWF0JywgbGFiZWw6ICdcdTMwODJcdTMwNTBcdTMwODJcdTMwNTAnLCBoaW50OiAnXHUzMDU0XHUzMDZGXHUzMDkzXHU2NjQyJywgZW1vamk6ICdcdUQ4M0RcdURFMEInIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgV0FMTFBBUEVSX1BSRVNFVFM6IFByZXNldEFzc2V0W10gPSBbXG4gIHsga2V5OiAnd2FsbF9wYXN0ZWxfY3JlYW0nLCBsYWJlbDogJ1x1MzBEMVx1MzBCOVx1MzBDNlx1MzBFQlx1MzBBRlx1MzBFQVx1MzBGQ1x1MzBFMCcsIHBhdGg6ICdhc3NldHMvYmFja2dyb3VuZHMvd2FsbF9wYXN0ZWxfY3JlYW0ucG5nJyB9LFxuICB7IGtleTogJ3dhbGxfbWludF9jbG91ZHMnLCBsYWJlbDogJ1x1MzBERlx1MzBGM1x1MzBDOFx1MzA0Rlx1MzA4Mlx1N0E3QScsIHBhdGg6ICdhc3NldHMvYmFja2dyb3VuZHMvd2FsbF9taW50X2Nsb3Vkcy5wbmcnIH0sXG4gIHsga2V5OiAnd2FsbF9zYWt1cmFfY2hlY2snLCBsYWJlbDogJ1x1MzA1NVx1MzA0Rlx1MzA4OVx1MzBDMVx1MzBBN1x1MzBDM1x1MzBBRicsIHBhdGg6ICdhc3NldHMvYmFja2dyb3VuZHMvd2FsbF9zYWt1cmFfY2hlY2sucG5nJyB9LFxuICB7IGtleTogJ3dhbGxfbGF2ZW5kZXJfbmlnaHQnLCBsYWJlbDogJ1x1MzBFOVx1MzBEOVx1MzBGM1x1MzBDMFx1MzBGQ1x1NTkxQ1x1N0E3QScsIHBhdGg6ICdhc3NldHMvYmFja2dyb3VuZHMvd2FsbF9sYXZlbmRlcl9uaWdodC5wbmcnIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgRkxPT1JfUFJFU0VUUzogUHJlc2V0QXNzZXRbXSA9IFtcbiAgeyBrZXk6ICdmbG9vcl93YXJtX3dvb2QnLCBsYWJlbDogJ1x1MzA0Mlx1MzA1Rlx1MzA1Rlx1MzA0Qlx1NjcyOFx1NzZFRScsIHBhdGg6ICdhc3NldHMvYmFja2dyb3VuZHMvZmxvb3Jfd2FybV93b29kLnBuZycgfSxcbiAgeyBrZXk6ICdmbG9vcl9wYXN0ZWxfdGlsZScsIGxhYmVsOiAnXHUzMEQxXHUzMEI5XHUzMEM2XHUzMEVCXHUzMEJGXHUzMEE0XHUzMEVCJywgcGF0aDogJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9mbG9vcl9wYXN0ZWxfdGlsZS5wbmcnIH0sXG4gIHsga2V5OiAnZmxvb3JfZmx1ZmZ5X3J1ZycsIGxhYmVsOiAnXHUzMDc1XHUzMDhGXHUzMDc1XHUzMDhGXHUzMEU5XHUzMEIwJywgcGF0aDogJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9mbG9vcl9mbHVmZnlfcnVnLnBuZycgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBCT0RZX1BSRVNFVFM6IFByZXNldEFzc2V0W10gPSBbXG4gIHsga2V5OiAnY2hhcl9ib2R5X2NoaWJpJywgbGFiZWw6ICdcdTMwQzlcdTMwRUNcdTMwQjlcdTMwNjFcdTMwODNcdTMwOTMnLCBwYXRoOiAnYXNzZXRzL3Nwcml0ZXMvY2hhcl9ib2R5X2NoaWJpLnBuZycsIHNsb3Q6ICdib2R5JywgZGVmYXVsdFNjYWxlOiAwLjYyIH0sXG4gIHsga2V5OiAnY2hhcl9ib2R5X3BsdXNoJywgbGFiZWw6ICdcdTMwNEFcdTMwNTlcdTMwOEZcdTMwOEFcdTMwNjFcdTMwODNcdTMwOTMnLCBwYXRoOiAnYXNzZXRzL3Nwcml0ZXMvY2hhcl9ib2R5X3BsdXNoLnBuZycsIHNsb3Q6ICdib2R5JywgZGVmYXVsdFNjYWxlOiAwLjYyIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgRVlFU19QUkVTRVRTOiBQcmVzZXRBc3NldFtdID0gW1xuICB7IGtleTogJ2V5ZXNfc3BhcmtsZScsIGxhYmVsOiAnXHUzMDREXHUzMDg5XHUzMDREXHUzMDg5JywgcGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2V5ZXNfc3BhcmtsZS5wbmcnLCBzbG90OiAnZXllcycsIGRlZmF1bHRTY2FsZTogMC4zMSB9LFxuICB7IGtleTogJ2V5ZXNfd2luaycsIGxhYmVsOiAnXHUzMEE2XHUzMEE0XHUzMEYzXHUzMEFGJywgcGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2V5ZXNfd2luay5wbmcnLCBzbG90OiAnZXllcycsIGRlZmF1bHRTY2FsZTogMC4zMSB9LFxuICB7IGtleTogJ2V5ZXNfc2xlZXB5JywgbGFiZWw6ICdcdTMwNkRcdTMwODBcdTMwNkRcdTMwODAnLCBwYXRoOiAnYXNzZXRzL3Nwcml0ZXMvZXllc19zbGVlcHkucG5nJywgc2xvdDogJ2V5ZXMnLCBkZWZhdWx0U2NhbGU6IDAuMzEgfSxcbiAgeyBrZXk6ICdleWVzX2NhdCcsIGxhYmVsOiAnXHUzMDZEXHUzMDUzXHUzMDgxJywgcGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2V5ZXNfY2F0LnBuZycsIHNsb3Q6ICdleWVzJywgZGVmYXVsdFNjYWxlOiAwLjMxIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgSEFJUl9QUkVTRVRTOiBQcmVzZXRBc3NldFtdID0gW1xuICB7IGtleTogJ2hhaXJfYm9iX3BpbmsnLCBsYWJlbDogJ1x1MzBENFx1MzBGM1x1MzBBRlx1MzBEQ1x1MzBENicsIHBhdGg6ICdhc3NldHMvc3ByaXRlcy9oYWlyX2JvYl9waW5rLnBuZycsIHNsb3Q6ICdoYWlyJywgZGVmYXVsdFNjYWxlOiAwLjU2IH0sXG4gIHsga2V5OiAnaGFpcl90d2ludGFpbHNfbWludCcsIGxhYmVsOiAnXHUzMERGXHUzMEYzXHUzMEM4XHUzMEM0XHUzMEE0XHUzMEYzXHUzMEM2JywgcGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2hhaXJfdHdpbnRhaWxzX21pbnQucG5nJywgc2xvdDogJ2hhaXInLCBkZWZhdWx0U2NhbGU6IDAuNTYgfSxcbiAgeyBrZXk6ICdoYWlyX2ZsdWZmeV9ob25leScsIGxhYmVsOiAnXHUzMENGXHUzMENCXHUzMEZDXHUzMEE2XHUzMEE3XHUzMEZDXHUzMEQ2JywgcGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2hhaXJfZmx1ZmZ5X2hvbmV5LnBuZycsIHNsb3Q6ICdoYWlyJywgZGVmYXVsdFNjYWxlOiAwLjU2IH0sXG5dO1xuXG5leHBvcnQgY29uc3QgQUNDRVNTT1JZX1BSRVNFVFM6IFByZXNldEFzc2V0W10gPSBbXG4gIHsga2V5OiAnYWNjX3JpYmJvbicsIGxhYmVsOiAnXHUzMEI1XHUzMEM2XHUzMEYzXHUzMEVBXHUzMERDXHUzMEYzJywgcGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2FjY19yaWJib24ucG5nJywgc2xvdDogJ2FjY2Vzc29yeScsIGRlZmF1bHRTY2FsZTogMC4yMiB9LFxuICB7IGtleTogJ2FjY19jYXRlYXJzJywgbGFiZWw6ICdcdTMwNkRcdTMwNTNcdTMwN0ZcdTMwN0YnLCBwYXRoOiAnYXNzZXRzL3Nwcml0ZXMvYWNjX2NhdGVhcnMucG5nJywgc2xvdDogJ2FjY2Vzc29yeScsIGRlZmF1bHRTY2FsZTogMC40NCB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEZVUk5JVFVSRV9QUkVTRVRTOiBQcmVzZXRBc3NldFtdID0gW1xuICB7IGtleTogJ2Z1cm5fY3VzaGlvbicsIGxhYmVsOiAnXHU0RTM4XHUzMEFGXHUzMEMzXHUzMEI3XHUzMEU3XHUzMEYzJywgcGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2Z1cm5fY3VzaGlvbi5wbmcnLCBzbG90OiAnZnVybml0dXJlJywgZGVmYXVsdFNjYWxlOiAwLjQ2IH0sXG4gIHsga2V5OiAnZnVybl90YWJsZScsIGxhYmVsOiAnXHUzMERGXHUzMENCXHUzMEM2XHUzMEZDXHUzMEQ2XHUzMEVCJywgcGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2Z1cm5fdGFibGUucG5nJywgc2xvdDogJ2Z1cm5pdHVyZScsIGRlZmF1bHRTY2FsZTogMC40NSB9LFxuICB7IGtleTogJ2Z1cm5fcGxhbnQnLCBsYWJlbDogJ1x1MzA2Qlx1MzA2M1x1MzA1M1x1MzA4QVx1OTI2Mlx1NjkwRFx1MzA0OCcsIHBhdGg6ICdhc3NldHMvc3ByaXRlcy9mdXJuX3BsYW50LnBuZycsIHNsb3Q6ICdmdXJuaXR1cmUnLCBkZWZhdWx0U2NhbGU6IDAuMzYgfSxcbiAgeyBrZXk6ICdmdXJuX2JlZCcsIGxhYmVsOiAnXHUzMDgyXHUzMDUzXHUzMDgyXHUzMDUzXHUzMEQ5XHUzMEMzXHUzMEM5JywgcGF0aDogJ2Fzc2V0cy9zcHJpdGVzL2Z1cm5fYmVkLnBuZycsIHNsb3Q6ICdmdXJuaXR1cmUnLCBkZWZhdWx0U2NhbGU6IDAuNDQgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBGT09EX1BSRVNFVFM6IFByZXNldEFzc2V0W10gPSBbXG4gIHsga2V5OiAnZm9vZF9ib3dsJywgbGFiZWw6ICdcdTY2MUZcdTMwQUZcdTMwQzNcdTMwQURcdTMwRkNcdTc2QkYnLCBwYXRoOiAnYXNzZXRzL3Nwcml0ZXMvZm9vZF9ib3dsLnBuZycsIHNsb3Q6ICdmb29kJywgZGVmYXVsdFNjYWxlOiAwLjM0IH0sXG4gIHsga2V5OiAnZm9vZF9wYW5jYWtlJywgbGFiZWw6ICdcdTMwRDFcdTMwRjNcdTMwQjFcdTMwRkNcdTMwQUQnLCBwYXRoOiAnYXNzZXRzL3Nwcml0ZXMvZm9vZF9wYW5jYWtlLnBuZycsIHNsb3Q6ICdmb29kJywgZGVmYXVsdFNjYWxlOiAwLjM0IH0sXG4gIHsga2V5OiAnZm9vZF9wdWRkaW5nJywgbGFiZWw6ICdcdTMwRDdcdTMwRUFcdTMwRjNcdTMwQTJcdTMwRTlcdTMwRTJcdTMwRkNcdTMwQzknLCBwYXRoOiAnYXNzZXRzL3Nwcml0ZXMvZm9vZF9wdWRkaW5nLnBuZycsIHNsb3Q6ICdmb29kJywgZGVmYXVsdFNjYWxlOiAwLjM0IH0sXG5dO1xuXG5leHBvcnQgY29uc3QgQUxMX1NQUklURV9QUkVTRVRTOiBQcmVzZXRBc3NldFtdID0gW1xuICAuLi5CT0RZX1BSRVNFVFMsXG4gIC4uLkVZRVNfUFJFU0VUUyxcbiAgLi4uSEFJUl9QUkVTRVRTLFxuICAuLi5BQ0NFU1NPUllfUFJFU0VUUyxcbiAgLi4uRlVSTklUVVJFX1BSRVNFVFMsXG4gIC4uLkZPT0RfUFJFU0VUUyxcbl07XG5cbmV4cG9ydCBjb25zdCBQSE9UT19TVElDS0VSUyA9IFsnXHVEODNEXHVEQzk2JywgJ1x1MjcyOCcsICdcdUQ4M0NcdURGMzgnLCAnXHVEODNDXHVERjgwJywgJ1x1RDgzRFx1REMzRScsICdcdUQ4M0NcdURGNTMnLCAnXHUyQjUwJywgJ1x1RDgzQ1x1REZCNSddO1xuXG5leHBvcnQgY29uc3QgUEFSVF9MQVlFUl9OQU1FX1BSRVNFVFM6IHN0cmluZ1tdID0gW1xuICAnXHU1REU2XHU4REIzJyxcbiAgJ1x1NTNGM1x1OERCMycsXG4gICdcdTgwRjRcdTRGNTMnLFxuICAnXHU1REU2XHU4MTU1JyxcbiAgJ1x1NTNGM1x1ODE1NScsXG4gICdcdTk4NTQnLFxuICAnXHU5QUVBXHUzMDZFXHU2QkRCKDEpJyxcbiAgJ1x1OUFFQVx1MzA2RVx1NkJEQigyKScsXG5dO1xuXG5leHBvcnQgY29uc3QgTU9USU9OX0xBQkVMUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgd2FuZGVyOiAnXHU4MUVBXHU1MkQ1XHUzMDY3XHUzMDRBXHUzMDU1XHUzMDkzXHUzMDdEJyxcbiAgYm9iOiAnXHU0RTBBXHU0RTBCXHUzMDZCXHUzMDg2XHUzMDhDXHUzMDhCJyxcbiAgc3dheTogJ1x1NURFNlx1NTNGM1x1MzA2Qlx1MzA4Nlx1MzA4Q1x1MzA4QicsXG4gIGN3OiAnXHU2NjQyXHU4QTA4XHU1NkRFXHUzMDhBJyxcbiAgY2N3OiAnXHU1M0NEXHU2NjQyXHU4QTA4XHU1NkRFXHUzMDhBJyxcbiAgbm9uZTogJ1x1MzA2QVx1MzA1NycsXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlRGVmYXVsdFJvb21EYXRhKCk6IFBnMnZTYXZlRGF0YSB7XG4gIHJldHVybiB7XG4gICAgZm9ybWF0OiAncGcydicsXG4gICAgdmVyc2lvbjogMSxcbiAgICBzZXR0aW5nczoge1xuICAgICAgd2FsbHBhcGVyS2V5OiAnd2FsbF9wYXN0ZWxfY3JlYW0nLFxuICAgICAgZmxvb3JLZXk6ICdmbG9vcl93YXJtX3dvb2QnLFxuICAgICAgZ2xvYmFsUGV0RW5hYmxlZDogdHJ1ZSxcbiAgICAgIGdsb2JhbEZlZWRFbmFibGVkOiB0cnVlLFxuICAgICAgZ3JvdXBNb3ZlQ2hhcmFjdGVyOiB0cnVlLFxuICAgICAgbXV0ZWQ6IGZhbHNlLFxuICAgICAgYWZmZWN0aW9uOiAzLFxuICAgIH0sXG4gICAgaXRlbXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmdXJuLWJlZC0xJyxcbiAgICAgICAgbGFiZWw6ICdcdTMwODJcdTMwNTNcdTMwODJcdTMwNTNcdTMwRDlcdTMwQzNcdTMwQzknLFxuICAgICAgICBzbG90OiAnZnVybml0dXJlJyxcbiAgICAgICAgdGV4dHVyZUtleTogJ2Z1cm5fYmVkJyxcbiAgICAgICAgeDogMC4yMCxcbiAgICAgICAgeTogMC42NSxcbiAgICAgICAgZGVwdGg6IDEwLFxuICAgICAgICBzY2FsZTogMC40NCxcbiAgICAgICAgZmxpcFg6IGZhbHNlLFxuICAgICAgICBtb3Rpb246IHsgdHlwZTogJ25vbmUnLCBzcGVlZDogMS4wLCByYW5nZTogNiB9LFxuICAgICAgICBjYXJlOiB7IHBldHRhYmxlOiBmYWxzZSwgZmVlZGFibGU6IGZhbHNlLCBpc0Zvb2Q6IGZhbHNlIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2Z1cm4tY3VzaGlvbi0xJyxcbiAgICAgICAgbGFiZWw6ICdcdTRFMzhcdTMwQUZcdTMwQzNcdTMwQjdcdTMwRTdcdTMwRjMnLFxuICAgICAgICBzbG90OiAnZnVybml0dXJlJyxcbiAgICAgICAgdGV4dHVyZUtleTogJ2Z1cm5fY3VzaGlvbicsXG4gICAgICAgIHg6IDAuNDQsXG4gICAgICAgIHk6IDAuNzQsXG4gICAgICAgIGRlcHRoOiAxMixcbiAgICAgICAgc2NhbGU6IDAuNDgsXG4gICAgICAgIGZsaXBYOiBmYWxzZSxcbiAgICAgICAgbW90aW9uOiB7IHR5cGU6ICdub25lJywgc3BlZWQ6IDEuMCwgcmFuZ2U6IDYgfSxcbiAgICAgICAgY2FyZTogeyBwZXR0YWJsZTogZmFsc2UsIGZlZWRhYmxlOiBmYWxzZSwgaXNGb29kOiBmYWxzZSB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdmdXJuLXBsYW50LTEnLFxuICAgICAgICBsYWJlbDogJ1x1MzA2Qlx1MzA2M1x1MzA1M1x1MzA4QVx1OTI2Mlx1NjkwRFx1MzA0OCcsXG4gICAgICAgIHNsb3Q6ICdmdXJuaXR1cmUnLFxuICAgICAgICB0ZXh0dXJlS2V5OiAnZnVybl9wbGFudCcsXG4gICAgICAgIHg6IDAuMTYsXG4gICAgICAgIHk6IDAuNDcsXG4gICAgICAgIGRlcHRoOiAxNCxcbiAgICAgICAgc2NhbGU6IDAuMzUsXG4gICAgICAgIGZsaXBYOiBmYWxzZSxcbiAgICAgICAgbW90aW9uOiB7IHR5cGU6ICdzd2F5Jywgc3BlZWQ6IDAuOCwgcmFuZ2U6IDMgfSxcbiAgICAgICAgY2FyZTogeyBwZXR0YWJsZTogdHJ1ZSwgZmVlZGFibGU6IGZhbHNlLCBpc0Zvb2Q6IGZhbHNlIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2Z1cm4tdGFibGUtMScsXG4gICAgICAgIGxhYmVsOiAnXHUzMERGXHUzMENCXHUzMEM2XHUzMEZDXHUzMEQ2XHUzMEVCJyxcbiAgICAgICAgc2xvdDogJ2Z1cm5pdHVyZScsXG4gICAgICAgIHRleHR1cmVLZXk6ICdmdXJuX3RhYmxlJyxcbiAgICAgICAgeDogMC42NixcbiAgICAgICAgeTogMC43MCxcbiAgICAgICAgZGVwdGg6IDE2LFxuICAgICAgICBzY2FsZTogMC40NixcbiAgICAgICAgZmxpcFg6IGZhbHNlLFxuICAgICAgICBtb3Rpb246IHsgdHlwZTogJ25vbmUnLCBzcGVlZDogMS4wLCByYW5nZTogNiB9LFxuICAgICAgICBjYXJlOiB7IHBldHRhYmxlOiBmYWxzZSwgZmVlZGFibGU6IGZhbHNlLCBpc0Zvb2Q6IGZhbHNlIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2Zvb2QtcGFuY2FrZS0xJyxcbiAgICAgICAgbGFiZWw6ICdcdTMwRDFcdTMwRjNcdTMwQjFcdTMwRkNcdTMwQUQnLFxuICAgICAgICBzbG90OiAnZm9vZCcsXG4gICAgICAgIHRleHR1cmVLZXk6ICdmb29kX3BhbmNha2UnLFxuICAgICAgICB4OiAwLjY2LFxuICAgICAgICB5OiAwLjYyLFxuICAgICAgICBkZXB0aDogMjAsXG4gICAgICAgIHNjYWxlOiAwLjMyLFxuICAgICAgICBmbGlwWDogZmFsc2UsXG4gICAgICAgIG1vdGlvbjogeyB0eXBlOiAnYm9iJywgc3BlZWQ6IDAuOSwgcmFuZ2U6IDIgfSxcbiAgICAgICAgY2FyZTogeyBwZXR0YWJsZTogZmFsc2UsIGZlZWRhYmxlOiBmYWxzZSwgaXNGb29kOiB0cnVlIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NoYXItYm9keS0xJyxcbiAgICAgICAgbGFiZWw6ICdcdTMwQURcdTMwRTNcdTMwRTlcdTY3MkNcdTRGNTMnLFxuICAgICAgICBzbG90OiAnYm9keScsXG4gICAgICAgIHRleHR1cmVLZXk6ICdjaGFyX2JvZHlfY2hpYmknLFxuICAgICAgICB4OiAwLjQ0LFxuICAgICAgICB5OiAwLjU3LFxuICAgICAgICBkZXB0aDogMzAsXG4gICAgICAgIHNjYWxlOiAwLjYyLFxuICAgICAgICBmbGlwWDogZmFsc2UsXG4gICAgICAgIGdyb3VwVGFnOiAnY2hhcmFjdGVyJyxcbiAgICAgICAgbW90aW9uOiB7IHR5cGU6ICdib2InLCBzcGVlZDogMS4wLCByYW5nZTogNCB9LFxuICAgICAgICBjYXJlOiB7IHBldHRhYmxlOiB0cnVlLCBmZWVkYWJsZTogdHJ1ZSwgaXNGb29kOiBmYWxzZSB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjaGFyLWV5ZXMtMScsXG4gICAgICAgIGxhYmVsOiAnXHU3NkVFXHUzMEQxXHUzMEZDXHUzMEM0JyxcbiAgICAgICAgc2xvdDogJ2V5ZXMnLFxuICAgICAgICB0ZXh0dXJlS2V5OiAnZXllc19zcGFya2xlJyxcbiAgICAgICAgeDogMC40NCxcbiAgICAgICAgeTogMC41NjIsXG4gICAgICAgIGRlcHRoOiAzMixcbiAgICAgICAgc2NhbGU6IDAuMzEsXG4gICAgICAgIGZsaXBYOiBmYWxzZSxcbiAgICAgICAgZ3JvdXBUYWc6ICdjaGFyYWN0ZXInLFxuICAgICAgICBtb3Rpb246IHsgdHlwZTogJ2JvYicsIHNwZWVkOiAxLjAsIHJhbmdlOiA0IH0sXG4gICAgICAgIGNhcmU6IHsgcGV0dGFibGU6IHRydWUsIGZlZWRhYmxlOiB0cnVlLCBpc0Zvb2Q6IGZhbHNlIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NoYXItaGFpci0xJyxcbiAgICAgICAgbGFiZWw6ICdcdTlBRUFcdTMwRDFcdTMwRkNcdTMwQzQnLFxuICAgICAgICBzbG90OiAnaGFpcicsXG4gICAgICAgIHRleHR1cmVLZXk6ICdoYWlyX2JvYl9waW5rJyxcbiAgICAgICAgeDogMC40NCxcbiAgICAgICAgeTogMC40NDgsXG4gICAgICAgIGRlcHRoOiAzNCxcbiAgICAgICAgc2NhbGU6IDAuNTYsXG4gICAgICAgIGZsaXBYOiBmYWxzZSxcbiAgICAgICAgZ3JvdXBUYWc6ICdjaGFyYWN0ZXInLFxuICAgICAgICBtb3Rpb246IHsgdHlwZTogJ2JvYicsIHNwZWVkOiAxLjAsIHJhbmdlOiA0IH0sXG4gICAgICAgIGNhcmU6IHsgcGV0dGFibGU6IHRydWUsIGZlZWRhYmxlOiB0cnVlLCBpc0Zvb2Q6IGZhbHNlIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NoYXItYWNjLTEnLFxuICAgICAgICBsYWJlbDogJ1x1MzBFQVx1MzBEQ1x1MzBGMycsXG4gICAgICAgIHNsb3Q6ICdhY2Nlc3NvcnknLFxuICAgICAgICB0ZXh0dXJlS2V5OiAnYWNjX3JpYmJvbicsXG4gICAgICAgIHg6IDAuNDk1LFxuICAgICAgICB5OiAwLjQzNSxcbiAgICAgICAgZGVwdGg6IDM2LFxuICAgICAgICBzY2FsZTogMC4yMSxcbiAgICAgICAgZmxpcFg6IGZhbHNlLFxuICAgICAgICBncm91cFRhZzogJ2NoYXJhY3RlcicsXG4gICAgICAgIG1vdGlvbjogeyB0eXBlOiAnYm9iJywgc3BlZWQ6IDEuMCwgcmFuZ2U6IDQgfSxcbiAgICAgICAgY2FyZTogeyBwZXR0YWJsZTogdHJ1ZSwgZmVlZGFibGU6IGZhbHNlLCBpc0Zvb2Q6IGZhbHNlIH0sXG4gICAgICB9LFxuICAgIF0sXG4gICAgc3RpY2tlcnM6IFtdLFxuICB9O1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcblxuZXhwb3J0IHR5cGUgU2Z4TmFtZSA9ICdjbGljaycgfCAncGxhY2UnIHwgJ3BldCcgfCAnZmVlZCcgfCAnc2h1dHRlcicgfCAnc3dhcCc7XG5cbmV4cG9ydCBjbGFzcyBBdWRpb01hbmFnZXIge1xuICBwcml2YXRlIHNjZW5lOiBQaGFzZXIuU2NlbmU7XG4gIHByaXZhdGUgYmdtPzogUGhhc2VyLlNvdW5kLkJhc2VTb3VuZDtcbiAgcHJpdmF0ZSBtdXRlZCA9IGZhbHNlO1xuICBwcml2YXRlIHN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcihzY2VuZTogUGhhc2VyLlNjZW5lKSB7XG4gICAgdGhpcy5zY2VuZSA9IHNjZW5lO1xuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXJ0ZWQpIHtcbiAgICAgIGlmICh0aGlzLmJnbSAmJiAhdGhpcy5iZ20uaXNQbGF5aW5nICYmICF0aGlzLm11dGVkKSB7XG4gICAgICAgIHRoaXMuYmdtLnBsYXkoeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQgfSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc3RhcnRlZCA9IHRydWU7XG4gICAgdHJ5IHtcbiAgICAgIGlmICh0aGlzLnNjZW5lLmNhY2hlLmF1ZGlvLmV4aXN0cygnYmdtX2NvenknKSkge1xuICAgICAgICB0aGlzLmJnbSA9IHRoaXMuc2NlbmUuc291bmQuYWRkKCdiZ21fY296eScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0IH0pO1xuICAgICAgICBpZiAoIXRoaXMubXV0ZWQpIHtcbiAgICAgICAgICB0aGlzLmJnbS5wbGF5KCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEF1ZGlvIGNvbnRleHQgbWF5IHN0aWxsIGJlIGxvY2tlZCBpbiBoZWFkbGVzcyBlbnZpcm9ubWVudFxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMubXV0ZWQgPSBtdXRlZDtcbiAgICB0cnkge1xuICAgICAgdGhpcy5zY2VuZS5zb3VuZC5tdXRlID0gbXV0ZWQ7XG4gICAgICBpZiAoIW11dGVkICYmIHRoaXMuc3RhcnRlZCAmJiB0aGlzLmJnbSAmJiAhdGhpcy5iZ20uaXNQbGF5aW5nKSB7XG4gICAgICAgIHRoaXMuYmdtLnBsYXkoeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQgfSk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmVcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2Z4KG5hbWU6IFNmeE5hbWUpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tdXRlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBrZXkgPSBgc2Z4XyR7bmFtZX1gO1xuICAgICAgaWYgKHRoaXMuc2NlbmUuY2FjaGUuYXVkaW8uZXhpc3RzKGtleSkpIHtcbiAgICAgICAgY29uc3Qgdm9sID0gbmFtZSA9PT0gJ2NsaWNrJyA/IDAuMzUgOiBuYW1lID09PSAncGV0JyB8fCBuYW1lID09PSAnZmVlZCcgPyAwLjUyIDogMC40NTtcbiAgICAgICAgdGhpcy5zY2VuZS5zb3VuZC5wbGF5KGtleSwgeyB2b2x1bWU6IHZvbCB9KTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBhdWRpbyBlcnJvcnNcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVEZWZhdWx0Um9vbURhdGEgfSBmcm9tICcuL2NhdGFsb2cnO1xuaW1wb3J0IHR5cGUge1xuICBDYXJlQ29uZmlnLFxuICBFeHByZXNzaW9uU2xvdERhdGEsXG4gIEV4cHJlc3Npb25UeXBlLFxuICBNb3Rpb25Db25maWcsXG4gIE1vdGlvblR5cGUsXG4gIFBhcnRTbG90LFxuICBQZzJ2U2F2ZURhdGEsXG4gIFBob3RvRnJhbWVUeXBlLFxuICBSb29tSXRlbURhdGEsXG4gIFJvb21TZXR0aW5ncyxcbiAgU3RpY2tlckRhdGEsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBWQUxJRF9TTE9UUyA9IG5ldyBTZXQ8UGFydFNsb3Q+KFtcbiAgJ2JvZHknLFxuICAnZmFjZScsXG4gICdleWVzJyxcbiAgJ2hhaXInLFxuICAnYWNjZXNzb3J5JyxcbiAgJ3BhcnQnLFxuICAnZnVybml0dXJlJyxcbiAgJ2Zvb2QnLFxuICAnY3VzdG9tJyxcbl0pO1xuXG5jb25zdCBWQUxJRF9NT1RJT05TID0gbmV3IFNldDxNb3Rpb25UeXBlPihbJ25vbmUnLCAnYm9iJywgJ3N3YXknLCAnY3cnLCAnY2N3JywgJ3dhbmRlciddKTtcblxuY29uc3QgVkFMSURfRVhQUkVTU0lPTlM6IEV4cHJlc3Npb25UeXBlW10gPSBbJ25vcm1hbCcsICd3YWxrJywgJ2hhcHB5JywgJ2VhdCddO1xuXG5jb25zdCBWQUxJRF9QSE9UT19GUkFNRVMgPSBuZXcgU2V0PFBob3RvRnJhbWVUeXBlPihbJ25vbmUnLCAncG9sYXJvaWQnLCAncmliYm9uJywgJ3NwYXJrbGUnXSk7XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXREZWZhdWx0UGcydkJhc2VOYW1lKCk6IHN0cmluZyB7XG4gIHJldHVybiBgaGFrb25pd2FfY2hhcmFfJHtuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCkuc2xpY2UoMCwgMTApfWA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3JtYXRQZzJ2RmlsZW5hbWUocmF3SW5wdXQ6IHN0cmluZywgZmFsbGJhY2tCYXNlPzogc3RyaW5nKTogc3RyaW5nIHtcbiAgbGV0IG5hbWUgPSBTdHJpbmcocmF3SW5wdXQgPz8gJycpLnRyaW0oKTtcbiAgLy8gU3RyaXAgYW55IGV4aXN0aW5nIC5wZzJ2IHN1ZmZpeCAoY2FzZS1pbnNlbnNpdGl2ZSwgZXZlbiBpZiByZXBlYXRlZClcbiAgbmFtZSA9IG5hbWUucmVwbGFjZSgvKFxcLnBnMnYpKyQvaSwgJycpLnRyaW0oKTtcbiAgLy8gU2FuaXRpemUgY2hhcmFjdGVycyBkaXNhbGxvd2VkIGluIGZpbGVuYW1lcyBhY3Jvc3MgT1Nlc1xuICBuYW1lID0gbmFtZS5yZXBsYWNlKC9bXFxcXC86Kj9cIjw+fFxceDAwLVxceDFmXS9nLCAnXycpLnRyaW0oKTtcbiAgLy8gU3RyaXAgbGVhZGluZy90cmFpbGluZyBkb3RzIGFuZCBhbnkgbmV3bHkgZXhwb3NlZCAucGcydiBzdWZmaXhcbiAgbmFtZSA9IG5hbWUucmVwbGFjZSgvXlxcLit8XFwuKyQvZywgJycpLnJlcGxhY2UoLyhcXC5wZzJ2KSskL2ksICcnKS50cmltKCk7XG4gIGlmICghbmFtZSkge1xuICAgIG5hbWUgPSBmYWxsYmFja0Jhc2U/LnRyaW0oKSB8fCBnZXREZWZhdWx0UGcydkJhc2VOYW1lKCk7XG4gICAgbmFtZSA9IG5hbWUucmVwbGFjZSgvKFxcLnBnMnYpKyQvaSwgJycpLnRyaW0oKSB8fCAnaGFrb25pd2FfY2hhcmEnO1xuICB9XG4gIHJldHVybiBgJHtuYW1lfS5wZzJ2YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNlcmlhbGl6ZVBnMnYoZGF0YTogUGcydlNhdmVEYXRhKTogc3RyaW5nIHtcbiAgY29uc3QgcGF5bG9hZDogUGcydlNhdmVEYXRhID0ge1xuICAgIGZvcm1hdDogJ3BnMnYnLFxuICAgIHZlcnNpb246IDEsXG4gICAgZXhwb3J0ZWRBdDogbmV3IERhdGUoKS50b0lTT1N0cmluZygpLFxuICAgIHNldHRpbmdzOiB7IC4uLmRhdGEuc2V0dGluZ3MgfSxcbiAgICBpdGVtczogZGF0YS5pdGVtcy5tYXAoKGl0KSA9PiAoe1xuICAgICAgLi4uaXQsXG4gICAgICBtb3Rpb246IHsgLi4uaXQubW90aW9uIH0sXG4gICAgICBjYXJlOiB7IC4uLml0LmNhcmUgfSxcbiAgICAgIGV4cHJlc3Npb25zOiBpdC5leHByZXNzaW9uc1xuICAgICAgICA/IChPYmplY3QuZnJvbUVudHJpZXMoXG4gICAgICAgICAgICBPYmplY3QuZW50cmllcyhpdC5leHByZXNzaW9ucylcbiAgICAgICAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IEJvb2xlYW4odikpXG4gICAgICAgICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gW2ssIHsgLi4udiEgfV0pXG4gICAgICAgICAgKSBhcyBQYXJ0aWFsPFJlY29yZDxFeHByZXNzaW9uVHlwZSwgRXhwcmVzc2lvblNsb3REYXRhPj4pXG4gICAgICAgIDogdW5kZWZpbmVkLFxuICAgIH0pKSxcbiAgICBzdGlja2VyczogKGRhdGEuc3RpY2tlcnMgPz8gW10pLm1hcCgocykgPT4gKHsgLi4ucyB9KSksXG4gICAgcGhvdG9GcmFtZTogZGF0YS5waG90b0ZyYW1lLFxuICB9O1xuICByZXR1cm4gSlNPTi5zdHJpbmdpZnkocGF5bG9hZCwgbnVsbCwgMik7XG59XG5cbmZ1bmN0aW9uIGlzUGxhaW5PYmplY3QodmFsOiB1bmtub3duKTogdmFsIGlzIFJlY29yZDxzdHJpbmcsIHVua25vd24+IHtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdvYmplY3QnICYmIHZhbCAhPT0gbnVsbCAmJiAhQXJyYXkuaXNBcnJheSh2YWwpO1xufVxuXG5mdW5jdGlvbiBpc1ZhbGlkSW1hZ2VVcmwodmFsOiB1bmtub3duKTogdmFsIGlzIHN0cmluZyB7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnc3RyaW5nJyAmJiAvXmRhdGE6aW1hZ2VcXC9bYS16QS1aMC05ListXSs7YmFzZTY0LC8udGVzdCh2YWwpO1xufVxuXG5mdW5jdGlvbiBjbGFtcEZpbml0ZSh2YWw6IHVua25vd24sIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlciwgZmFsbGJhY2s6IG51bWJlcik6IG51bWJlciB7XG4gIGlmICh0eXBlb2YgdmFsICE9PSAnbnVtYmVyJyB8fCAhTnVtYmVyLmlzRmluaXRlKHZhbCkpIHJldHVybiBmYWxsYmFjaztcbiAgcmV0dXJuIE1hdGgubWluKG1heCwgTWF0aC5tYXgobWluLCB2YWwpKTtcbn1cblxuZXhwb3J0IHR5cGUgUGcydlBhcnNlUmVzdWx0ID1cbiAgfCB7XG4gICAgICBvazogdHJ1ZTtcbiAgICAgIGRhdGE6IFBnMnZTYXZlRGF0YTtcbiAgICAgIHN0YXRzOiB7XG4gICAgICAgIGl0ZW1Db3VudDogbnVtYmVyO1xuICAgICAgICBwYXJ0Q291bnQ6IG51bWJlcjtcbiAgICAgICAgZXhwcmVzc2lvbkNvdW50OiBudW1iZXI7XG4gICAgICB9O1xuICAgIH1cbiAgfCB7XG4gICAgICBvazogZmFsc2U7XG4gICAgICBlcnJvcjogc3RyaW5nO1xuICAgIH07XG5cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZUFuZFZhbGlkYXRlUGcydihyYXdUZXh0OiBzdHJpbmcpOiBQZzJ2UGFyc2VSZXN1bHQge1xuICBjb25zdCBub3JtYWxpemVkVGV4dCA9IHR5cGVvZiByYXdUZXh0ID09PSAnc3RyaW5nJyA/IHJhd1RleHQucmVwbGFjZSgvXlxcdUZFRkYvLCAnJykgOiAnJztcbiAgaWYgKCFub3JtYWxpemVkVGV4dCB8fCAhbm9ybWFsaXplZFRleHQudHJpbSgpKSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBlcnJvcjogJ1x1MzBENVx1MzBBMVx1MzBBNFx1MzBFQlx1MzA0Q1x1N0E3QVx1MzA2RVx1MzA1Rlx1MzA4MVx1OEFBRFx1MzA3Rlx1OEZCQ1x1MzA4MVx1MzA3RVx1MzA1Qlx1MzA5M1x1MzA2N1x1MzA1N1x1MzA1RicgfTtcbiAgfVxuXG4gIGxldCBwYXJzZWQ6IHVua25vd247XG4gIHRyeSB7XG4gICAgcGFyc2VkID0gSlNPTi5wYXJzZShub3JtYWxpemVkVGV4dCk7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiB7XG4gICAgICBvazogZmFsc2UsXG4gICAgICBlcnJvcjogJ1x1MzBENVx1MzBBMVx1MzBBNFx1MzBFQlx1MzA2RVx1NUY2Mlx1NUYwRlx1MzA0Q1x1NkI2M1x1MzA1N1x1MzA0Rlx1MzA0Mlx1MzA4QVx1MzA3RVx1MzA1Qlx1MzA5M1x1RkYwOEpTT05cdTMwNjhcdTMwNTdcdTMwNjZcdThBQURcdTMwN0ZcdThGQkNcdTMwODFcdTMwN0VcdTMwNUJcdTMwOTNcdTMwNjdcdTMwNTdcdTMwNUZcdUZGMDknLFxuICAgIH07XG4gIH1cblxuICBpZiAoIWlzUGxhaW5PYmplY3QocGFyc2VkKSkge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgZXJyb3I6ICdcdTY3MDlcdTUyQjlcdTMwNkEgLnBnMnYgXHUzMEQ1XHUzMEExXHUzMEE0XHUzMEVCXHUzMDY3XHUzMDZGXHUzMDQyXHUzMDhBXHUzMDdFXHUzMDVCXHUzMDkzJyB9O1xuICB9XG5cbiAgaWYgKHBhcnNlZC5mb3JtYXQgIT09ICdwZzJ2Jykge1xuICAgIHJldHVybiB7XG4gICAgICBvazogZmFsc2UsXG4gICAgICBlcnJvcjogJ1x1NjcwOVx1NTJCOVx1MzA2QSAucGcydiBcdTMwRDVcdTMwQTFcdTMwQTRcdTMwRUJcdTMwNjdcdTMwNkZcdTMwNDJcdTMwOEFcdTMwN0VcdTMwNUJcdTMwOTNcdUZGMDhmb3JtYXQgXHUzMDRDXHU0RTAwXHU4MUY0XHUzMDU3XHUzMDdFXHUzMDVCXHUzMDkzXHVGRjA5JyxcbiAgICB9O1xuICB9XG5cbiAgaWYgKFxuICAgIHBhcnNlZC52ZXJzaW9uICE9PSB1bmRlZmluZWQgJiZcbiAgICAodHlwZW9mIHBhcnNlZC52ZXJzaW9uICE9PSAnbnVtYmVyJyB8fCAhTnVtYmVyLmlzRmluaXRlKHBhcnNlZC52ZXJzaW9uKSB8fCBwYXJzZWQudmVyc2lvbiA8IDEpXG4gICkge1xuICAgIHJldHVybiB7XG4gICAgICBvazogZmFsc2UsXG4gICAgICBlcnJvcjogJ1x1NUJGRVx1NUZEQ1x1MzA1N1x1MzA2Nlx1MzA0NFx1MzA2QVx1MzA0NFx1MzBEMFx1MzBGQ1x1MzBCOFx1MzBFN1x1MzBGM1x1MzA2RSAucGcydiBcdTMwRDVcdTMwQTFcdTMwQTRcdTMwRUJcdTMwNjdcdTMwNTknLFxuICAgIH07XG4gIH1cblxuICBpZiAoIUFycmF5LmlzQXJyYXkocGFyc2VkLml0ZW1zKSkge1xuICAgIHJldHVybiB7XG4gICAgICBvazogZmFsc2UsXG4gICAgICBlcnJvcjogJ1x1NjcwOVx1NTJCOVx1MzA2QSAucGcydiBcdTMwRDVcdTMwQTFcdTMwQTRcdTMwRUJcdTMwNjdcdTMwNkZcdTMwNDJcdTMwOEFcdTMwN0VcdTMwNUJcdTMwOTNcdUZGMDhcdTMwRDFcdTMwRkNcdTMwQzRcdTMwRkJcdTkxNERcdTdGNkVcdTMwQzdcdTMwRkNcdTMwQkZcdTMwNENcdTMwNDJcdTMwOEFcdTMwN0VcdTMwNUJcdTMwOTNcdUZGMDknLFxuICAgIH07XG4gIH1cblxuICBjb25zdCBkZWZhdWx0RGF0YSA9IGNyZWF0ZURlZmF1bHRSb29tRGF0YSgpO1xuICBjb25zdCByYXdTZXR0aW5ncyA9IGlzUGxhaW5PYmplY3QocGFyc2VkLnNldHRpbmdzKSA/IHBhcnNlZC5zZXR0aW5ncyA6IHt9O1xuXG4gIGNvbnN0IHNldHRpbmdzOiBSb29tU2V0dGluZ3MgPSB7XG4gICAgd2FsbHBhcGVyS2V5OlxuICAgICAgdHlwZW9mIHJhd1NldHRpbmdzLndhbGxwYXBlcktleSA9PT0gJ3N0cmluZycgJiYgcmF3U2V0dGluZ3Mud2FsbHBhcGVyS2V5LnRyaW0oKVxuICAgICAgICA/IHJhd1NldHRpbmdzLndhbGxwYXBlcktleVxuICAgICAgICA6IGRlZmF1bHREYXRhLnNldHRpbmdzLndhbGxwYXBlcktleSxcbiAgICB3YWxscGFwZXJDdXN0b21Vcmw6IGlzVmFsaWRJbWFnZVVybChyYXdTZXR0aW5ncy53YWxscGFwZXJDdXN0b21VcmwpXG4gICAgICA/IHJhd1NldHRpbmdzLndhbGxwYXBlckN1c3RvbVVybFxuICAgICAgOiB1bmRlZmluZWQsXG4gICAgZmxvb3JLZXk6XG4gICAgICB0eXBlb2YgcmF3U2V0dGluZ3MuZmxvb3JLZXkgPT09ICdzdHJpbmcnICYmIHJhd1NldHRpbmdzLmZsb29yS2V5LnRyaW0oKVxuICAgICAgICA/IHJhd1NldHRpbmdzLmZsb29yS2V5XG4gICAgICAgIDogZGVmYXVsdERhdGEuc2V0dGluZ3MuZmxvb3JLZXksXG4gICAgZmxvb3JDdXN0b21Vcmw6IGlzVmFsaWRJbWFnZVVybChyYXdTZXR0aW5ncy5mbG9vckN1c3RvbVVybClcbiAgICAgID8gcmF3U2V0dGluZ3MuZmxvb3JDdXN0b21VcmxcbiAgICAgIDogdW5kZWZpbmVkLFxuICAgIGdsb2JhbFBldEVuYWJsZWQ6XG4gICAgICB0eXBlb2YgcmF3U2V0dGluZ3MuZ2xvYmFsUGV0RW5hYmxlZCA9PT0gJ2Jvb2xlYW4nXG4gICAgICAgID8gcmF3U2V0dGluZ3MuZ2xvYmFsUGV0RW5hYmxlZFxuICAgICAgICA6IGRlZmF1bHREYXRhLnNldHRpbmdzLmdsb2JhbFBldEVuYWJsZWQsXG4gICAgZ2xvYmFsRmVlZEVuYWJsZWQ6XG4gICAgICB0eXBlb2YgcmF3U2V0dGluZ3MuZ2xvYmFsRmVlZEVuYWJsZWQgPT09ICdib29sZWFuJ1xuICAgICAgICA/IHJhd1NldHRpbmdzLmdsb2JhbEZlZWRFbmFibGVkXG4gICAgICAgIDogZGVmYXVsdERhdGEuc2V0dGluZ3MuZ2xvYmFsRmVlZEVuYWJsZWQsXG4gICAgZ3JvdXBNb3ZlQ2hhcmFjdGVyOlxuICAgICAgdHlwZW9mIHJhd1NldHRpbmdzLmdyb3VwTW92ZUNoYXJhY3RlciA9PT0gJ2Jvb2xlYW4nXG4gICAgICAgID8gcmF3U2V0dGluZ3MuZ3JvdXBNb3ZlQ2hhcmFjdGVyXG4gICAgICAgIDogZGVmYXVsdERhdGEuc2V0dGluZ3MuZ3JvdXBNb3ZlQ2hhcmFjdGVyLFxuICAgIG11dGVkOlxuICAgICAgdHlwZW9mIHJhd1NldHRpbmdzLm11dGVkID09PSAnYm9vbGVhbicgPyByYXdTZXR0aW5ncy5tdXRlZCA6IGRlZmF1bHREYXRhLnNldHRpbmdzLm11dGVkLFxuICAgIGFmZmVjdGlvbjogTWF0aC5tYXgoXG4gICAgICAwLFxuICAgICAgTWF0aC5yb3VuZChjbGFtcEZpbml0ZShyYXdTZXR0aW5ncy5hZmZlY3Rpb24sIDAsIDk5OTk5OSwgZGVmYXVsdERhdGEuc2V0dGluZ3MuYWZmZWN0aW9uKSlcbiAgICApLFxuICB9O1xuXG4gIGNvbnN0IHVzZWRJZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgaXRlbXM6IFJvb21JdGVtRGF0YVtdID0gW107XG4gIGxldCBleHByZXNzaW9uQ291bnQgPSAwO1xuICBsZXQgcGFydENvdW50ID0gMDtcblxuICBmb3IgKGxldCBpID0gMDsgaSA8IHBhcnNlZC5pdGVtcy5sZW5ndGg7IGkrKykge1xuICAgIGNvbnN0IHJhdyA9IHBhcnNlZC5pdGVtc1tpXTtcbiAgICBpZiAoIWlzUGxhaW5PYmplY3QocmF3KSkge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBlcnJvcjogYFx1MzBEMVx1MzBGQ1x1MzBDNFx1MzBDN1x1MzBGQ1x1MzBCRlx1MzA2RVx1NUY2Mlx1NUYwRlx1MzA0Q1x1NEUwRFx1NkI2M1x1MzA2N1x1MzA1OVx1RkYwOCR7aSArIDF9XHU3NTZBXHU3NkVFXHVGRjA5YCB9O1xuICAgIH1cblxuICAgIGxldCBpZCA9XG4gICAgICB0eXBlb2YgcmF3LmlkID09PSAnc3RyaW5nJyAmJiByYXcuaWQudHJpbSgpXG4gICAgICAgID8gcmF3LmlkLnRyaW0oKVxuICAgICAgICA6IGBpbXBvcnRlZC1pdGVtLSR7aX0tJHtEYXRlLm5vdygpfWA7XG4gICAgaWYgKHVzZWRJZHMuaGFzKGlkKSkge1xuICAgICAgaWQgPSBgJHtpZH1fJHtpfWA7XG4gICAgfVxuICAgIHVzZWRJZHMuYWRkKGlkKTtcblxuICAgIGNvbnN0IHJhd1Nsb3QgPSB0eXBlb2YgcmF3LnNsb3QgPT09ICdzdHJpbmcnID8gKHJhdy5zbG90IGFzIFBhcnRTbG90KSA6ICdjdXN0b20nO1xuICAgIGNvbnN0IHNsb3Q6IFBhcnRTbG90ID0gVkFMSURfU0xPVFMuaGFzKHJhd1Nsb3QpID8gcmF3U2xvdCA6ICdjdXN0b20nO1xuXG4gICAgY29uc3QgbGFiZWwgPVxuICAgICAgdHlwZW9mIHJhdy5sYWJlbCA9PT0gJ3N0cmluZycgJiYgcmF3LmxhYmVsLnRyaW0oKVxuICAgICAgICA/IHJhdy5sYWJlbC50cmltKCkuc2xpY2UoMCwgNDApXG4gICAgICAgIDogYFx1MzBEMVx1MzBGQ1x1MzBDNCR7aSArIDF9YDtcblxuICAgIGNvbnN0IGN1c3RvbURhdGFVcmwgPSBpc1ZhbGlkSW1hZ2VVcmwocmF3LmN1c3RvbURhdGFVcmwpID8gcmF3LmN1c3RvbURhdGFVcmwgOiB1bmRlZmluZWQ7XG4gICAgY29uc3QgdGV4dHVyZUtleSA9XG4gICAgICB0eXBlb2YgcmF3LnRleHR1cmVLZXkgPT09ICdzdHJpbmcnXG4gICAgICAgID8gcmF3LnRleHR1cmVLZXlcbiAgICAgICAgOiBjdXN0b21EYXRhVXJsXG4gICAgICAgID8gYGltcG9ydGVkX3RleF8ke2l9XyR7RGF0ZS5ub3coKX1gXG4gICAgICAgIDogJyc7XG5cbiAgICBjb25zdCByYXdNb3Rpb24gPSBpc1BsYWluT2JqZWN0KHJhdy5tb3Rpb24pID8gcmF3Lm1vdGlvbiA6IHt9O1xuICAgIGNvbnN0IG1vdGlvblR5cGUgPVxuICAgICAgdHlwZW9mIHJhd01vdGlvbi50eXBlID09PSAnc3RyaW5nJyAmJiBWQUxJRF9NT1RJT05TLmhhcyhyYXdNb3Rpb24udHlwZSBhcyBNb3Rpb25UeXBlKVxuICAgICAgICA/IChyYXdNb3Rpb24udHlwZSBhcyBNb3Rpb25UeXBlKVxuICAgICAgICA6ICdub25lJztcbiAgICBjb25zdCBtb3Rpb246IE1vdGlvbkNvbmZpZyA9IHtcbiAgICAgIHR5cGU6IG1vdGlvblR5cGUsXG4gICAgICBzcGVlZDogY2xhbXBGaW5pdGUocmF3TW90aW9uLnNwZWVkLCAwLCA1LCAxLjApLFxuICAgICAgcmFuZ2U6IGNsYW1wRmluaXRlKHJhd01vdGlvbi5yYW5nZSwgMCwgNjAsIDYpLFxuICAgIH07XG5cbiAgICBjb25zdCByYXdDYXJlID0gaXNQbGFpbk9iamVjdChyYXcuY2FyZSkgPyByYXcuY2FyZSA6IHt9O1xuICAgIGNvbnN0IGNhcmU6IENhcmVDb25maWcgPSB7XG4gICAgICBwZXR0YWJsZTogQm9vbGVhbihyYXdDYXJlLnBldHRhYmxlKSxcbiAgICAgIGZlZWRhYmxlOiBCb29sZWFuKHJhd0NhcmUuZmVlZGFibGUpLFxuICAgICAgaXNGb29kOiBCb29sZWFuKHJhd0NhcmUuaXNGb29kKSxcbiAgICB9O1xuXG4gICAgbGV0IGV4cHJlc3Npb25zOiBQYXJ0aWFsPFJlY29yZDxFeHByZXNzaW9uVHlwZSwgRXhwcmVzc2lvblNsb3REYXRhPj4gfCB1bmRlZmluZWQ7XG4gICAgaWYgKGlzUGxhaW5PYmplY3QocmF3LmV4cHJlc3Npb25zKSkge1xuICAgICAgY29uc3QgcGFyc2VkRXhwcnM6IFBhcnRpYWw8UmVjb3JkPEV4cHJlc3Npb25UeXBlLCBFeHByZXNzaW9uU2xvdERhdGE+PiA9IHt9O1xuICAgICAgZm9yIChjb25zdCBleHByS2V5IG9mIFZBTElEX0VYUFJFU1NJT05TKSB7XG4gICAgICAgIGNvbnN0IHJhd0V4cHIgPSByYXcuZXhwcmVzc2lvbnNbZXhwcktleV07XG4gICAgICAgIGlmICghaXNQbGFpbk9iamVjdChyYXdFeHByKSkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGV4cHJEYXRhVXJsID0gaXNWYWxpZEltYWdlVXJsKHJhd0V4cHIuY3VzdG9tRGF0YVVybClcbiAgICAgICAgICA/IHJhd0V4cHIuY3VzdG9tRGF0YVVybFxuICAgICAgICAgIDogdW5kZWZpbmVkO1xuICAgICAgICBjb25zdCBleHByVGV4S2V5ID1cbiAgICAgICAgICB0eXBlb2YgcmF3RXhwci50ZXh0dXJlS2V5ID09PSAnc3RyaW5nJyAmJiByYXdFeHByLnRleHR1cmVLZXkudHJpbSgpXG4gICAgICAgICAgICA/IHJhd0V4cHIudGV4dHVyZUtleVxuICAgICAgICAgICAgOiBleHByRGF0YVVybFxuICAgICAgICAgICAgPyBgaW1wb3J0ZWRfZmFjZV8ke2V4cHJLZXl9XyR7RGF0ZS5ub3coKX1gXG4gICAgICAgICAgICA6ICcnO1xuICAgICAgICBpZiAoZXhwckRhdGFVcmwgfHwgZXhwclRleEtleSkge1xuICAgICAgICAgIHBhcnNlZEV4cHJzW2V4cHJLZXldID0ge1xuICAgICAgICAgICAgdGV4dHVyZUtleTogZXhwclRleEtleSxcbiAgICAgICAgICAgIGN1c3RvbURhdGFVcmw6IGV4cHJEYXRhVXJsLFxuICAgICAgICAgICAgbGFiZWw6IHR5cGVvZiByYXdFeHByLmxhYmVsID09PSAnc3RyaW5nJyA/IHJhd0V4cHIubGFiZWwgOiBleHByS2V5LFxuICAgICAgICAgIH07XG4gICAgICAgICAgZXhwcmVzc2lvbkNvdW50ICs9IDE7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChPYmplY3Qua2V5cyhwYXJzZWRFeHBycykubGVuZ3RoID4gMCkge1xuICAgICAgICBleHByZXNzaW9ucyA9IHBhcnNlZEV4cHJzO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChzbG90ID09PSAncGFydCcgfHwgc2xvdCA9PT0gJ2ZhY2UnIHx8IHJhdy5ncm91cFRhZyA9PT0gJ2NoYXJhY3RlcicpIHtcbiAgICAgIHBhcnRDb3VudCArPSAxO1xuICAgIH1cblxuICAgIGl0ZW1zLnB1c2goe1xuICAgICAgaWQsXG4gICAgICBsYWJlbCxcbiAgICAgIHNsb3QsXG4gICAgICB0ZXh0dXJlS2V5LFxuICAgICAgY3VzdG9tRGF0YVVybCxcbiAgICAgIHZpc2libGU6IHJhdy52aXNpYmxlICE9PSBmYWxzZSxcbiAgICAgIHg6IGNsYW1wRmluaXRlKHJhdy54LCAwLjAyLCAwLjk4LCAwLjQ1KSxcbiAgICAgIHk6IGNsYW1wRmluaXRlKHJhdy55LCAwLjAyLCAwLjk4LCAwLjU2KSxcbiAgICAgIGRlcHRoOiBjbGFtcEZpbml0ZShyYXcuZGVwdGgsIDIsIDc5MDAsIDIwICsgaSAqIDIpLFxuICAgICAgc2NhbGU6IGNsYW1wRmluaXRlKHJhdy5zY2FsZSwgMC4wNSwgMy4wLCAwLjQ1KSxcbiAgICAgIGZsaXBYOiBCb29sZWFuKHJhdy5mbGlwWCksXG4gICAgICBncm91cFRhZzogdHlwZW9mIHJhdy5ncm91cFRhZyA9PT0gJ3N0cmluZycgPyByYXcuZ3JvdXBUYWcgOiB1bmRlZmluZWQsXG4gICAgICBtb3Rpb24sXG4gICAgICBjYXJlLFxuICAgICAgZXhwcmVzc2lvbnMsXG4gICAgfSk7XG4gIH1cblxuICBjb25zdCBzdGlja2VyczogU3RpY2tlckRhdGFbXSA9IFtdO1xuICBpZiAoQXJyYXkuaXNBcnJheShwYXJzZWQuc3RpY2tlcnMpKSB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBwYXJzZWQuc3RpY2tlcnMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHJhd1N0ID0gcGFyc2VkLnN0aWNrZXJzW2ldO1xuICAgICAgaWYgKCFpc1BsYWluT2JqZWN0KHJhd1N0KSkgY29udGludWU7XG4gICAgICBpZiAodHlwZW9mIHJhd1N0LmVtb2ppICE9PSAnc3RyaW5nJyB8fCAhcmF3U3QuZW1vamkpIGNvbnRpbnVlO1xuICAgICAgc3RpY2tlcnMucHVzaCh7XG4gICAgICAgIGlkOlxuICAgICAgICAgIHR5cGVvZiByYXdTdC5pZCA9PT0gJ3N0cmluZycgJiYgcmF3U3QuaWQudHJpbSgpXG4gICAgICAgICAgICA/IHJhd1N0LmlkLnRyaW0oKVxuICAgICAgICAgICAgOiBgc3QtJHtpfS0ke0RhdGUubm93KCl9YCxcbiAgICAgICAgZW1vamk6IHJhd1N0LmVtb2ppLnNsaWNlKDAsIDgpLFxuICAgICAgICB4OiBjbGFtcEZpbml0ZShyYXdTdC54LCAwLjA0LCAwLjk2LCAwLjUpLFxuICAgICAgICB5OiBjbGFtcEZpbml0ZShyYXdTdC55LCAwLjA0LCAwLjk2LCAwLjUpLFxuICAgICAgICBzY2FsZTogY2xhbXBGaW5pdGUocmF3U3Quc2NhbGUsIDAuMiwgNC4wLCAxLjApLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgcGhvdG9GcmFtZSA9XG4gICAgdHlwZW9mIHBhcnNlZC5waG90b0ZyYW1lID09PSAnc3RyaW5nJyAmJlxuICAgIFZBTElEX1BIT1RPX0ZSQU1FUy5oYXMocGFyc2VkLnBob3RvRnJhbWUgYXMgUGhvdG9GcmFtZVR5cGUpXG4gICAgICA/IChwYXJzZWQucGhvdG9GcmFtZSBhcyBQaG90b0ZyYW1lVHlwZSlcbiAgICAgIDogdW5kZWZpbmVkO1xuXG4gIHJldHVybiB7XG4gICAgb2s6IHRydWUsXG4gICAgZGF0YToge1xuICAgICAgZm9ybWF0OiAncGcydicsXG4gICAgICB2ZXJzaW9uOiB0eXBlb2YgcGFyc2VkLnZlcnNpb24gPT09ICdudW1iZXInID8gcGFyc2VkLnZlcnNpb24gOiAxLFxuICAgICAgZXhwb3J0ZWRBdDogdHlwZW9mIHBhcnNlZC5leHBvcnRlZEF0ID09PSAnc3RyaW5nJyA/IHBhcnNlZC5leHBvcnRlZEF0IDogdW5kZWZpbmVkLFxuICAgICAgc2V0dGluZ3MsXG4gICAgICBpdGVtcyxcbiAgICAgIHN0aWNrZXJzLFxuICAgICAgcGhvdG9GcmFtZSxcbiAgICB9LFxuICAgIHN0YXRzOiB7XG4gICAgICBpdGVtQ291bnQ6IGl0ZW1zLmxlbmd0aCxcbiAgICAgIHBhcnRDb3VudCxcbiAgICAgIGV4cHJlc3Npb25Db3VudCxcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7XG4gIEFDQ0VTU09SWV9QUkVTRVRTLFxuICBBTExfU1BSSVRFX1BSRVNFVFMsXG4gIEJPRFlfUFJFU0VUUyxcbiAgRVhQUkVTU0lPTl9TTE9UUyxcbiAgRVlFU19QUkVTRVRTLFxuICBGTE9PUl9QUkVTRVRTLFxuICBGT09EX1BSRVNFVFMsXG4gIEZVUk5JVFVSRV9QUkVTRVRTLFxuICBIQUlSX1BSRVNFVFMsXG4gIE1PVElPTl9MQUJFTFMsXG4gIFBBUlRfTEFZRVJfTkFNRV9QUkVTRVRTLFxuICBQSE9UT19TVElDS0VSUyxcbiAgV0FMTFBBUEVSX1BSRVNFVFMsXG59IGZyb20gJy4uL2NhdGFsb2cnO1xuaW1wb3J0IHtcbiAgZm9ybWF0UGcydkZpbGVuYW1lLFxuICBnZXREZWZhdWx0UGcydkJhc2VOYW1lLFxuICBwYXJzZUFuZFZhbGlkYXRlUGcydixcbiAgc2VyaWFsaXplUGcydixcbn0gZnJvbSAnLi4vcGcydic7XG5pbXBvcnQgeyBSb29tU2NlbmUgfSBmcm9tICcuLi9zY2VuZXMvUm9vbVNjZW5lJztcbmltcG9ydCB0eXBlIHsgRXhwcmVzc2lvblR5cGUsIE1vdGlvblR5cGUsIFBhcnRTbG90LCBQaG90b0ZyYW1lVHlwZSwgUm9vbUl0ZW1EYXRhIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG50eXBlIERyYXdlclRhYiA9ICdjaGFyYScgfCAnZGVjb3InIHwgJ21vdGlvbicgfCAnY2FyZSc7XG5cbmZ1bmN0aW9uIGVzY2FwZUh0bWwocmF3OiBzdHJpbmcpOiBzdHJpbmcge1xuICByZXR1cm4gcmF3XG4gICAgLnJlcGxhY2UoLyYvZywgJyZhbXA7JylcbiAgICAucmVwbGFjZSgvPC9nLCAnJmx0OycpXG4gICAgLnJlcGxhY2UoLz4vZywgJyZndDsnKVxuICAgIC5yZXBsYWNlKC9cIi9nLCAnJnF1b3Q7JylcbiAgICAucmVwbGFjZSgvJy9nLCAnJiMzOTsnKTtcbn1cblxuZXhwb3J0IGNsYXNzIEFwcFVJIHtcbiAgcHJpdmF0ZSBzY2VuZTogUm9vbVNjZW5lO1xuICBwcml2YXRlIHJvb3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHBob3RvTW9kYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRvYXN0RWw6IEhUTUxFbGVtZW50O1xuXG4gIHByaXZhdGUgYWN0aXZlVGFiOiBEcmF3ZXJUYWIgPSAnY2hhcmEnO1xuICBwcml2YXRlIGRyYXdlckNvbGxhcHNlZCA9IGZhbHNlO1xuICBwcml2YXRlIGN1c3RvbVVwbG9hZFNsb3Q6IFBhcnRTbG90ID0gJ2JvZHknO1xuICBwcml2YXRlIHBlbmRpbmdFeHByZXNzaW9uU2xvdDogRXhwcmVzc2lvblR5cGUgPSAnbm9ybWFsJztcbiAgcHJpdmF0ZSBwZW5kaW5nTmV3TGF5ZXJOYW1lID0gJyc7XG4gIHByaXZhdGUgcGVuZGluZ1JlcGxhY2VMYXllcklkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwZW5kaW5nRXhwb3J0RmlsZW5hbWUgPSBnZXREZWZhdWx0UGcydkJhc2VOYW1lKCk7XG4gIHByaXZhdGUgcGcydkZlZWRiYWNrOiB7IHR5cGU6ICdzdWNjZXNzJyB8ICdlcnJvcic7IG1lc3NhZ2U6IHN0cmluZyB9IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGFzdEV4cG9ydDogeyBmaWxlbmFtZTogc3RyaW5nOyBqc29uOiBzdHJpbmc7IGJsb2JVcmw6IHN0cmluZyB8IG51bGwgfSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBhcnRMYXllckFkZE1vZGU6ICdzaW5nbGUnIHwgJ2JhdGNoJyA9ICdzaW5nbGUnO1xuICBwcml2YXRlIGVkaXRpbmdMYXllcklkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBpc0FkanVzdGluZ1NsaWRlciA9IGZhbHNlO1xuICBwcml2YXRlIGlzRWRpdGluZ1RleHQgPSBmYWxzZTtcbiAgcHJpdmF0ZSB0b2FzdFRpbWVyID0gMDtcblxuICAvLyBQZXJzaXN0ZW50IGhpZGRlbiBmaWxlIGlucHV0c1xuICBwcml2YXRlIHBhcnRMYXllckFkZElucHV0ITogSFRNTElucHV0RWxlbWVudDtcbiAgcHJpdmF0ZSBwYXJ0TGF5ZXJSZXBsYWNlSW5wdXQhOiBIVE1MSW5wdXRFbGVtZW50O1xuICBwcml2YXRlIGN1c3RvbVBhcnRJbnB1dCE6IEhUTUxJbnB1dEVsZW1lbnQ7XG4gIHByaXZhdGUgZmFjZUV4cHJlc3Npb25JbnB1dCE6IEhUTUxJbnB1dEVsZW1lbnQ7XG4gIHByaXZhdGUgY3VzdG9tV2FsbElucHV0ITogSFRNTElucHV0RWxlbWVudDtcbiAgcHJpdmF0ZSBjdXN0b21GbG9vcklucHV0ITogSFRNTElucHV0RWxlbWVudDtcbiAgcHJpdmF0ZSBwZzJ2SW1wb3J0SW5wdXQhOiBIVE1MSW5wdXRFbGVtZW50O1xuXG4gIGNvbnN0cnVjdG9yKHNjZW5lOiBSb29tU2NlbmUpIHtcbiAgICB0aGlzLnNjZW5lID0gc2NlbmU7XG4gICAgdGhpcy5yb290ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLW92ZXJsYXknKSE7XG4gICAgdGhpcy5waG90b01vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Bob3RvLW1vZGFsJykhO1xuICAgIHRoaXMudG9hc3RFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1tc2cnKSE7XG5cbiAgICB0aGlzLmNyZWF0ZUhpZGRlbkZpbGVJbnB1dHMoKTtcbiAgICB0aGlzLnJlbmRlcigpO1xuICAgIHRoaXMuc2NlbmUub25TdGF0ZUNoYW5nZSgoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuaXNBZGp1c3RpbmdTbGlkZXIgJiYgIXRoaXMuaXNFZGl0aW5nVGV4dCkge1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHRoaXMuc2NlbmUub25FeHByZXNzaW9uQ2hhbmdlKCgpID0+IHtcbiAgICAgIHRoaXMudXBkYXRlTGl2ZUV4cHJlc3Npb25CYWRnZXMoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTGl2ZUV4cHJlc3Npb25CYWRnZXMoKTogdm9pZCB7XG4gICAgY29uc3QgY3VyRXhwciA9IHRoaXMuc2NlbmUuZ2V0Q3VycmVudEV4cHJlc3Npb24oKTtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLWV4cHItY2FyZF0nKS5mb3JFYWNoKChjYXJkKSA9PiB7XG4gICAgICBjb25zdCBzbG90ID0gY2FyZC5kYXRhc2V0LmV4cHJDYXJkIGFzIEV4cHJlc3Npb25UeXBlO1xuICAgICAgY29uc3QgaXNMaXZlID0gY3VyRXhwciA9PT0gc2xvdDtcbiAgICAgIGNhcmQuY2xhc3NMaXN0LnRvZ2dsZSgnaXMtbGl2ZScsIGlzTGl2ZSk7XG4gICAgICBjb25zdCBleGlzdGluZ1RhZyA9IGNhcmQucXVlcnlTZWxlY3RvcignLmV4cHItbGl2ZS10YWcnKTtcbiAgICAgIGlmIChpc0xpdmUgJiYgIWV4aXN0aW5nVGFnKSB7XG4gICAgICAgIGNvbnN0IHRhZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgICAgdGFnLmNsYXNzTmFtZSA9ICdleHByLWxpdmUtdGFnJztcbiAgICAgICAgdGFnLnRleHRDb250ZW50ID0gJ1x1ODg2OFx1NzkzQVx1NEUyRCc7XG4gICAgICAgIGNhcmQuYXBwZW5kQ2hpbGQodGFnKTtcbiAgICAgIH0gZWxzZSBpZiAoIWlzTGl2ZSAmJiBleGlzdGluZ1RhZykge1xuICAgICAgICBleGlzdGluZ1RhZy5yZW1vdmUoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93VG9hc3QobXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0RWwudGV4dENvbnRlbnQgPSBtc2c7XG4gICAgdGhpcy50b2FzdEVsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lcik7XG4gICAgdGhpcy50b2FzdFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy50b2FzdEVsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9LCAyNDAwKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSGlkZGVuRmlsZUlucHV0cygpOiB2b2lkIHtcbiAgICB0aGlzLnBhcnRMYXllckFkZElucHV0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtcbiAgICB0aGlzLnBhcnRMYXllckFkZElucHV0LnR5cGUgPSAnZmlsZSc7XG4gICAgdGhpcy5wYXJ0TGF5ZXJBZGRJbnB1dC5hY2NlcHQgPSAnaW1hZ2UvcG5nLGltYWdlL2pwZWcsaW1hZ2Uvd2VicCc7XG4gICAgdGhpcy5wYXJ0TGF5ZXJBZGRJbnB1dC5tdWx0aXBsZSA9IHRydWU7XG4gICAgdGhpcy5wYXJ0TGF5ZXJBZGRJbnB1dC5jbGFzc05hbWUgPSAnaGlkZGVuLWlucHV0JztcbiAgICB0aGlzLnBhcnRMYXllckFkZElucHV0Lm9uY2hhbmdlID0gYXN5bmMgKCkgPT4ge1xuICAgICAgY29uc3QgZmlsZXMgPSBBcnJheS5mcm9tKHRoaXMucGFydExheWVyQWRkSW5wdXQuZmlsZXMgPz8gW10pO1xuICAgICAgdGhpcy5wYXJ0TGF5ZXJBZGRJbnB1dC52YWx1ZSA9ICcnO1xuICAgICAgaWYgKGZpbGVzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgICBjb25zdCB0eXBlZE5hbWUgPSB0aGlzLnBlbmRpbmdOZXdMYXllck5hbWUudHJpbSgpO1xuICAgICAgaWYgKHRoaXMucGFydExheWVyQWRkTW9kZSA9PT0gJ3NpbmdsZScgJiYgZmlsZXMubGVuZ3RoID09PSAxKSB7XG4gICAgICAgIGNvbnN0IGZpbGUgPSBmaWxlc1swXTtcbiAgICAgICAgY29uc3QgZGF0YVVybCA9IGF3YWl0IHRoaXMucmVhZEltYWdlQXNEYXRhVXJsKGZpbGUsIDc2OCk7XG4gICAgICAgIGNvbnN0IGZhbGxiYWNrTmFtZSA9IGZpbGUubmFtZS5yZXBsYWNlKC9cXC5bXi5dKyQvLCAnJykuc2xpY2UoMCwgMjApIHx8ICdcdTMwRDFcdTMwRkNcdTMwQzQnO1xuICAgICAgICBjb25zdCBsYWJlbCA9IHR5cGVkTmFtZSB8fCBmYWxsYmFja05hbWU7XG4gICAgICAgIHRoaXMucGVuZGluZ05ld0xheWVyTmFtZSA9ICcnO1xuICAgICAgICBhd2FpdCB0aGlzLnNjZW5lLmFkZFBhcnRMYXllcihsYWJlbCwgZGF0YVVybCk7XG4gICAgICAgIHRoaXMuc2hvd1RvYXN0KGBcdTMwRUNcdTMwQTRcdTMwRTRcdTMwRkNcdTMwMEMke2xhYmVsfVx1MzAwRFx1MzA5Mlx1OEZGRFx1NTJBMFx1MzA1N1x1MzA3RVx1MzA1N1x1MzA1Rlx1RkYwMWApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgZW50cmllczogQXJyYXk8eyBsYWJlbDogc3RyaW5nOyBkYXRhVXJsOiBzdHJpbmcgfT4gPSBbXTtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBmaWxlcy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgIGNvbnN0IGZpbGUgPSBmaWxlc1tpXTtcbiAgICAgICAgICBjb25zdCBkYXRhVXJsID0gYXdhaXQgdGhpcy5yZWFkSW1hZ2VBc0RhdGFVcmwoZmlsZSwgNzY4KTtcbiAgICAgICAgICBjb25zdCBmaWxlTGFiZWwgPSBmaWxlLm5hbWUucmVwbGFjZSgvXFwuW14uXSskLywgJycpLnNsaWNlKDAsIDIwKSB8fCBgXHUzMEQxXHUzMEZDXHUzMEM0JHtpICsgMX1gO1xuICAgICAgICAgIGNvbnN0IGxhYmVsID0gaSA9PT0gMCAmJiB0eXBlZE5hbWUgJiYgdGhpcy5wYXJ0TGF5ZXJBZGRNb2RlID09PSAnc2luZ2xlJyA/IHR5cGVkTmFtZSA6IGZpbGVMYWJlbDtcbiAgICAgICAgICBlbnRyaWVzLnB1c2goeyBsYWJlbCwgZGF0YVVybCB9KTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnBlbmRpbmdOZXdMYXllck5hbWUgPSAnJztcbiAgICAgICAgY29uc3QgY291bnQgPSBhd2FpdCB0aGlzLnNjZW5lLmFkZFBhcnRMYXllcnNCYXRjaChlbnRyaWVzKTtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoYCR7Y291bnR9XHU1MDBCXHUzMDZFXHUzMEQxXHUzMEZDXHUzMEM0XHUzMEVDXHUzMEE0XHUzMEU0XHUzMEZDXHUzMDkyXHU4RkZEXHU1MkEwXHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGXHVGRjAxYCk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIHRoaXMucGFydExheWVyUmVwbGFjZUlucHV0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtcbiAgICB0aGlzLnBhcnRMYXllclJlcGxhY2VJbnB1dC50eXBlID0gJ2ZpbGUnO1xuICAgIHRoaXMucGFydExheWVyUmVwbGFjZUlucHV0LmFjY2VwdCA9ICdpbWFnZS9wbmcsaW1hZ2UvanBlZyxpbWFnZS93ZWJwJztcbiAgICB0aGlzLnBhcnRMYXllclJlcGxhY2VJbnB1dC5jbGFzc05hbWUgPSAnaGlkZGVuLWlucHV0JztcbiAgICB0aGlzLnBhcnRMYXllclJlcGxhY2VJbnB1dC5vbmNoYW5nZSA9IGFzeW5jICgpID0+IHtcbiAgICAgIGNvbnN0IGZpbGUgPSB0aGlzLnBhcnRMYXllclJlcGxhY2VJbnB1dC5maWxlcz8uWzBdO1xuICAgICAgdGhpcy5wYXJ0TGF5ZXJSZXBsYWNlSW5wdXQudmFsdWUgPSAnJztcbiAgICAgIGNvbnN0IHRhcmdldElkID0gdGhpcy5wZW5kaW5nUmVwbGFjZUxheWVySWQ7XG4gICAgICB0aGlzLnBlbmRpbmdSZXBsYWNlTGF5ZXJJZCA9IG51bGw7XG4gICAgICBpZiAoIWZpbGUgfHwgIXRhcmdldElkKSByZXR1cm47XG5cbiAgICAgIGNvbnN0IGRhdGFVcmwgPSBhd2FpdCB0aGlzLnJlYWRJbWFnZUFzRGF0YVVybChmaWxlLCA3NjgpO1xuICAgICAgY29uc3QgbGFiZWwgPSBmaWxlLm5hbWUucmVwbGFjZSgvXFwuW14uXSskLywgJycpLnNsaWNlKDAsIDIwKTtcbiAgICAgIGF3YWl0IHRoaXMuc2NlbmUucmVwbGFjZVBhcnRMYXllckltYWdlKHRhcmdldElkLCBkYXRhVXJsLCBsYWJlbCk7XG4gICAgICBjb25zdCBpdGVtID0gdGhpcy5zY2VuZS5nZXRJdGVtcygpLmZpbmQoKGl0KSA9PiBpdC5pZCA9PT0gdGFyZ2V0SWQpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoYFx1MzAwQyR7aXRlbT8ubGFiZWwgPz8gbGFiZWx9XHUzMDBEXHUzMDZFUE5HXHUzMDkyXHU4QTJEXHU1QjlBXHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGXHVGRjAxYCk7XG4gICAgfTtcblxuICAgIHRoaXMuY3VzdG9tUGFydElucHV0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtcbiAgICB0aGlzLmN1c3RvbVBhcnRJbnB1dC50eXBlID0gJ2ZpbGUnO1xuICAgIHRoaXMuY3VzdG9tUGFydElucHV0LmFjY2VwdCA9ICdpbWFnZS9wbmcsaW1hZ2UvanBlZyxpbWFnZS93ZWJwJztcbiAgICB0aGlzLmN1c3RvbVBhcnRJbnB1dC5jbGFzc05hbWUgPSAnaGlkZGVuLWlucHV0JztcbiAgICB0aGlzLmN1c3RvbVBhcnRJbnB1dC5vbmNoYW5nZSA9IGFzeW5jICgpID0+IHtcbiAgICAgIGNvbnN0IGZpbGUgPSB0aGlzLmN1c3RvbVBhcnRJbnB1dC5maWxlcz8uWzBdO1xuICAgICAgdGhpcy5jdXN0b21QYXJ0SW5wdXQudmFsdWUgPSAnJztcbiAgICAgIGlmICghZmlsZSkgcmV0dXJuO1xuICAgICAgY29uc3Qgc2VsZWN0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndXBsb2FkLXNsb3Qtc2VsZWN0JykgYXMgSFRNTFNlbGVjdEVsZW1lbnQgfCBudWxsO1xuICAgICAgY29uc3Qgc2xvdCA9IChzZWxlY3RFbD8udmFsdWUgYXMgUGFydFNsb3QpIHx8IHRoaXMuY3VzdG9tVXBsb2FkU2xvdCB8fCAnYm9keSc7XG4gICAgICB0aGlzLmN1c3RvbVVwbG9hZFNsb3QgPSBzbG90O1xuICAgICAgY29uc3QgZGF0YVVybCA9IGF3YWl0IHRoaXMucmVhZEltYWdlQXNEYXRhVXJsKGZpbGUsIDc2OCk7XG4gICAgICBjb25zdCBsYWJlbCA9IGZpbGUubmFtZS5yZXBsYWNlKC9cXC5bXi5dKyQvLCAnJykuc2xpY2UoMCwgMTQpIHx8ICdcdTMwQUJcdTMwQjlcdTMwQkZcdTMwRTAnO1xuICAgICAgYXdhaXQgdGhpcy5zY2VuZS5hZGRDdXN0b21JdGVtKGxhYmVsLCBzbG90LCBkYXRhVXJsKTtcbiAgICAgIGlmIChzbG90ID09PSAnYm9keScgfHwgc2xvdCA9PT0gJ2N1c3RvbScpIHtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoYFx1MzAwQyR7bGFiZWx9XHUzMDBEXHUzMDRDXHU5MDRBXHUzMDczXHUzMDZCXHU2NzY1XHUzMDVGXHUzMDg4XHVGRjAxYCk7XG4gICAgICB9IGVsc2UgaWYgKHNsb3QgPT09ICdwYXJ0Jykge1xuICAgICAgICB0aGlzLnNob3dUb2FzdChgXHUzMEVDXHUzMEE0XHUzMEU0XHUzMEZDXHUzMDBDJHtsYWJlbH1cdTMwMERcdTMwOTJcdThGRkRcdTUyQTBcdTMwNTdcdTMwN0VcdTMwNTdcdTMwNUZcdUZGMDFgKTtcbiAgICAgIH0gZWxzZSBpZiAoc2xvdCA9PT0gJ2ZhY2UnKSB7XG4gICAgICAgIHRoaXMuc2hvd1RvYXN0KGBcdTMwMEMke2xhYmVsfVx1MzAwRFx1MzA5Mlx1OTg1NFx1NTE2OFx1NEY1M1x1RkYwOFx1OTAxQVx1NUUzOFx1RkYwOVx1MzA2Qlx1OEEyRFx1NUI5QVx1MzA1N1x1MzA3RVx1MzA1N1x1MzA1Rlx1RkYwMWApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoYFx1MzAwQyR7bGFiZWx9XHUzMDBEXHUzMDkyXHUzMDRBXHU5MEU4XHU1QzRCXHUzMDZCXHU4RkZEXHU1MkEwXHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGXHVGRjAxYCk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIHRoaXMuZmFjZUV4cHJlc3Npb25JbnB1dCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2lucHV0Jyk7XG4gICAgdGhpcy5mYWNlRXhwcmVzc2lvbklucHV0LnR5cGUgPSAnZmlsZSc7XG4gICAgdGhpcy5mYWNlRXhwcmVzc2lvbklucHV0LmFjY2VwdCA9ICdpbWFnZS9wbmcsaW1hZ2UvanBlZyxpbWFnZS93ZWJwJztcbiAgICB0aGlzLmZhY2VFeHByZXNzaW9uSW5wdXQuY2xhc3NOYW1lID0gJ2hpZGRlbi1pbnB1dCc7XG4gICAgdGhpcy5mYWNlRXhwcmVzc2lvbklucHV0Lm9uY2hhbmdlID0gYXN5bmMgKCkgPT4ge1xuICAgICAgY29uc3QgZmlsZSA9IHRoaXMuZmFjZUV4cHJlc3Npb25JbnB1dC5maWxlcz8uWzBdO1xuICAgICAgdGhpcy5mYWNlRXhwcmVzc2lvbklucHV0LnZhbHVlID0gJyc7XG4gICAgICBpZiAoIWZpbGUpIHJldHVybjtcbiAgICAgIGNvbnN0IGV4cHJUeXBlID0gdGhpcy5wZW5kaW5nRXhwcmVzc2lvblNsb3Q7XG4gICAgICBjb25zdCBkYXRhVXJsID0gYXdhaXQgdGhpcy5yZWFkSW1hZ2VBc0RhdGFVcmwoZmlsZSwgNzY4KTtcbiAgICAgIGNvbnN0IGxhYmVsID0gZmlsZS5uYW1lLnJlcGxhY2UoL1xcLlteLl0rJC8sICcnKS5zbGljZSgwLCAxNCkgfHwgZXhwclR5cGU7XG4gICAgICBhd2FpdCB0aGlzLnNjZW5lLnNldEZhY2VFeHByZXNzaW9uKGV4cHJUeXBlLCBkYXRhVXJsLCBsYWJlbCk7XG4gICAgICBjb25zdCBtZXRhID0gRVhQUkVTU0lPTl9TTE9UUy5maW5kKChlKSA9PiBlLnR5cGUgPT09IGV4cHJUeXBlKTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KGBcdTMwMEMke21ldGE/LmxhYmVsID8/IGV4cHJUeXBlfVx1MzAwRFx1MzA2RVx1OTg1NFx1NTE2OFx1NEY1M1BOR1x1MzA5Mlx1OEEyRFx1NUI5QVx1MzA1N1x1MzA3RVx1MzA1N1x1MzA1Rlx1RkYwMWApO1xuICAgIH07XG5cbiAgICB0aGlzLmN1c3RvbVdhbGxJbnB1dCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2lucHV0Jyk7XG4gICAgdGhpcy5jdXN0b21XYWxsSW5wdXQudHlwZSA9ICdmaWxlJztcbiAgICB0aGlzLmN1c3RvbVdhbGxJbnB1dC5hY2NlcHQgPSAnaW1hZ2UvcG5nLGltYWdlL2pwZWcsaW1hZ2Uvd2VicCc7XG4gICAgdGhpcy5jdXN0b21XYWxsSW5wdXQuY2xhc3NOYW1lID0gJ2hpZGRlbi1pbnB1dCc7XG4gICAgdGhpcy5jdXN0b21XYWxsSW5wdXQub25jaGFuZ2UgPSBhc3luYyAoKSA9PiB7XG4gICAgICBjb25zdCBmaWxlID0gdGhpcy5jdXN0b21XYWxsSW5wdXQuZmlsZXM/LlswXTtcbiAgICAgIHRoaXMuY3VzdG9tV2FsbElucHV0LnZhbHVlID0gJyc7XG4gICAgICBpZiAoIWZpbGUpIHJldHVybjtcbiAgICAgIGNvbnN0IGRhdGFVcmwgPSBhd2FpdCB0aGlzLnJlYWRJbWFnZUFzRGF0YVVybChmaWxlLCAxMjgwKTtcbiAgICAgIGF3YWl0IHRoaXMuc2NlbmUuc2V0V2FsbHBhcGVyKGBjdXN0b21fd2FsbF8ke0RhdGUubm93KCl9YCwgZGF0YVVybCk7XG4gICAgICB0aGlzLnNob3dUb2FzdCgnXHUzMEFCXHUzMEI5XHUzMEJGXHUzMEUwXHU1OEMxXHU3RDE5XHUzMDZCXHU1OTA5XHU2NkY0XHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGXHVGRjAxJyk7XG4gICAgfTtcblxuICAgIHRoaXMuY3VzdG9tRmxvb3JJbnB1dCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2lucHV0Jyk7XG4gICAgdGhpcy5jdXN0b21GbG9vcklucHV0LnR5cGUgPSAnZmlsZSc7XG4gICAgdGhpcy5jdXN0b21GbG9vcklucHV0LmFjY2VwdCA9ICdpbWFnZS9wbmcsaW1hZ2UvanBlZyxpbWFnZS93ZWJwJztcbiAgICB0aGlzLmN1c3RvbUZsb29ySW5wdXQuY2xhc3NOYW1lID0gJ2hpZGRlbi1pbnB1dCc7XG4gICAgdGhpcy5jdXN0b21GbG9vcklucHV0Lm9uY2hhbmdlID0gYXN5bmMgKCkgPT4ge1xuICAgICAgY29uc3QgZmlsZSA9IHRoaXMuY3VzdG9tRmxvb3JJbnB1dC5maWxlcz8uWzBdO1xuICAgICAgdGhpcy5jdXN0b21GbG9vcklucHV0LnZhbHVlID0gJyc7XG4gICAgICBpZiAoIWZpbGUpIHJldHVybjtcbiAgICAgIGNvbnN0IGRhdGFVcmwgPSBhd2FpdCB0aGlzLnJlYWRJbWFnZUFzRGF0YVVybChmaWxlLCAxMDI0KTtcbiAgICAgIGF3YWl0IHRoaXMuc2NlbmUuc2V0Rmxvb3IoYGN1c3RvbV9mbG9vcl8ke0RhdGUubm93KCl9YCwgZGF0YVVybCk7XG4gICAgICB0aGlzLnNob3dUb2FzdCgnXHUzMEFCXHUzMEI5XHUzMEJGXHUzMEUwXHU1RThBXHUzMDZCXHU1OTA5XHU2NkY0XHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGXHVGRjAxJyk7XG4gICAgfTtcblxuICAgIHRoaXMucGcydkltcG9ydElucHV0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtcbiAgICB0aGlzLnBnMnZJbXBvcnRJbnB1dC50eXBlID0gJ2ZpbGUnO1xuICAgIC8vIE9taXQgcmVzdHJpY3RpdmUgYWNjZXB0IGF0dHJpYnV0ZSBzbyBTYWZhcmkvaU9TIEZpbGVzIG5ldmVyIGdyZXlzIG91dCBjdXN0b20gLnBnMnYgZmlsZXNcbiAgICB0aGlzLnBnMnZJbXBvcnRJbnB1dC5jbGFzc05hbWUgPSAnaGlkZGVuLWlucHV0JztcbiAgICB0aGlzLnBnMnZJbXBvcnRJbnB1dC5vbmNoYW5nZSA9IGFzeW5jICgpID0+IHtcbiAgICAgIGNvbnN0IGZpbGUgPSB0aGlzLnBnMnZJbXBvcnRJbnB1dC5maWxlcz8uWzBdO1xuICAgICAgdGhpcy5wZzJ2SW1wb3J0SW5wdXQudmFsdWUgPSAnJztcbiAgICAgIGlmICghZmlsZSkgcmV0dXJuO1xuICAgICAgdHJ5IHtcbiAgICAgICAgdGhpcy5yZXZva2VMYXN0RXhwb3J0VXJsKCk7XG4gICAgICAgIHRoaXMubGFzdEV4cG9ydCA9IG51bGw7XG4gICAgICAgIGNvbnN0IHRleHQgPSBhd2FpdCB0aGlzLnJlYWRGaWxlQXNUZXh0KGZpbGUpO1xuICAgICAgICBjb25zdCByZXN1bHQgPSBwYXJzZUFuZFZhbGlkYXRlUGcydih0ZXh0KTtcbiAgICAgICAgaWYgKCFyZXN1bHQub2spIHtcbiAgICAgICAgICB0aGlzLnBnMnZGZWVkYmFjayA9IHsgdHlwZTogJ2Vycm9yJywgbWVzc2FnZTogcmVzdWx0LmVycm9yIH07XG4gICAgICAgICAgdGhpcy5zaG93VG9hc3QocmVzdWx0LmVycm9yKTtcbiAgICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmVkaXRpbmdMYXllcklkID0gbnVsbDtcbiAgICAgICAgdGhpcy5pc0VkaXRpbmdUZXh0ID0gZmFsc2U7XG4gICAgICAgIGNvbnN0IGltcG9ydGVkU3RlbSA9IGZpbGUubmFtZS5yZXBsYWNlKC8oXFwucGcydikrKFxcLihqc29ufHR4dCkpPyQvaSwgJycpLnRyaW0oKTtcbiAgICAgICAgaWYgKGltcG9ydGVkU3RlbSkge1xuICAgICAgICAgIHRoaXMucGVuZGluZ0V4cG9ydEZpbGVuYW1lID0gaW1wb3J0ZWRTdGVtO1xuICAgICAgICB9XG4gICAgICAgIGF3YWl0IHRoaXMuc2NlbmUubG9hZFJvb21EYXRhKHJlc3VsdC5kYXRhKTtcbiAgICAgICAgY29uc3QgZGV0YWlsID1cbiAgICAgICAgICByZXN1bHQuc3RhdHMuZXhwcmVzc2lvbkNvdW50ID4gMFxuICAgICAgICAgICAgPyBgXHVGRjA4XHUzMEQxXHUzMEZDXHUzMEM0XHU3QjQ5ICR7cmVzdWx0LnN0YXRzLml0ZW1Db3VudH1cdTUwMEIgLyBcdTYxMUZcdTYwQzVcdTVERUVcdTUyMDYgJHtyZXN1bHQuc3RhdHMuZXhwcmVzc2lvbkNvdW50fVx1N0EyRVx1RkYwOWBcbiAgICAgICAgICAgIDogYFx1RkYwOFx1MzBEMVx1MzBGQ1x1MzBDNFx1N0I0OSAke3Jlc3VsdC5zdGF0cy5pdGVtQ291bnR9XHU1MDBCXHVGRjA5YDtcbiAgICAgICAgdGhpcy5wZzJ2RmVlZGJhY2sgPSB7XG4gICAgICAgICAgdHlwZTogJ3N1Y2Nlc3MnLFxuICAgICAgICAgIG1lc3NhZ2U6IGBcdTMwMEMke2ZpbGUubmFtZX1cdTMwMERcdTMwOTJcdThBQURcdTMwN0ZcdThGQkNcdTMwN0ZcdTMwN0VcdTMwNTdcdTMwNUYke2RldGFpbH1gLFxuICAgICAgICB9O1xuICAgICAgICB0aGlzLnNob3dUb2FzdChgXHUzMDBDJHtmaWxlLm5hbWV9XHUzMDBEXHUzMDkyXHU4QUFEXHUzMDdGXHU4RkJDXHUzMDdGXHUzMDdFXHUzMDU3XHUzMDVGXHVGRjAxYCk7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcucGcydi1mZWVkYmFjaycpPy5zY3JvbGxJbnRvVmlldyh7IGJsb2NrOiAnbmVhcmVzdCcgfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgY29uc3QgZXJyTXNnID0gJ1x1MzBENVx1MzBBMVx1MzBBNFx1MzBFQlx1MzA2RVx1OEFBRFx1MzA3Rlx1OEZCQ1x1MzA3Rlx1MzA2Qlx1NTkzMVx1NjU1N1x1MzA1N1x1MzA3RVx1MzA1N1x1MzA1Ric7XG4gICAgICAgIHRoaXMucGcydkZlZWRiYWNrID0geyB0eXBlOiAnZXJyb3InLCBtZXNzYWdlOiBlcnJNc2cgfTtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoZXJyTXNnKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJy5wZzJ2LWZlZWRiYWNrJyk/LnNjcm9sbEludG9WaWV3KHsgYmxvY2s6ICduZWFyZXN0JyB9KTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgZG9jdW1lbnQuYm9keS5hcHBlbmQoXG4gICAgICB0aGlzLnBhcnRMYXllckFkZElucHV0LFxuICAgICAgdGhpcy5wYXJ0TGF5ZXJSZXBsYWNlSW5wdXQsXG4gICAgICB0aGlzLmN1c3RvbVBhcnRJbnB1dCxcbiAgICAgIHRoaXMuZmFjZUV4cHJlc3Npb25JbnB1dCxcbiAgICAgIHRoaXMuY3VzdG9tV2FsbElucHV0LFxuICAgICAgdGhpcy5jdXN0b21GbG9vcklucHV0LFxuICAgICAgdGhpcy5wZzJ2SW1wb3J0SW5wdXRcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSByZWFkSW1hZ2VBc0RhdGFVcmwoZmlsZTogRmlsZSwgbWF4RGltOiBudW1iZXIpOiBQcm9taXNlPHN0cmluZz4ge1xuICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuICAgICAgY29uc3QgcmVhZGVyID0gbmV3IEZpbGVSZWFkZXIoKTtcbiAgICAgIHJlYWRlci5vbmxvYWQgPSAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHJhd1VybCA9IFN0cmluZyhyZWFkZXIucmVzdWx0IHx8ICcnKTtcbiAgICAgICAgY29uc3QgaW1nID0gbmV3IEltYWdlKCk7XG4gICAgICAgIGltZy5vbmxvYWQgPSAoKSA9PiB7XG4gICAgICAgICAgaWYgKGltZy53aWR0aCA8PSBtYXhEaW0gJiYgaW1nLmhlaWdodCA8PSBtYXhEaW0pIHtcbiAgICAgICAgICAgIHJlc29sdmUocmF3VXJsKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3Qgc2NhbGUgPSBtYXhEaW0gLyBNYXRoLm1heChpbWcud2lkdGgsIGltZy5oZWlnaHQpO1xuICAgICAgICAgIGNvbnN0IGN3ID0gTWF0aC5yb3VuZChpbWcud2lkdGggKiBzY2FsZSk7XG4gICAgICAgICAgY29uc3QgY2ggPSBNYXRoLnJvdW5kKGltZy5oZWlnaHQgKiBzY2FsZSk7XG4gICAgICAgICAgY29uc3QgY2FudmFzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG4gICAgICAgICAgY2FudmFzLndpZHRoID0gY3c7XG4gICAgICAgICAgY2FudmFzLmhlaWdodCA9IGNoO1xuICAgICAgICAgIGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KCcyZCcpO1xuICAgICAgICAgIGN0eD8uZHJhd0ltYWdlKGltZywgMCwgMCwgY3csIGNoKTtcbiAgICAgICAgICByZXNvbHZlKGNhbnZhcy50b0RhdGFVUkwoZmlsZS50eXBlID09PSAnaW1hZ2UvanBlZycgPyAnaW1hZ2UvanBlZycgOiAnaW1hZ2UvcG5nJywgMC45KSk7XG4gICAgICAgIH07XG4gICAgICAgIGltZy5vbmVycm9yID0gKCkgPT4gcmVzb2x2ZShyYXdVcmwpO1xuICAgICAgICBpbWcuc3JjID0gcmF3VXJsO1xuICAgICAgfTtcbiAgICAgIHJlYWRlci5yZWFkQXNEYXRhVVJMKGZpbGUpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZWFkRmlsZUFzVGV4dChmaWxlOiBGaWxlKTogUHJvbWlzZTxzdHJpbmc+IHtcbiAgICBpZiAodHlwZW9mIGZpbGUudGV4dCA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgcmV0dXJuIGZpbGUudGV4dCgpO1xuICAgIH1cbiAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgY29uc3QgcmVhZGVyID0gbmV3IEZpbGVSZWFkZXIoKTtcbiAgICAgIHJlYWRlci5vbmxvYWQgPSAoKSA9PiByZXNvbHZlKFN0cmluZyhyZWFkZXIucmVzdWx0ID8/ICcnKSk7XG4gICAgICByZWFkZXIub25lcnJvciA9ICgpID0+IHJlamVjdChyZWFkZXIuZXJyb3IgPz8gbmV3IEVycm9yKCdGaWxlIHJlYWQgZmFpbGVkJykpO1xuICAgICAgcmVhZGVyLnJlYWRBc1RleHQoZmlsZSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJldm9rZUxhc3RFeHBvcnRVcmwoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubGFzdEV4cG9ydD8uYmxvYlVybCkge1xuICAgICAgY29uc3Qgb2xkVXJsID0gdGhpcy5sYXN0RXhwb3J0LmJsb2JVcmw7XG4gICAgICB0aGlzLmxhc3RFeHBvcnQuYmxvYlVybCA9IG51bGw7XG4gICAgICB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgVVJMLnJldm9rZU9iamVjdFVSTChvbGRVcmwpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAvLyBJZ25vcmUgcmV2b2tlIGZhaWx1cmVzXG4gICAgICAgIH1cbiAgICAgIH0sIDEwMDAwKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkUGcydkRhdGFVcmwoanNvbjogc3RyaW5nLCBtaW1lID0gJ2FwcGxpY2F0aW9uL29jdGV0LXN0cmVhbScpOiBzdHJpbmcge1xuICAgIHJldHVybiBgZGF0YToke21pbWV9O2NoYXJzZXQ9dXRmLTgsJHtlbmNvZGVVUklDb21wb25lbnQoanNvbil9YDtcbiAgfVxuXG4gIHByaXZhdGUgY2FuU2hhcmVQZzJ2RmlsZShmaWxlbmFtZTogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHR5cGVvZiBuYXZpZ2F0b3IgPT09ICd1bmRlZmluZWQnIHx8IHR5cGVvZiBuYXZpZ2F0b3Iuc2hhcmUgIT09ICdmdW5jdGlvbicgfHwgdHlwZW9mIEZpbGUgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIGlmICh0eXBlb2YgbmF2aWdhdG9yLmNhblNoYXJlID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwcm9iZSA9IG5ldyBGaWxlKFsnJ10sIGZpbGVuYW1lLCB7IHR5cGU6ICdhcHBsaWNhdGlvbi9vY3RldC1zdHJlYW0nIH0pO1xuICAgICAgICByZXR1cm4gbmF2aWdhdG9yLmNhblNoYXJlKHsgZmlsZXM6IFtwcm9iZV0gfSk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIGNvcHlUZXh0VG9DbGlwYm9hcmQodGV4dDogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuPiB7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChuYXZpZ2F0b3IuY2xpcGJvYXJkICYmIHR5cGVvZiBuYXZpZ2F0b3IuY2xpcGJvYXJkLndyaXRlVGV4dCA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICBhd2FpdCBuYXZpZ2F0b3IuY2xpcGJvYXJkLndyaXRlVGV4dCh0ZXh0KTtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gZXhlY0NvbW1hbmQgZmFsbGJhY2tcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHRhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgndGV4dGFyZWEnKTtcbiAgICAgIHRhLnZhbHVlID0gdGV4dDtcbiAgICAgIHRhLnNldEF0dHJpYnV0ZSgncmVhZG9ubHknLCAndHJ1ZScpO1xuICAgICAgdGEuc3R5bGUucG9zaXRpb24gPSAnZml4ZWQnO1xuICAgICAgdGEuc3R5bGUubGVmdCA9ICctOTk5OXB4JztcbiAgICAgIHRhLnN0eWxlLnRvcCA9ICctOTk5OXB4JztcbiAgICAgIGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQodGEpO1xuICAgICAgdGEuc2VsZWN0KCk7XG4gICAgICB0YS5zZXRTZWxlY3Rpb25SYW5nZSgwLCB0ZXh0Lmxlbmd0aCk7XG4gICAgICBjb25zdCBvayA9IGRvY3VtZW50LmV4ZWNDb21tYW5kKCdjb3B5Jyk7XG4gICAgICB0YS5yZW1vdmUoKTtcbiAgICAgIHJldHVybiBvaztcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGV4cG9ydFBnMnYoKTogdm9pZCB7XG4gICAgY29uc3QgaW5wdXRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnB1dC1leHBvcnQtZmlsZW5hbWUnKSBhcyBIVE1MSW5wdXRFbGVtZW50IHwgbnVsbDtcbiAgICBpZiAoaW5wdXRFbCkge1xuICAgICAgdGhpcy5wZW5kaW5nRXhwb3J0RmlsZW5hbWUgPSBpbnB1dEVsLnZhbHVlO1xuICAgIH1cbiAgICBjb25zdCBmaWxlbmFtZSA9IGZvcm1hdFBnMnZGaWxlbmFtZSh0aGlzLnBlbmRpbmdFeHBvcnRGaWxlbmFtZSk7XG4gICAgY29uc3QgZGF0YSA9IHRoaXMuc2NlbmUuZ2V0Um9vbURhdGEoKTtcbiAgICBjb25zdCBqc29uID0gc2VyaWFsaXplUGcydihkYXRhKTtcblxuICAgIHRoaXMucmV2b2tlTGFzdEV4cG9ydFVybCgpO1xuXG4gICAgbGV0IHBlcnNpc3RlbnRCbG9iVXJsOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgdGVtcEJsb2JVcmw6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICAvLyBVc2UgYXBwbGljYXRpb24vb2N0ZXQtc3RyZWFtIHNvIFNhZmFyaSBkb2VzIG5vdCBwcmV2aWV3IEpTT04gaW5saW5lIG9yIGFwcGVuZCAuanNvblxuICAgICAgY29uc3QgYmxvYiA9IG5ldyBCbG9iKFtqc29uXSwgeyB0eXBlOiAnYXBwbGljYXRpb24vb2N0ZXQtc3RyZWFtJyB9KTtcbiAgICAgIGlmICh0eXBlb2YgVVJMICE9PSAndW5kZWZpbmVkJyAmJiB0eXBlb2YgVVJMLmNyZWF0ZU9iamVjdFVSTCA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICBwZXJzaXN0ZW50QmxvYlVybCA9IFVSTC5jcmVhdGVPYmplY3RVUkwoYmxvYik7XG4gICAgICAgIHRlbXBCbG9iVXJsID0gVVJMLmNyZWF0ZU9iamVjdFVSTChibG9iKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIHBlcnNpc3RlbnRCbG9iVXJsID0gbnVsbDtcbiAgICAgIHRlbXBCbG9iVXJsID0gbnVsbDtcbiAgICB9XG5cbiAgICB0aGlzLmxhc3RFeHBvcnQgPSB7XG4gICAgICBmaWxlbmFtZSxcbiAgICAgIGpzb24sXG4gICAgICBibG9iVXJsOiBwZXJzaXN0ZW50QmxvYlVybCxcbiAgICB9O1xuXG4gICAgbGV0IHRyaWdnZXJlZERvd25sb2FkID0gZmFsc2U7XG4gICAgY29uc3QgZG93bmxvYWRIcmVmID0gdGVtcEJsb2JVcmwgPz8gdGhpcy5idWlsZFBnMnZEYXRhVXJsKGpzb24pO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYScpO1xuICAgICAgYS5ocmVmID0gZG93bmxvYWRIcmVmO1xuICAgICAgYS5kb3dubG9hZCA9IGZpbGVuYW1lO1xuICAgICAgYS5yZWwgPSAnbm9vcGVuZXInO1xuICAgICAgYS5zdHlsZS5wb3NpdGlvbiA9ICdmaXhlZCc7XG4gICAgICBhLnN0eWxlLmxlZnQgPSAnLTk5OTlweCc7XG4gICAgICBhLnN0eWxlLnRvcCA9ICctOTk5OXB4JztcbiAgICAgIGEuc3R5bGUub3BhY2l0eSA9ICcwJztcbiAgICAgIGEuc3R5bGUucG9pbnRlckV2ZW50cyA9ICdub25lJztcbiAgICAgIGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQoYSk7XG4gICAgICBhLmNsaWNrKCk7XG4gICAgICB0cmlnZ2VyZWREb3dubG9hZCA9IHRydWU7XG4gICAgICAvLyBLZWVwIHRoZSBhbmNob3IgYW5kIG9iamVjdCBVUkwgYWxpdmUgbG9uZyBlbm91Z2ggZm9yIFNhZmFyaSdzIGFzeW5jIGRvd25sb2FkIHBpcGVsaW5lIC8gcHJvbXB0XG4gICAgICB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIGEucmVtb3ZlKCk7XG4gICAgICAgIGlmICh0ZW1wQmxvYlVybCkge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBVUkwucmV2b2tlT2JqZWN0VVJMKHRlbXBCbG9iVXJsKTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIElnbm9yZSByZXZva2UgZmFpbHVyZXNcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0sIDEwMDAwKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHRyaWdnZXJlZERvd25sb2FkID0gZmFsc2U7XG4gICAgICBpZiAodGVtcEJsb2JVcmwpIHtcbiAgICAgICAgY29uc3QgdG9SZXZva2UgPSB0ZW1wQmxvYlVybDtcbiAgICAgICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICBVUkwucmV2b2tlT2JqZWN0VVJMKHRvUmV2b2tlKTtcbiAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8vIElnbm9yZSByZXZva2UgZmFpbHVyZXNcbiAgICAgICAgICB9XG4gICAgICAgIH0sIDEwMDAwKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoIXRyaWdnZXJlZERvd25sb2FkKSB7XG4gICAgICB0cnkge1xuICAgICAgICB3aW5kb3cub3Blbih0aGlzLmJ1aWxkUGcydkRhdGFVcmwoanNvbiksICdfYmxhbmsnLCAnbm9vcGVuZXInKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBGYWxsYmFjayBsaW5rcyBpbiB0aGUgZmVlZGJhY2sgY2FyZCByZW1haW4gY2xpY2thYmxlXG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5pc0VkaXRpbmdUZXh0ID0gZmFsc2U7XG4gICAgdGhpcy5zY2VuZS5hdWRpby5wbGF5U2Z4KCdwbGFjZScpO1xuICAgIHRoaXMucGcydkZlZWRiYWNrID0ge1xuICAgICAgdHlwZTogJ3N1Y2Nlc3MnLFxuICAgICAgbWVzc2FnZTogYFx1MzAwQyR7ZmlsZW5hbWV9XHUzMDBEXHUzMDkyXHU2NkY4XHUzMDREXHU1MUZBXHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGXHVGRjAxXHVGRjA4XHUzMEMwXHUzMEE2XHUzMEYzXHUzMEVEXHUzMEZDXHUzMEM5XHUzMDRDXHU1OUNCXHUzMDdFXHUzMDg5XHUzMDZBXHUzMDQ0XHU1ODM0XHU1NDA4XHUzMDZGXHU0RTBCXHUzMDZFXHUzMERDXHUzMEJGXHUzMEYzXHUzMDRCXHUzMDg5XHU0RkREXHU1QjU4XHUzMDY3XHUzMDREXHUzMDdFXHUzMDU5XHVGRjA5YCxcbiAgICB9O1xuICAgIHRoaXMuc2hvd1RvYXN0KGBcdTMwMEMke2ZpbGVuYW1lfVx1MzAwRFx1MzA5Mlx1NjZGOFx1MzA0RFx1NTFGQVx1MzA1N1x1MzA3RVx1MzA1N1x1MzA1Rlx1RkYwMWApO1xuICAgIHRoaXMucmVuZGVyKCk7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJy5wZzJ2LWZlZWRiYWNrJyk/LnNjcm9sbEludG9WaWV3KHsgYmxvY2s6ICduZWFyZXN0JyB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgb3BlblBob3RvU25hcHNob3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgY29uc3QgZGF0YVVybCA9IGF3YWl0IHRoaXMuc2NlbmUuY2FwdHVyZVNuYXBzaG90KCk7XG4gICAgaWYgKCFkYXRhVXJsKSB7XG4gICAgICB0aGlzLnNob3dUb2FzdCgnXHU1MTk5XHU3NzFGXHUzMDZFXHU2NEFFXHU1RjcxXHUzMDZCXHU1OTMxXHU2NTU3XHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5waG90b01vZGFsLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJwaG90by1tb2RhbC1jYXJkXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLXRpdGxlXCIgc3R5bGU9XCJ3aWR0aDoxMDAlO2ZvbnQtc2l6ZToxNXB4O1wiPlxuICAgICAgICAgIDxzcGFuPlx1RDgzRFx1RENGNyBcdTMwNjhcdTMwOENcdTMwNUZcdTMwNjZcdTMwNkVcdTRFMDBcdTY3OUFcdUZGMDE8L3NwYW4+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImNsb3NlLXBob3RvLW1vZGFsXCIgY2xhc3M9XCJhY3Rpb24tYnRuXCIgc3R5bGU9XCJmbGV4OjAgMCBhdXRvO21pbi13aWR0aDphdXRvO3BhZGRpbmc6NHB4IDEwcHg7XCIgdHlwZT1cImJ1dHRvblwiPlx1MzA2OFx1MzA1OFx1MzA4QjwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGltZyBzcmM9XCIke2RhdGFVcmx9XCIgYWx0PVwiXHU2NEFFXHU1RjcxXHUzMDU3XHUzMDVGXHU1MTk5XHU3NzFGXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJidG4tcm93XCIgc3R5bGU9XCJ3aWR0aDoxMDAlO1wiPlxuICAgICAgICAgIDxhIGlkPVwiZG93bmxvYWQtcGhvdG8tbGlua1wiIGNsYXNzPVwiYWN0aW9uLWJ0biBwcmltYXJ5XCIgaHJlZj1cIiR7ZGF0YVVybH1cIiBkb3dubG9hZD1cImhha29uaXdhX3Bob3RvLnBuZ1wiIHN0eWxlPVwidGV4dC1kZWNvcmF0aW9uOm5vbmU7XCI+XHUyQjA3IFBOR1x1MzA2N1x1NEZERFx1NUI1OFx1MzA1OVx1MzA4QjwvYT5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwicmV0YWtlLXBob3RvLWJ0blwiIGNsYXNzPVwiYWN0aW9uLWJ0blwiIHR5cGU9XCJidXR0b25cIj5cdTMwNjhcdTMwOEFcdTMwNkFcdTMwNEFcdTMwNTk8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICAgIHRoaXMucGhvdG9Nb2RhbC5jbGFzc0xpc3QuYWRkKCdvcGVuJyk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2xvc2UtcGhvdG8tbW9kYWwnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnBob3RvTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnb3BlbicpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXRha2UtcGhvdG8tYnRuJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5waG90b01vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoKTogdm9pZCB7XG4gICAgY29uc3QgbW9kZSA9IHRoaXMuc2NlbmUuZ2V0TW9kZSgpO1xuICAgIGNvbnN0IHNldHRpbmdzID0gdGhpcy5zY2VuZS5nZXRTZXR0aW5ncygpO1xuICAgIGNvbnN0IHNlbGVjdGVkID0gdGhpcy5zY2VuZS5nZXRTZWxlY3RlZEl0ZW0oKTtcbiAgICBjb25zdCBpc1Bob3RvID0gbW9kZSA9PT0gJ3Bob3RvJztcblxuICAgIC8vIFByZXNlcnZlIHNjcm9sbCBwb3NpdGlvbiBvZiBkcmF3ZXIgYm9keSBpZiByZS1yZW5kZXJpbmdcbiAgICBjb25zdCBwcmV2U2Nyb2xsID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJy5kcmF3ZXItYm9keScpPy5zY3JvbGxUb3AgPz8gMDtcblxuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwidG9wLWJhclwiPlxuICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6OHB4O2ZsZXgtd3JhcDp3cmFwO1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJicmFuZC1waWxsIHVpLWludGVyYWN0aXZlXCI+XHVEODNDXHVERkUxIFx1N0JCMVx1NUVBRFx1MzBENVx1MzBFQ1x1MzBGM1x1MzBCQTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RlLWdyb3VwIHVpLWludGVyYWN0aXZlXCI+XG4gICAgICAgICAgICA8YnV0dG9uIGRhdGEtbW9kZT1cIm1vdmVcIiBjbGFzcz1cInBpbGwtYnRuICR7bW9kZSA9PT0gJ21vdmUnID8gJ2FjdGl2ZScgOiAnJ31cIiB0eXBlPVwiYnV0dG9uXCI+XHUyNzBCIFx1NEUyNlx1MzA3OVx1MzA4QjwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLW1vZGU9XCJwZXRcIiBjbGFzcz1cInBpbGwtYnRuIG1pbnQgJHttb2RlID09PSAncGV0JyA/ICdhY3RpdmUnIDogJyd9XCIgdHlwZT1cImJ1dHRvblwiPlx1RDgzRFx1REM5NSBcdTMwNkFcdTMwNjdcdTMwOEI8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gZGF0YS1tb2RlPVwiZmVlZFwiIGNsYXNzPVwicGlsbC1idG4gcGVhY2ggJHttb2RlID09PSAnZmVlZCcgPyAnYWN0aXZlJyA6ICcnfVwiIHR5cGU9XCJidXR0b25cIj5cdUQ4M0NcdURGNzAgXHUzMDU0XHUzMDZGXHUzMDkzPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ1dGlsaXR5LWdyb3VwIHVpLWludGVyYWN0aXZlXCI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1ncm91cC1tb3ZlXCIgY2xhc3M9XCJpY29uLXBpbGxcIiB0eXBlPVwiYnV0dG9uXCIgdGl0bGU9XCJcdTMwQURcdTMwRTNcdTMwRTlcdTUxNjhcdTRGNTNcdTMwOTJcdTMwN0VcdTMwNjhcdTMwODFcdTMwNjZcdTUyRDVcdTMwNEJcdTMwNTlcdTMwNEJcdTUyMDdcdTMwOEFcdTY2RkZcdTMwNDhcdTMwN0VcdTMwNTlcIj5cbiAgICAgICAgICAgICR7c2V0dGluZ3MuZ3JvdXBNb3ZlQ2hhcmFjdGVyID8gJ1x1RDgzRVx1RERGOCBcdTMwQURcdTMwRTNcdTMwRTlcdTMwN0VcdTMwNjhcdTMwODFcdTMwNjYnIDogJ1x1RDgzRVx1RERFOSBcdTMwRDFcdTMwRkNcdTMwQzRcdTUwMEJcdTUyMjUnfVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tcGhvdG8tbW9kZVwiIGNsYXNzPVwiaWNvbi1waWxsIHBob3RvLWJ0blwiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgICR7aXNQaG90byA/ICdcdTIxQTkgXHUzMDRBXHU5MEU4XHU1QzRCXHUzMDZCXHU2MjNCXHUzMDhCJyA6ICdcdUQ4M0RcdURDRjcgXHU1MTk5XHU3NzFGXHUzMEUyXHUzMEZDXHUzMEM5J31cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLW11dGVcIiBjbGFzcz1cImljb24tcGlsbCAke3NldHRpbmdzLm11dGVkID8gJ211dGVkJyA6ICcnfVwiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgICR7c2V0dGluZ3MubXV0ZWQgPyAnXHVEODNEXHVERDA3IFx1NkQ4OFx1OTdGMycgOiAnXHVEODNEXHVERDBBIFx1OTdGM1x1MzA0Mlx1MzA4QSd9XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgJHtcbiAgICAgICAgICAgICFpc1Bob3RvXG4gICAgICAgICAgICAgID8gYDxidXR0b24gaWQ9XCJidG4tdG9nZ2xlLWRyYXdlclwiIGNsYXNzPVwiaWNvbi1waWxsXCIgdHlwZT1cImJ1dHRvblwiPiR7dGhpcy5kcmF3ZXJDb2xsYXBzZWQgPyAnXHVEODNEXHVERUUwIFx1MzBFMVx1MzBDQlx1MzBFNVx1MzBGQ1x1OTU4Qlx1MzA0RicgOiAnXHUyNzE1IFx1MzA1N1x1MzA3RVx1MzA0Nid9PC9idXR0b24+YFxuICAgICAgICAgICAgICA6ICcnXG4gICAgICAgICAgfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICAke1xuICAgICAgICBpc1Bob3RvXG4gICAgICAgICAgPyB0aGlzLnJlbmRlclBob3RvQmFyKClcbiAgICAgICAgICA6IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ3b3Jrc3BhY2UtYXJlYVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibGVmdC1zdGF0dXMtY29sXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXR1cy1iYWRnZSB1aS1pbnRlcmFjdGl2ZVwiPlxuICAgICAgICAgICAgPGRpdj5cdUQ4M0RcdURDOTYgXHUzMDZBXHUzMDRCXHUzMDg4XHUzMDU3XHU1RUE2OiA8c3Ryb25nPiR7c2V0dGluZ3MuYWZmZWN0aW9ufTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgICAgPGRpdiBzdHlsZT1cIm1hcmdpbi10b3A6M3B4O2NvbG9yOnZhcigtLXRleHQtbXV0ZWQpO1wiPlxuICAgICAgICAgICAgICAke1xuICAgICAgICAgICAgICAgIG1vZGUgPT09ICdtb3ZlJ1xuICAgICAgICAgICAgICAgICAgPyAnXHUzMEM5XHUzMEU5XHUzMEMzXHUzMEIwXHUzMDY3XHU3OUZCXHU1MkQ1IC8gXHUzMEJGXHUzMEMzXHUzMEQ3XHUzMEZCXHUzMDZBXHUzMDVFXHUzMDhBXHUzMDY3XHU1M0NEXHU1RkRDXHUyNjZBJ1xuICAgICAgICAgICAgICAgICAgOiBtb2RlID09PSAncGV0J1xuICAgICAgICAgICAgICAgICAgPyAnXHUzMEFEXHUzMEUzXHUzMEU5XHUzMDkyXHUzMDZBXHUzMDVFXHUzMDYzXHUzMDVGXHUzMDhBXHUzMEJGXHUzMEMzXHUzMEQ3XHUzMDU3XHUzMDY2XHU1M0VGXHU2MTFCXHUzMDRDXHUzMDhEXHUzMDQ2XHUyNjZBJ1xuICAgICAgICAgICAgICAgICAgOiAnXHUzMDRBXHUzMDg0XHUzMDY0XHUzMDkyXHUzMEJGXHUzMEMzXHUzMEQ3XHUzMDRCXHUzMEFEXHUzMEUzXHUzMEU5XHUzMDc4XHUzMEM5XHUzMEU5XHUzMEMzXHUzMEIwXHVGRjAxJ1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRyYXdlci1zaGVsbFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkcmF3ZXItcGFuZWwgdWktaW50ZXJhY3RpdmUgJHt0aGlzLmRyYXdlckNvbGxhcHNlZCA/ICdjb2xsYXBzZWQnIDogJyd9XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZHJhd2VyLXRhYnNcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLXRhYj1cImNoYXJhXCIgY2xhc3M9XCJ0YWItYnRuICR7dGhpcy5hY3RpdmVUYWIgPT09ICdjaGFyYScgPyAnYWN0aXZlJyA6ICcnfVwiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgICAgICA8c3Bhbj5cdUQ4M0RcdURDNjc8L3NwYW4+PHNwYW4+XHUzMEFEXHUzMEUzXHUzMEU5PC9zcGFuPlxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLXRhYj1cImRlY29yXCIgY2xhc3M9XCJ0YWItYnRuICR7dGhpcy5hY3RpdmVUYWIgPT09ICdkZWNvcicgPyAnYWN0aXZlJyA6ICcnfVwiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgICAgICA8c3Bhbj5cdUQ4M0RcdURFQ0JcdUZFMEY8L3NwYW4+PHNwYW4+XHU5MEU4XHU1QzRCXHUzMEZCXHU1QkI2XHU1MTc3PC9zcGFuPlxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLXRhYj1cIm1vdGlvblwiIGNsYXNzPVwidGFiLWJ0biAke3RoaXMuYWN0aXZlVGFiID09PSAnbW90aW9uJyA/ICdhY3RpdmUnIDogJyd9XCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgICAgIDxzcGFuPlx1MjcyODwvc3Bhbj48c3Bhbj5cdTUyRDVcdTMwNERcdTMwRkJcdTVDNjQ8L3NwYW4+XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICA8YnV0dG9uIGRhdGEtdGFiPVwiY2FyZVwiIGNsYXNzPVwidGFiLWJ0biAke3RoaXMuYWN0aXZlVGFiID09PSAnY2FyZScgPyAnYWN0aXZlJyA6ICcnfVwiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgICAgICA8c3Bhbj5cdUQ4M0RcdURDQkU8L3NwYW4+PHNwYW4+XHUzMDRBXHU0RTE2XHU4QTcxXHUzMEZCXHU0RkREXHU1QjU4PC9zcGFuPlxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRyYXdlci1ib2R5XCI+XG4gICAgICAgICAgICAgICR7dGhpcy5yZW5kZXJUYWJDb250ZW50KHNlbGVjdGVkLCBzZXR0aW5ncyl9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIGBcbiAgICAgIH1cbiAgICBgO1xuXG4gICAgY29uc3QgZHJhd2VyQm9keSA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcuZHJhd2VyLWJvZHknKTtcbiAgICBpZiAoZHJhd2VyQm9keSkge1xuICAgICAgZHJhd2VyQm9keS5zY3JvbGxUb3AgPSBwcmV2U2Nyb2xsO1xuICAgIH1cblxuICAgIHRoaXMuYmluZFVJRXZlbnRzKHNlbGVjdGVkLCBzZXR0aW5ncyk7XG4gIH1cblxuICBwcml2YXRlIGdldExheWVyUHJldmlld1VybChpdGVtOiBSb29tSXRlbURhdGEpOiBzdHJpbmcgfCBudWxsIHtcbiAgICBpZiAoaXRlbS5jdXN0b21EYXRhVXJsKSByZXR1cm4gaXRlbS5jdXN0b21EYXRhVXJsO1xuICAgIGlmIChpdGVtLmV4cHJlc3Npb25zKSB7XG4gICAgICBjb25zdCBleHByID0gaXRlbS5leHByZXNzaW9ucy5ub3JtYWwgPz8gT2JqZWN0LnZhbHVlcyhpdGVtLmV4cHJlc3Npb25zKS5maW5kKEJvb2xlYW4pO1xuICAgICAgaWYgKGV4cHI/LmN1c3RvbURhdGFVcmwpIHJldHVybiBleHByLmN1c3RvbURhdGFVcmw7XG4gICAgfVxuICAgIGNvbnN0IHByZXNldCA9IEFMTF9TUFJJVEVfUFJFU0VUUy5maW5kKChwKSA9PiBwLmtleSA9PT0gaXRlbS50ZXh0dXJlS2V5KTtcbiAgICByZXR1cm4gcHJlc2V0Py5wYXRoID8/IG51bGw7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclRhYkNvbnRlbnQoc2VsZWN0ZWQ6IFJldHVyblR5cGU8Um9vbVNjZW5lWydnZXRTZWxlY3RlZEl0ZW0nXT4sIHNldHRpbmdzOiBSZXR1cm5UeXBlPFJvb21TY2VuZVsnZ2V0U2V0dGluZ3MnXT4pOiBzdHJpbmcge1xuICAgIGlmICh0aGlzLmFjdGl2ZVRhYiA9PT0gJ2NoYXJhJykge1xuICAgICAgY29uc3QgaXRlbXMgPSB0aGlzLnNjZW5lLmdldEl0ZW1zKCk7XG4gICAgICBjb25zdCBjdXJFeWVzID0gaXRlbXMuZmluZCgoaSkgPT4gaS5ncm91cFRhZyA9PT0gJ2NoYXJhY3RlcicgJiYgaS5zbG90ID09PSAnZXllcycpPy50ZXh0dXJlS2V5O1xuICAgICAgY29uc3QgY3VySGFpciA9IGl0ZW1zLmZpbmQoKGkpID0+IGkuZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInICYmIGkuc2xvdCA9PT0gJ2hhaXInKT8udGV4dHVyZUtleTtcbiAgICAgIGNvbnN0IGN1ckJvZHkgPSBpdGVtcy5maW5kKChpKSA9PiBpLmdyb3VwVGFnID09PSAnY2hhcmFjdGVyJyAmJiBpLnNsb3QgPT09ICdib2R5Jyk/LnRleHR1cmVLZXk7XG4gICAgICBjb25zdCBmYWNlSXRlbSA9IHRoaXMuc2NlbmUuZ2V0RmFjZUxheWVySXRlbSgpO1xuICAgICAgY29uc3QgYW5jaG9ySXRlbSA9IHRoaXMuc2NlbmUuZ2V0Q2hhcmFjdGVyQW5jaG9ySXRlbSgpO1xuICAgICAgY29uc3QgaXNXYW5kZXJpbmcgPSAoYW5jaG9ySXRlbSA/PyBmYWNlSXRlbSk/Lm1vdGlvbi50eXBlID09PSAnd2FuZGVyJztcbiAgICAgIGNvbnN0IGN1ckV4cHIgPSB0aGlzLnNjZW5lLmdldEN1cnJlbnRFeHByZXNzaW9uKCk7XG4gICAgICBjb25zdCBsYXllcnMgPSB0aGlzLnNjZW5lLmdldENoYXJhY3RlckxheWVycygpO1xuXG4gICAgICByZXR1cm4gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tdGl0bGVcIj5cbiAgICAgICAgICAgIDxzcGFuPlx1RDgzRVx1RERFOSBcdTMwRDFcdTMwRkNcdTMwQzRcdTMwRUNcdTMwQTRcdTMwRTRcdTMwRkNcdUZGMDhcdTkxQ0RcdTMwNkRcdTU0MDhcdTMwOEZcdTMwNUJcdUZGMDk8L3NwYW4+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXRvZ2dsZS13YWxrXCIgZGF0YS10b2dnbGUtd2Fsaz1cIjFcIiBjbGFzcz1cImFjdGlvbi1idG4gJHtpc1dhbmRlcmluZyA/ICdtaW50JyA6ICcnfVwiIHN0eWxlPVwiZmxleDowIDAgYXV0bzttaW4td2lkdGg6YXV0bztwYWRkaW5nOjNweCA5cHg7Zm9udC1zaXplOjExcHg7XCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgICAke2lzV2FuZGVyaW5nID8gJ1x1RDgzRFx1REVCNiBcdTMwNEFcdTMwNTVcdTMwOTNcdTMwN0RcdTRFMkQnIDogJ1x1RDgzRFx1REVCNiBcdTZCNjlcdTMwNEJcdTMwNUJcdTMwOEInfVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMXB4O2NvbG9yOnZhcigtLXRleHQtbXV0ZWQpO2xpbmUtaGVpZ2h0OjEuNDU7XCI+XG4gICAgICAgICAgICBcdTVERTZcdThEQjNcdTMwRkJcdTUzRjNcdTgxNTVcdTMwRkJcdTk4NTRcdTMwRkJcdTlBRUFcdTMwNkVcdTZCREIoMSlcdTMwNkFcdTMwNjlcdTMwRDFcdTMwRkNcdTMwQzRcdTMwNTRcdTMwNjhcdTMwNkJcdTkwMEZcdTkwNEVQTkdcdTMwOTJcdThGRkRcdTUyQTBcdTMwNjdcdTMwNERcdTMwN0VcdTMwNTlcdTMwMDJcdTU0MENcdTMwQjVcdTMwQTRcdTMwQkFQTkdcdTMwNkFcdTMwODlcdTgxRUFcdTUyRDVcdTMwNjdcdTMwNzRcdTMwNjNcdTMwNUZcdTMwOEFcdTkxQ0RcdTMwNkFcdTMwOEFcdTMwN0VcdTMwNTlcdUZGMDFcbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYXJ0LWNoaXAtcm93XCI+XG4gICAgICAgICAgICAke1BBUlRfTEFZRVJfTkFNRV9QUkVTRVRTLm1hcChcbiAgICAgICAgICAgICAgKG5hbWUpID0+IGA8YnV0dG9uIGRhdGEtcXVpY2stbGF5ZXItbmFtZT1cIiR7ZXNjYXBlSHRtbChuYW1lKX1cIiBjbGFzcz1cInBhcnQtY2hpcFwiIHR5cGU9XCJidXR0b25cIj5cdUZGMEIke2VzY2FwZUh0bWwobmFtZSl9PC9idXR0b24+YFxuICAgICAgICAgICAgKS5qb2luKCcnKX1cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxpbnB1dCBpZD1cIm5ldy1sYXllci1uYW1lXCIgY2xhc3M9XCJjb3p5LWlucHV0XCIgdHlwZT1cInRleHRcIiBtYXhsZW5ndGg9XCIyNFwiIHBsYWNlaG9sZGVyPVwiXHUzMEVDXHUzMEE0XHUzMEU0XHUzMEZDXHU1NDBEXHVGRjA4XHU0RjhCOiBcdTVERTZcdThEQjNcdTMwRkJcdTUzRjNcdTgxNTVcdTMwRkJcdTlBRUFcdTMwNkVcdTZCREIoMSlcdUZGMDlcIiB2YWx1ZT1cIiR7ZXNjYXBlSHRtbCh0aGlzLnBlbmRpbmdOZXdMYXllck5hbWUpfVwiPlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImJ0bi1yb3dcIj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tYWRkLXBhcnQtcG5nXCIgY2xhc3M9XCJhY3Rpb24tYnRuIHByaW1hcnlcIiBzdHlsZT1cInBhZGRpbmc6NnB4IDhweDtmb250LXNpemU6MTFweDtcIiB0eXBlPVwiYnV0dG9uXCI+XHVGRjBCIFBOR1x1MzA2N1x1OEZGRFx1NTJBMDwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1hZGQtcGFydC1iYXRjaFwiIGNsYXNzPVwiYWN0aW9uLWJ0blwiIHN0eWxlPVwicGFkZGluZzo2cHggOHB4O2ZvbnQtc2l6ZToxMXB4O1wiIHR5cGU9XCJidXR0b25cIj5cdUQ4M0RcdURDQzEgXHU4OTA3XHU2NTcwUE5HPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWFkZC1wYXJ0LWVtcHR5XCIgY2xhc3M9XCJhY3Rpb24tYnRuXCIgc3R5bGU9XCJmbGV4OjAgMCBhdXRvO21pbi13aWR0aDphdXRvO3BhZGRpbmc6NnB4IDhweDtmb250LXNpemU6MTFweDtcIiB0eXBlPVwiYnV0dG9uXCI+XHVGRjBCIFx1N0E3QVx1NjdBMDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImxheWVyLWxpc3RcIj5cbiAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgIGxheWVycy5sZW5ndGggPT09IDBcbiAgICAgICAgICAgICAgICA/IGA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjExcHg7Y29sb3I6dmFyKC0tdGV4dC1tdXRlZCk7dGV4dC1hbGlnbjpjZW50ZXI7cGFkZGluZzo4cHggMDtcIj5cdTMwN0VcdTMwNjBcdTMwRDFcdTMwRkNcdTMwQzRcdTMwRUNcdTMwQTRcdTMwRTRcdTMwRkNcdTMwNENcdTMwNDJcdTMwOEFcdTMwN0VcdTMwNUJcdTMwOTM8L2Rpdj5gXG4gICAgICAgICAgICAgICAgOiBsYXllcnNcbiAgICAgICAgICAgICAgICAgICAgLm1hcCgobGF5ZXIsIGlkeCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHRodW1iVXJsID0gdGhpcy5nZXRMYXllclByZXZpZXdVcmwobGF5ZXIpO1xuICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBzZWxlY3RlZD8uaWQgPT09IGxheWVyLmlkO1xuICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGlzSGlkZGVuID0gbGF5ZXIudmlzaWJsZSA9PT0gZmFsc2U7XG4gICAgICAgICAgICAgICAgICAgICAgY29uc3QgaXNFbXB0eVBhcnQgPSBsYXllci5zbG90ID09PSAncGFydCcgJiYgIWxheWVyLmN1c3RvbURhdGFVcmw7XG4gICAgICAgICAgICAgICAgICAgICAgY29uc3QgaXNBbmNob3IgPSBhbmNob3JJdGVtPy5pZCA9PT0gbGF5ZXIuaWQ7XG4gICAgICAgICAgICAgICAgICAgICAgY29uc3QgaXNFZGl0aW5nID0gdGhpcy5lZGl0aW5nTGF5ZXJJZCA9PT0gbGF5ZXIuaWQ7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJsYXllci1yb3cgJHtpc1NlbGVjdGVkID8gJ3NlbGVjdGVkJyA6ICcnfSAke2lzSGlkZGVuID8gJ2lzLWhpZGRlbicgOiAnJ31cIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImxheWVyLXJvdy10b3BcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAke1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGh1bWJVcmxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBgPGltZyBjbGFzcz1cImxheWVyLXRodW1iXCIgc3JjPVwiJHt0aHVtYlVybH1cIiBhbHQ9XCIke2VzY2FwZUh0bWwobGF5ZXIubGFiZWwpfVwiPmBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBgPGRpdiBjbGFzcz1cImxheWVyLXRodW1iLWVtcHR5XCI+XHVEODNEXHVEREJDPC9kaXY+YFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibGF5ZXItaW5mb1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNFZGl0aW5nXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBgPGlucHV0IGRhdGEtcmVuYW1lLWlucHV0PVwiJHtsYXllci5pZH1cIiBjbGFzcz1cImNvenktaW5wdXRcIiBzdHlsZT1cInBhZGRpbmc6M3B4IDZweDtmb250LXNpemU6MTFweDtcIiB0eXBlPVwidGV4dFwiIG1heGxlbmd0aD1cIjI0XCIgdmFsdWU9XCIke2VzY2FwZUh0bWwobGF5ZXIubGFiZWwpfVwiPmBcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IGA8YnV0dG9uIGRhdGEtc2VsZWN0LWxheWVyPVwiJHtsYXllci5pZH1cIiBjbGFzcz1cImxheWVyLW5hbWUtYnRuXCIgdHlwZT1cImJ1dHRvblwiIHRpdGxlPVwiXHUzMEFGXHUzMEVBXHUzMEMzXHUzMEFGXHUzMDY3XHU5MDc4XHU2MjlFXCI+JHtlc2NhcGVIdG1sKGxheWVyLmxhYmVsKX08L2J1dHRvbj5gXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwibGF5ZXItbWV0YVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAke2lzQW5jaG9yID8gJzxzcGFuIGNsYXNzPVwibGF5ZXItYmFkZ2UgYW5jaG9yXCI+XHU1N0ZBXHU2RTk2PC9zcGFuPicgOiAnJ31cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJHtsYXllci5zbG90ID09PSAnZmFjZScgPyAnPHNwYW4gY2xhc3M9XCJsYXllci1iYWRnZSBmYWNlXCI+XHU2MTFGXHU2MEM1XHU1REVFXHU1MjA2PC9zcGFuPicgOiAnJ31cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJHtpc0hpZGRlbiA/ICc8c3BhbiBjbGFzcz1cImxheWVyLWJhZGdlXCI+XHU5NzVFXHU4ODY4XHU3OTNBPC9zcGFuPicgOiAnJ31cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJHtpc0VtcHR5UGFydCA/ICc8c3BhbiBjbGFzcz1cImxheWVyLWJhZGdlXCI+UE5HXHU2NzJBXHU4QTJEXHU1QjlBPC9zcGFuPicgOiAnJ31cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImxheWVyLWFjdGlvbnNcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIGRhdGEtbGF5ZXItdmlzPVwiJHtsYXllci5pZH1cIiBjbGFzcz1cIm1pbmktaWNvbi1idG4gJHtpc0hpZGRlbiA/ICdvZmYnIDogJyd9XCIgdHlwZT1cImJ1dHRvblwiIHRpdGxlPVwiJHtpc0hpZGRlbiA/ICdcdTg4NjhcdTc5M0FcdTMwNTlcdTMwOEInIDogJ1x1OTZBMFx1MzA1OSd9XCI+JHtpc0hpZGRlbiA/ICdcdUQ4M0RcdURFNDgnIDogJ1x1RDgzRFx1REM0MSd9PC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLWxheWVyLXVwPVwiJHtsYXllci5pZH1cIiBjbGFzcz1cIm1pbmktaWNvbi1idG5cIiB0eXBlPVwiYnV0dG9uXCIgdGl0bGU9XCJcdTUyNERcdTk3NjJcdTMwNzhcIiAke2lkeCA9PT0gMCA/ICdkaXNhYmxlZCcgOiAnJ30+XHUyNUIyPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLWxheWVyLWRvd249XCIke2xheWVyLmlkfVwiIGNsYXNzPVwibWluaS1pY29uLWJ0blwiIHR5cGU9XCJidXR0b25cIiB0aXRsZT1cIlx1ODBDQ1x1OTc2Mlx1MzA3OFwiICR7aWR4ID09PSBsYXllcnMubGVuZ3RoIC0gMSA/ICdkaXNhYmxlZCcgOiAnJ30+XHUyNUJDPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLWxheWVyLXBuZz1cIiR7bGF5ZXIuaWR9XCIgY2xhc3M9XCJtaW5pLWljb24tYnRuICR7aXNFbXB0eVBhcnQgPyAncHJpbWFyeScgOiAnJ31cIiB0eXBlPVwiYnV0dG9uXCIgdGl0bGU9XCJQTkdcdTMwOTJcdThBMkRcdTVCOUFcdTMwRkJcdTVERUVcdTMwNTdcdTY2RkZcdTMwNDhcIj4ke2lzRW1wdHlQYXJ0ID8gJ1x1RkYwQlBORycgOiAnXHVEODNEXHVEREJDIFx1NTkwOVx1NjZGNCd9PC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLWxheWVyLXJlbmFtZT1cIiR7bGF5ZXIuaWR9XCIgY2xhc3M9XCJtaW5pLWljb24tYnRuXCIgdHlwZT1cImJ1dHRvblwiIHRpdGxlPVwiXHU1NDBEXHU1MjREXHUzMDkyXHU1OTA5XHU2NkY0XCI+XHUyNzBFPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLWxheWVyLWFkanVzdD1cIiR7bGF5ZXIuaWR9XCIgY2xhc3M9XCJtaW5pLWljb24tYnRuXCIgdHlwZT1cImJ1dHRvblwiIHRpdGxlPVwiXHU0RjREXHU3RjZFXHUzMEZCXHU1MkQ1XHUzMDREXHUzMEZCXHU4QTczXHU3RDMwXHUzMDkyXHU4QUJGXHU2NTc0XCI+XHUyNjk5PC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLWxheWVyLWRlbD1cIiR7bGF5ZXIuaWR9XCIgY2xhc3M9XCJtaW5pLWljb24tYnRuIGRhbmdlclwiIHR5cGU9XCJidXR0b25cIiB0aXRsZT1cIlx1MzA1M1x1MzA2RVx1MzBFQ1x1MzBBNFx1MzBFNFx1MzBGQ1x1MzA5Mlx1NTI0QVx1OTY2NFwiPlx1RDgzRFx1REREMTwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgIGA7XG4gICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICAgIC5qb2luKCcnKVxuICAgICAgICAgICAgfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tdGl0bGVcIj5cbiAgICAgICAgICAgIDxzcGFuPlx1RDgzRFx1REUwQSBcdTYxMUZcdTYwQzVcdTVERUVcdTUyMDZcdUZGMDhcdTk4NTRcdTUxNjhcdTRGNTNQTkdcdUZGMDk8L3NwYW4+XG4gICAgICAgICAgICA8YnV0dG9uIGRhdGEtdG9nZ2xlLXdhbGs9XCIxXCIgY2xhc3M9XCJhY3Rpb24tYnRuICR7aXNXYW5kZXJpbmcgPyAnbWludCcgOiAnJ31cIiBzdHlsZT1cImZsZXg6MCAwIGF1dG87bWluLXdpZHRoOmF1dG87cGFkZGluZzozcHggOXB4O2ZvbnQtc2l6ZToxMXB4O1wiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgICAgJHtpc1dhbmRlcmluZyA/ICdcdUQ4M0RcdURFQjYgXHUzMDRBXHUzMDU1XHUzMDkzXHUzMDdEXHU0RTJEJyA6ICdcdUQ4M0RcdURFQjYgXHU2QjY5XHUzMDRCXHUzMDVCXHUzMDhCJ31cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTFweDtjb2xvcjp2YXIoLS10ZXh0LW11dGVkKTtsaW5lLWhlaWdodDoxLjQ1O1wiPlxuICAgICAgICAgICAgXHU5ODU0XHU1MTY4XHU0RjUzXHUzMDZFXHU5MDBGXHU5MDRFUE5HXHUzMDkyXHU4QTJEXHU1QjlBXHUzMDU5XHUzMDhCXHUzMDY4XHUzMDAxXHUzMEJGXHUzMEMzXHUzMEQ3XHUzMEZCXHUzMDZBXHUzMDVFXHUzMDhCXHVGRjA4XHUzMDZBXHUzMDY3XHUzMDhCXHVGRjA5XHUzMEZCXHU2QjY5XHUzMDREXHUzMEZCXHUzMDU0XHUzMDZGXHUzMDkzXHUzMDZCXHU1NDA4XHUzMDhGXHUzMDVCXHUzMDY2XHU4MUVBXHU1MkQ1XHUzMDY3XHU1MjA3XHUzMDhBXHU2NkZGXHUzMDhGXHUzMDhBXHUzMDdFXHUzMDU5XHUzMDAyXG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImV4cHItZ3JpZFwiPlxuICAgICAgICAgICAgJHtFWFBSRVNTSU9OX1NMT1RTLm1hcCgoc2xvdCkgPT4ge1xuICAgICAgICAgICAgICBjb25zdCBleHByRGF0YSA9IGZhY2VJdGVtPy5leHByZXNzaW9ucz8uW3Nsb3QudHlwZV07XG4gICAgICAgICAgICAgIGNvbnN0IGlzTGl2ZSA9IGN1ckV4cHIgPT09IHNsb3QudHlwZTtcbiAgICAgICAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICAgICAgICA8ZGl2IGRhdGEtZXhwci1jYXJkPVwiJHtzbG90LnR5cGV9XCIgY2xhc3M9XCJleHByLWNhcmQgJHtleHByRGF0YSA/ICdoYXMtaW1nJyA6ICcnfSAke2lzTGl2ZSA/ICdpcy1saXZlJyA6ICcnfVwiPlxuICAgICAgICAgICAgICAgICAgJHtpc0xpdmUgPyAnPHNwYW4gY2xhc3M9XCJleHByLWxpdmUtdGFnXCI+XHU4ODY4XHU3OTNBXHU0RTJEPC9zcGFuPicgOiAnJ31cbiAgICAgICAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgICAgICAgIGV4cHJEYXRhPy5jdXN0b21EYXRhVXJsXG4gICAgICAgICAgICAgICAgICAgICAgPyBgPGltZyBzcmM9XCIke2V4cHJEYXRhLmN1c3RvbURhdGFVcmx9XCIgYWx0PVwiJHtzbG90LmxhYmVsfVwiPmBcbiAgICAgICAgICAgICAgICAgICAgICA6IGA8ZGl2IGNsYXNzPVwiZXhwci1wbGFjZWhvbGRlclwiPiR7c2xvdC5lbW9qaX08L2Rpdj5gXG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICA8ZGl2IHN0eWxlPVwidGV4dC1hbGlnbjpjZW50ZXI7bGluZS1oZWlnaHQ6MS4yNTtcIj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdj4ke3Nsb3QubGFiZWx9PC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTBweDtjb2xvcjp2YXIoLS10ZXh0LW11dGVkKTtmb250LXdlaWdodDo0MDA7XCI+JHtzbG90LmhpbnR9PC9kaXY+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJidG4tcm93XCIgc3R5bGU9XCJ3aWR0aDoxMDAlO2dhcDozcHg7XCI+XG4gICAgICAgICAgICAgICAgICAgIDxidXR0b24gZGF0YS11cGxvYWQtZXhwcj1cIiR7c2xvdC50eXBlfVwiIGNsYXNzPVwiYWN0aW9uLWJ0biAke2V4cHJEYXRhID8gJycgOiAncHJpbWFyeSd9XCIgc3R5bGU9XCJwYWRkaW5nOjNweCA1cHg7Zm9udC1zaXplOjEwcHg7bWluLXdpZHRoOmF1dG87XCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgICAgICAgICAgICR7ZXhwckRhdGEgPyAnXHU1OTA5XHU2NkY0JyA6ICdcdUZGMEJQTkcnfVxuICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgICAgICAgICBleHByRGF0YVxuICAgICAgICAgICAgICAgICAgICAgICAgPyBgXG4gICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLXByZXZpZXctZXhwcj1cIiR7c2xvdC50eXBlfVwiIGNsYXNzPVwiYWN0aW9uLWJ0blwiIHN0eWxlPVwiZmxleDowIDAgYXV0bzttaW4td2lkdGg6YXV0bztwYWRkaW5nOjNweCA2cHg7Zm9udC1zaXplOjEwcHg7XCIgdHlwZT1cImJ1dHRvblwiIHRpdGxlPVwiXHU4ODY4XHU2MEM1XHUzMDkyXHUzMEM2XHUzMEI5XHUzMEM4XHU4ODY4XHU3OTNBXCI+XHUyNUI2PC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLWNsZWFyLWV4cHI9XCIke3Nsb3QudHlwZX1cIiBjbGFzcz1cImFjdGlvbi1idG4gZGFuZ2VyXCIgc3R5bGU9XCJmbGV4OjAgMCBhdXRvO21pbi13aWR0aDphdXRvO3BhZGRpbmc6M3B4IDZweDtmb250LXNpemU6MTBweDtcIiB0eXBlPVwiYnV0dG9uXCIgdGl0bGU9XCJcdTMwNTNcdTMwNkVcdTVERUVcdTUyMDZcdTMwOTJcdTUyNEFcdTk2NjRcIj5cdTAwRDc8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgYFxuICAgICAgICAgICAgICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgYDtcbiAgICAgICAgICAgIH0pLmpvaW4oJycpfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICR7XG4gICAgICAgICAgICBmYWNlSXRlbVxuICAgICAgICAgICAgICA/IGA8YnV0dG9uIGlkPVwiYnRuLWFkanVzdC1mYWNlXCIgY2xhc3M9XCJhY3Rpb24tYnRuXCIgc3R5bGU9XCJmb250LXNpemU6MTFweDtwYWRkaW5nOjVweCA4cHg7XCIgdHlwZT1cImJ1dHRvblwiPlx1RDgzQ1x1REZBRiBcdTk4NTRcdTMwRUNcdTMwQTRcdTMwRTRcdTMwRkNcdTMwNkVcdTRGNERcdTdGNkVcdTMwRkJcdTU5MjdcdTMwNERcdTMwNTVcdTMwRkJcdTVDNjRcdTMwOTJcdThBQkZcdTY1NzQ8L2J1dHRvbj5gXG4gICAgICAgICAgICAgIDogJydcbiAgICAgICAgICB9XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgICR7dGhpcy5yZW5kZXJQZzJ2U2VjdGlvbihmYWxzZSl9XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLXRpdGxlXCI+PHNwYW4+XHVEODNEXHVEQ0U0IFx1NTM1OFx1NEY1M1BOR1x1MzBGQlx1NUJCNlx1NTE3N1x1MzBGQlx1MzA1NFx1MzA2Rlx1MzA5M1x1OEFBRFx1OEZCQzwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8c2VsZWN0IGlkPVwidXBsb2FkLXNsb3Qtc2VsZWN0XCIgY2xhc3M9XCJjb3p5LXNlbGVjdFwiPlxuICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImJvZHlcIiAke3RoaXMuY3VzdG9tVXBsb2FkU2xvdCA9PT0gJ2JvZHknID8gJ3NlbGVjdGVkJyA6ICcnfT4xXHU2NzlBXHU3RDc1XHUzMEFEXHUzMEUzXHUzMEU5XHUzMDY4XHUzMDU3XHUzMDY2XHU5MTREXHU3RjZFXHVGRjA4XHU1MTQzXHUzMDZFXHU1QjUwXHUzMDY4XHU0RUE0XHU0RUUzXHVGRjA5PC9vcHRpb24+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwicGFydFwiICR7dGhpcy5jdXN0b21VcGxvYWRTbG90ID09PSAncGFydCcgPyAnc2VsZWN0ZWQnIDogJyd9Plx1MzBEMVx1MzBGQ1x1MzBDNFx1MzBFQ1x1MzBBNFx1MzBFNFx1MzBGQ1x1MzA2OFx1MzA1N1x1MzA2Nlx1OEZGRFx1NTJBMDwvb3B0aW9uPlxuICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImZhY2VcIiAke3RoaXMuY3VzdG9tVXBsb2FkU2xvdCA9PT0gJ2ZhY2UnID8gJ3NlbGVjdGVkJyA6ICcnfT5cdTk4NTRcdTUxNjhcdTRGNTNcdTMwRUNcdTMwQTRcdTMwRTRcdTMwRkNcdUZGMDhcdTkwMUFcdTVFMzhcdTVERUVcdTUyMDZcdUZGMDlcdTMwNjhcdTMwNTdcdTMwNjZcdTkxNERcdTdGNkU8L29wdGlvbj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJleWVzXCIgJHt0aGlzLmN1c3RvbVVwbG9hZFNsb3QgPT09ICdleWVzJyA/ICdzZWxlY3RlZCcgOiAnJ30+XHU3NkVFXHUzMEQxXHUzMEZDXHUzMEM0XHUzMDY4XHUzMDU3XHUzMDY2XHU5MTREXHU3RjZFPC9vcHRpb24+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiaGFpclwiICR7dGhpcy5jdXN0b21VcGxvYWRTbG90ID09PSAnaGFpcicgPyAnc2VsZWN0ZWQnIDogJyd9Plx1OUFFQVx1MzBEMVx1MzBGQ1x1MzBDNFx1MzA2OFx1MzA1N1x1MzA2Nlx1OTE0RFx1N0Y2RTwvb3B0aW9uPlxuICAgICAgICAgICAgPG9wdGlvbiB2YWx1ZT1cImFjY2Vzc29yeVwiICR7dGhpcy5jdXN0b21VcGxvYWRTbG90ID09PSAnYWNjZXNzb3J5JyA/ICdzZWxlY3RlZCcgOiAnJ30+XHUzMEEyXHUzMEFGXHUzMEJCXHUzMDY4XHUzMDU3XHUzMDY2XHU5MTREXHU3RjZFPC9vcHRpb24+XG4gICAgICAgICAgICA8b3B0aW9uIHZhbHVlPVwiZnVybml0dXJlXCIgJHt0aGlzLmN1c3RvbVVwbG9hZFNsb3QgPT09ICdmdXJuaXR1cmUnID8gJ3NlbGVjdGVkJyA6ICcnfT5cdTVCQjZcdTUxNzdcdTMwRkJcdTVDMEZcdTcyNjlcdTMwNjhcdTMwNTdcdTMwNjZcdTkxNERcdTdGNkU8L29wdGlvbj5cbiAgICAgICAgICAgIDxvcHRpb24gdmFsdWU9XCJmb29kXCIgJHt0aGlzLmN1c3RvbVVwbG9hZFNsb3QgPT09ICdmb29kJyA/ICdzZWxlY3RlZCcgOiAnJ30+XHUzMDU0XHUzMDZGXHUzMDkzXHUzMDY4XHUzMDU3XHUzMDY2XHU5MTREXHU3RjZFPC9vcHRpb24+XG4gICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi11cGxvYWQtcGFydFwiIGNsYXNzPVwiYWN0aW9uLWJ0blwiIHR5cGU9XCJidXR0b25cIj5cdUQ4M0RcdURDQzEgUE5HXHUzMDkyXHU5MDc4XHUzMDkzXHUzMDY3XHU5MTREXHU3RjZFPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi10aXRsZVwiPjxzcGFuPlx1RDgzRFx1REM0MCBcdTc2RUVcdTMwOTJcdTMwQzFcdTMwQTdcdTMwRjNcdTMwQjhcdUZGMDhcdTUyMURcdTY3MUZcdTMwQURcdTMwRTNcdTMwRTlcdTc1MjhcdUZGMDk8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInByZXNldC1ncmlkXCI+XG4gICAgICAgICAgICAke0VZRVNfUFJFU0VUUy5tYXAoXG4gICAgICAgICAgICAgIChwKSA9PiBgXG4gICAgICAgICAgICAgIDxidXR0b24gZGF0YS1zd2FwLXNsb3Q9XCJleWVzXCIgZGF0YS1wcmVzZXQta2V5PVwiJHtwLmtleX1cIiBjbGFzcz1cInByZXNldC1jYXJkICR7Y3VyRXllcyA9PT0gcC5rZXkgPyAnc2VsZWN0ZWQnIDogJyd9XCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiJHtwLnBhdGh9XCIgYWx0PVwiJHtwLmxhYmVsfVwiPlxuICAgICAgICAgICAgICAgIDxzcGFuPiR7cC5sYWJlbH08L3NwYW4+XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgYFxuICAgICAgICAgICAgKS5qb2luKCcnKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLXRpdGxlXCI+PHNwYW4+XHVEODNDXHVERjgwIFx1OUFFQVx1MzA5Mlx1MzBDMVx1MzBBN1x1MzBGM1x1MzBCOFx1RkYwOFx1NTIxRFx1NjcxRlx1MzBBRFx1MzBFM1x1MzBFOVx1NzUyOFx1RkYwOTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJlc2V0LWdyaWQgY29scy0zXCI+XG4gICAgICAgICAgICAke0hBSVJfUFJFU0VUUy5tYXAoXG4gICAgICAgICAgICAgIChwKSA9PiBgXG4gICAgICAgICAgICAgIDxidXR0b24gZGF0YS1zd2FwLXNsb3Q9XCJoYWlyXCIgZGF0YS1wcmVzZXQta2V5PVwiJHtwLmtleX1cIiBjbGFzcz1cInByZXNldC1jYXJkICR7Y3VySGFpciA9PT0gcC5rZXkgPyAnc2VsZWN0ZWQnIDogJyd9XCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiJHtwLnBhdGh9XCIgYWx0PVwiJHtwLmxhYmVsfVwiPlxuICAgICAgICAgICAgICAgIDxzcGFuPiR7cC5sYWJlbH08L3NwYW4+XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgYFxuICAgICAgICAgICAgKS5qb2luKCcnKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLXRpdGxlXCI+PHNwYW4+XHVEODNEXHVEQzU3IFx1NEY1M1x1MzBGQlx1MzBBMlx1MzBBRlx1MzBCQlx1MzA5Mlx1OEZGRFx1NTJBMC9cdTU5MDlcdTY2RjQ8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInByZXNldC1ncmlkXCI+XG4gICAgICAgICAgICAke0JPRFlfUFJFU0VUUy5tYXAoXG4gICAgICAgICAgICAgIChwKSA9PiBgXG4gICAgICAgICAgICAgIDxidXR0b24gZGF0YS1zd2FwLXNsb3Q9XCJib2R5XCIgZGF0YS1wcmVzZXQta2V5PVwiJHtwLmtleX1cIiBjbGFzcz1cInByZXNldC1jYXJkICR7Y3VyQm9keSA9PT0gcC5rZXkgPyAnc2VsZWN0ZWQnIDogJyd9XCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiJHtwLnBhdGh9XCIgYWx0PVwiJHtwLmxhYmVsfVwiPlxuICAgICAgICAgICAgICAgIDxzcGFuPiR7cC5sYWJlbH08L3NwYW4+XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgYFxuICAgICAgICAgICAgKS5qb2luKCcnKX1cbiAgICAgICAgICAgICR7QUNDRVNTT1JZX1BSRVNFVFMubWFwKFxuICAgICAgICAgICAgICAocCkgPT4gYFxuICAgICAgICAgICAgICA8YnV0dG9uIGRhdGEtYWRkLXByZXNldD1cIiR7cC5rZXl9XCIgY2xhc3M9XCJwcmVzZXQtY2FyZFwiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIiR7cC5wYXRofVwiIGFsdD1cIiR7cC5sYWJlbH1cIj5cbiAgICAgICAgICAgICAgICA8c3Bhbj5cdUZGMEIgJHtwLmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICBgXG4gICAgICAgICAgICApLmpvaW4oJycpfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuYWN0aXZlVGFiID09PSAnZGVjb3InKSB7XG4gICAgICByZXR1cm4gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tdGl0bGVcIj5cbiAgICAgICAgICAgIDxzcGFuPlx1RDgzRFx1RERCQyBcdTU4QzFcdTdEMTk8L3NwYW4+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXVwbG9hZC13YWxsXCIgY2xhc3M9XCJhY3Rpb24tYnRuXCIgc3R5bGU9XCJmbGV4OjAgMCBhdXRvO3BhZGRpbmc6NHB4IDhweDtmb250LXNpemU6MTFweDtcIiB0eXBlPVwiYnV0dG9uXCI+XHVGRjBCXHU3NTNCXHU1MENGXHU4QUFEXHU4RkJDPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInByZXNldC1ncmlkXCI+XG4gICAgICAgICAgICAke1dBTExQQVBFUl9QUkVTRVRTLm1hcChcbiAgICAgICAgICAgICAgKHcpID0+IGBcbiAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLXdhbGwta2V5PVwiJHt3LmtleX1cIiBjbGFzcz1cInByZXNldC1jYXJkIGJnLXRodW1iICR7c2V0dGluZ3Mud2FsbHBhcGVyS2V5ID09PSB3LmtleSAmJiAhc2V0dGluZ3Mud2FsbHBhcGVyQ3VzdG9tVXJsID8gJ3NlbGVjdGVkJyA6ICcnfVwiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIiR7dy5wYXRofVwiIGFsdD1cIiR7dy5sYWJlbH1cIj5cbiAgICAgICAgICAgICAgICA8c3Bhbj4ke3cubGFiZWx9PC9zcGFuPlxuICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIGBcbiAgICAgICAgICAgICkuam9pbignJyl9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi10aXRsZVwiPlxuICAgICAgICAgICAgPHNwYW4+XHVEODNFXHVERUI1IFx1NUU4QTwvc3Bhbj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tdXBsb2FkLWZsb29yXCIgY2xhc3M9XCJhY3Rpb24tYnRuXCIgc3R5bGU9XCJmbGV4OjAgMCBhdXRvO3BhZGRpbmc6NHB4IDhweDtmb250LXNpemU6MTFweDtcIiB0eXBlPVwiYnV0dG9uXCI+XHVGRjBCXHU3NTNCXHU1MENGXHU4QUFEXHU4RkJDPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInByZXNldC1ncmlkIGNvbHMtM1wiPlxuICAgICAgICAgICAgJHtGTE9PUl9QUkVTRVRTLm1hcChcbiAgICAgICAgICAgICAgKGYpID0+IGBcbiAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLWZsb29yLWtleT1cIiR7Zi5rZXl9XCIgY2xhc3M9XCJwcmVzZXQtY2FyZCBiZy10aHVtYiAke3NldHRpbmdzLmZsb29yS2V5ID09PSBmLmtleSAmJiAhc2V0dGluZ3MuZmxvb3JDdXN0b21VcmwgPyAnc2VsZWN0ZWQnIDogJyd9XCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiJHtmLnBhdGh9XCIgYWx0PVwiJHtmLmxhYmVsfVwiPlxuICAgICAgICAgICAgICAgIDxzcGFuPiR7Zi5sYWJlbH08L3NwYW4+XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgYFxuICAgICAgICAgICAgKS5qb2luKCcnKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLXRpdGxlXCI+PHNwYW4+XHVEODNEXHVERUNCXHVGRTBGIFx1NUJCNlx1NTE3N1x1MzBGQlx1MzA1NFx1MzA2MVx1MzA1RFx1MzA0Nlx1MzA5Mlx1N0Y2RVx1MzA0Rjwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJlc2V0LWdyaWRcIj5cbiAgICAgICAgICAgICR7Wy4uLkZVUk5JVFVSRV9QUkVTRVRTLCAuLi5GT09EX1BSRVNFVFNdLm1hcChcbiAgICAgICAgICAgICAgKHApID0+IGBcbiAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLWFkZC1wcmVzZXQ9XCIke3Aua2V5fVwiIGNsYXNzPVwicHJlc2V0LWNhcmRcIiB0eXBlPVwiYnV0dG9uXCI+XG4gICAgICAgICAgICAgICAgPGltZyBzcmM9XCIke3AucGF0aH1cIiBhbHQ9XCIke3AubGFiZWx9XCI+XG4gICAgICAgICAgICAgICAgPHNwYW4+XHVGRjBCICR7cC5sYWJlbH08L3NwYW4+XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgYFxuICAgICAgICAgICAgKS5qb2luKCcnKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmFjdGl2ZVRhYiA9PT0gJ21vdGlvbicpIHtcbiAgICAgIGNvbnN0IGl0ZW1zID0gWy4uLnRoaXMuc2NlbmUuZ2V0SXRlbXMoKV0uc29ydCgoYSwgYikgPT4gYi5kZXB0aCAtIGEuZGVwdGgpO1xuICAgICAgY29uc3QgYW5jaG9yID0gdGhpcy5zY2VuZS5nZXRDaGFyYWN0ZXJBbmNob3JJdGVtKCk7XG4gICAgICBjb25zdCBjaGlwU2VsZWN0b3JIdG1sID1cbiAgICAgICAgaXRlbXMubGVuZ3RoID4gMFxuICAgICAgICAgID8gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tdGl0bGVcIj48c3Bhbj5cdUQ4M0VcdURERTkgXHUzMEQxXHUzMEZDXHUzMEM0XHU1MjA3XHUzMDhBXHU2NkZGXHUzMDQ4XHVGRjA4XHU5MUNEXHUzMDZBXHUzMDYzXHUzMDVGXHU1QzY0XHUzMDkyXHU5MDc4XHU2MjlFXHVGRjA5PC9zcGFuPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYXJ0LWNoaXAtcm93XCI+XG4gICAgICAgICAgICAke2l0ZW1zXG4gICAgICAgICAgICAgIC5tYXAoXG4gICAgICAgICAgICAgICAgKGl0KSA9PlxuICAgICAgICAgICAgICAgICAgYDxidXR0b24gZGF0YS1zZWxlY3QtaXRlbT1cIiR7aXQuaWR9XCIgY2xhc3M9XCJwYXJ0LWNoaXAgJHtzZWxlY3RlZD8uaWQgPT09IGl0LmlkID8gJ3NlbGVjdGVkJyA6ICcnfVwiIHR5cGU9XCJidXR0b25cIj4ke2l0LnZpc2libGUgPT09IGZhbHNlID8gJ1x1RDgzRFx1REU0OCAnIDogJyd9JHtlc2NhcGVIdG1sKGl0LmxhYmVsKX08L2J1dHRvbj5gXG4gICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgLmpvaW4oJycpfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGBcbiAgICAgICAgICA6ICcnO1xuXG4gICAgICBpZiAoIXNlbGVjdGVkKSB7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgJHtjaGlwU2VsZWN0b3JIdG1sfVxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWNhcmRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLXRpdGxlXCI+PHNwYW4+XHVEODNDXHVERkFGIFx1MzBEMVx1MzBGQ1x1MzBDNFx1MzA5Mlx1OTA3OFx1NjI5RVx1MzA1N1x1MzA2Nlx1MzA2RDwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICAgIDxwIHN0eWxlPVwibWFyZ2luOjA7Zm9udC1zaXplOjEycHg7Y29sb3I6dmFyKC0tdGV4dC1tdXRlZCk7bGluZS1oZWlnaHQ6MS41O1wiPlxuICAgICAgICAgICAgICBcdTMwNEFcdTkwRThcdTVDNEJcdTMwNkVcdTMwQURcdTMwRTNcdTMwRTlcdTMwRDFcdTMwRkNcdTMwQzRcdTMwODRcdTVCQjZcdTUxNzdcdTMwOTJcdTMwQkZcdTMwQzNcdTMwRDdcdTMwNTlcdTMwOEJcdTMwNjhcdTMwMDFcdTkxQ0RcdTMwNkFcdTMwOEFcdTk4MDZcdUZGMDhcdTUyNERcdTk3NjJcdTMwRkJcdTgwQ0NcdTk3NjJcdUZGMDlcdTMwMDFcdTg4NjhcdTc5M0FcdTUyMDdcdTY2RkZcdTMwMDFcdTRGNERcdTdGNkVcdTVGQUVcdThBQkZcdTY1NzRcdTMwMDFcdTU5MjdcdTMwNERcdTMwNTVcdTMwMDFcdTMwODZcdTMwOENcdTUyRDVcdTMwNERcdTMwOTJcdTdEMzBcdTMwNEJcdTMwNEZcdThBMkRcdTVCOUFcdTMwNjdcdTMwNERcdTMwN0VcdTMwNTlcdTMwMDJcbiAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH1cblxuICAgICAgY29uc3QgaXNDaGFyTWVtYmVyID0gc2VsZWN0ZWQuZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInIHx8IHNlbGVjdGVkLnNsb3QgPT09ICdwYXJ0JyB8fCBzZWxlY3RlZC5zbG90ID09PSAnZmFjZSc7XG4gICAgICBjb25zdCBpc0FuY2hvclNlbGVjdGVkID0gYW5jaG9yPy5pZCA9PT0gc2VsZWN0ZWQuaWQ7XG5cbiAgICAgIHJldHVybiBgXG4gICAgICAgICR7Y2hpcFNlbGVjdG9ySHRtbH1cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLXRpdGxlXCI+XG4gICAgICAgICAgICA8c3Bhbj5cdUQ4M0NcdURGQUYgXHU5MDc4XHU2MjlFXHU0RTJEXHUzMEQxXHUzMEZDXHUzMEM0XHU4QTJEXHU1QjlBPC9zcGFuPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1kZWxldGUtaXRlbVwiIGNsYXNzPVwiYWN0aW9uLWJ0biBkYW5nZXJcIiBzdHlsZT1cImZsZXg6MCAwIGF1dG87bWluLXdpZHRoOmF1dG87cGFkZGluZzozcHggOHB4O2ZvbnQtc2l6ZToxMXB4O1wiIHR5cGU9XCJidXR0b25cIj5cdUQ4M0RcdURERDEgXHU1MjRBXHU5NjY0PC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4O2dhcDo1cHg7YWxpZ24taXRlbXM6Y2VudGVyO1wiPlxuICAgICAgICAgICAgPGlucHV0IGlkPVwiaW5wdXQtc2VsZWN0ZWQtcmVuYW1lXCIgY2xhc3M9XCJjb3p5LWlucHV0XCIgdHlwZT1cInRleHRcIiBtYXhsZW5ndGg9XCIyNFwiIHZhbHVlPVwiJHtlc2NhcGVIdG1sKHNlbGVjdGVkLmxhYmVsKX1cIiBwbGFjZWhvbGRlcj1cIlx1MzBEMVx1MzBGQ1x1MzBDNFx1NTQwRFwiPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi10b2dnbGUtdmlzaWJpbGl0eVwiIGNsYXNzPVwiYWN0aW9uLWJ0blwiIHN0eWxlPVwiZmxleDowIDAgYXV0bzttaW4td2lkdGg6YXV0bztwYWRkaW5nOjZweCA5cHg7Zm9udC1zaXplOjExcHg7XCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgICAke3NlbGVjdGVkLnZpc2libGUgPT09IGZhbHNlID8gJ1x1RDgzRFx1REU0OCBcdTk3NUVcdTg4NjhcdTc5M0EnIDogJ1x1RDgzRFx1REM0MSBcdTg4NjhcdTc5M0FcdTRFMkQnfVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAke1xuICAgICAgICAgICAgc2VsZWN0ZWQuc2xvdCA9PT0gJ2ZhY2UnXG4gICAgICAgICAgICAgID8gYDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTFweDtjb2xvcjp2YXIoLS10ZXh0LW11dGVkKTtsaW5lLWhlaWdodDoxLjQ7XCI+XHUyMDNCIFx1OTg1NFx1MzBFQ1x1MzBBNFx1MzBFNFx1MzBGQ1x1MzA2Rlx1MzAwQ1x1MzBBRFx1MzBFM1x1MzBFOVx1OTAyM1x1NjQzQVx1NEUyRFx1MzAwRFx1MzA2Qlx1MzA1OVx1MzA4Qlx1MzA2OFx1MzA0QVx1MzA1NVx1MzA5M1x1MzA3RFx1NEUyRFx1MzA4Mlx1NjcyQ1x1NEY1M1x1MzA2OFx1NEUwMFx1N0REMlx1MzA2Qlx1NzlGQlx1NTJENVx1MzBGQlx1NTNDRFx1OEVFMlx1MzA1N1x1MzA3RVx1MzA1OVx1MzAwMjwvZGl2PmBcbiAgICAgICAgICAgICAgOiBpc0FuY2hvclNlbGVjdGVkICYmIHNldHRpbmdzLmdyb3VwTW92ZUNoYXJhY3RlclxuICAgICAgICAgICAgICA/IGA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjExcHg7Y29sb3I6dmFyKC0tdGV4dC1tdXRlZCk7bGluZS1oZWlnaHQ6MS40O1wiPlx1MjAzQiBcdTU3RkFcdTZFOTZcdTMwRDFcdTMwRkNcdTMwQzRcdTMwNkVcdTU5MjdcdTMwNERcdTMwNTVcdTMwOTJcdTU5MDlcdTMwNDhcdTMwOEJcdTMwNjhcdTMwMDFcdTkwMjNcdTY0M0FcdTRFMkRcdTMwNkVcdTUxNjhcdTMwRDFcdTMwRkNcdTMwQzRcdTMwODJcdTRFMDBcdTdERDJcdTMwNkJcdTYyRTFcdTU5MjdcdTdFMkVcdTVDMEZcdTMwNTdcdTMwN0VcdTMwNTlcdTMwMDI8L2Rpdj5gXG4gICAgICAgICAgICAgIDogJydcbiAgICAgICAgICB9XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYnRuLXJvd1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1sYXllci11cFwiIGNsYXNzPVwiYWN0aW9uLWJ0blwiIHR5cGU9XCJidXR0b25cIj5cdTJCMDYgXHU1MjREXHU5NzYyXHUzMDc4PC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWxheWVyLWRvd25cIiBjbGFzcz1cImFjdGlvbi1idG5cIiB0eXBlPVwiYnV0dG9uXCI+XHUyQjA3IFx1ODBDQ1x1OTc2Mlx1MzA3ODwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJidG4tcm93XCI+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWZsaXAteFwiIGNsYXNzPVwiYWN0aW9uLWJ0blwiIHR5cGU9XCJidXR0b25cIj5cdTIxOTQgXHU1REU2XHU1M0YzXHU1M0NEXHU4RUUyPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXRvZ2dsZS1ncm91cFwiIGNsYXNzPVwiYWN0aW9uLWJ0blwiIHR5cGU9XCJidXR0b25cIj4ke3NlbGVjdGVkLmdyb3VwVGFnID09PSAnY2hhcmFjdGVyJyA/ICdcdUQ4M0RcdUREMTcgXHUzMEFEXHUzMEUzXHUzMEU5XHU5MDIzXHU2NDNBXHU0RTJEJyA6ICdcdUQ4M0RcdUREMTMgXHU1MzU4XHU3MkVDXHUzMEQxXHUzMEZDXHUzMEM0J308L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzbGlkZXItcm93XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic2xpZGVyLWxhYmVsXCI+PHNwYW4+XHU0RjREXHU3RjZFXHUzMDZFXHU1RkFFXHU4QUJGXHU2NTc0PC9zcGFuPjxzcGFuPjFweFx1NTM1OFx1NEY0RFx1OEFCRlx1NjU3NDwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJudWRnZS1yb3dcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLW51ZGdlPVwiLTAuMDA0LDBcIiBjbGFzcz1cImFjdGlvbi1idG5cIiBzdHlsZT1cIm1pbi13aWR0aDphdXRvO3BhZGRpbmc6NHB4IDA7Zm9udC1zaXplOjExcHg7XCIgdHlwZT1cImJ1dHRvblwiPlx1MkIwNSBcdTVERTY8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLW51ZGdlPVwiMCwtMC4wMDRcIiBjbGFzcz1cImFjdGlvbi1idG5cIiBzdHlsZT1cIm1pbi13aWR0aDphdXRvO3BhZGRpbmc6NHB4IDA7Zm9udC1zaXplOjExcHg7XCIgdHlwZT1cImJ1dHRvblwiPlx1MkIwNiBcdTRFMEE8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBkYXRhLW51ZGdlPVwiMCwwLjAwNFwiIGNsYXNzPVwiYWN0aW9uLWJ0blwiIHN0eWxlPVwibWluLXdpZHRoOmF1dG87cGFkZGluZzo0cHggMDtmb250LXNpemU6MTFweDtcIiB0eXBlPVwiYnV0dG9uXCI+XHUyQjA3IFx1NEUwQjwvYnV0dG9uPlxuICAgICAgICAgICAgICA8YnV0dG9uIGRhdGEtbnVkZ2U9XCIwLjAwNCwwXCIgY2xhc3M9XCJhY3Rpb24tYnRuXCIgc3R5bGU9XCJtaW4td2lkdGg6YXV0bztwYWRkaW5nOjRweCAwO2ZvbnQtc2l6ZToxMXB4O1wiIHR5cGU9XCJidXR0b25cIj5cdTI3QTEgXHU1M0YzPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgIGlzQ2hhck1lbWJlciAmJiBhbmNob3IgJiYgIWlzQW5jaG9yU2VsZWN0ZWRcbiAgICAgICAgICAgICAgICA/IGA8YnV0dG9uIGlkPVwiYnRuLWFsaWduLWFuY2hvclwiIGNsYXNzPVwiYWN0aW9uLWJ0blwiIHN0eWxlPVwibWFyZ2luLXRvcDo0cHg7cGFkZGluZzo1cHggOHB4O2ZvbnQtc2l6ZToxMXB4O1wiIHR5cGU9XCJidXR0b25cIj5cdUQ4M0NcdURGQUYgXHU1N0ZBXHU2RTk2XHUzMEQxXHUzMEZDXHUzMEM0XHUzMDY4XHU1NDBDXHUzMDU4XHU0RjREXHU3RjZFXHUzMDZCXHU2M0MzXHUzMDQ4XHUzMDhCPC9idXR0b24+YFxuICAgICAgICAgICAgICAgIDogJydcbiAgICAgICAgICAgIH1cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzbGlkZXItcm93XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic2xpZGVyLWxhYmVsXCI+PHNwYW4+JHtpc0FuY2hvclNlbGVjdGVkICYmIHNldHRpbmdzLmdyb3VwTW92ZUNoYXJhY3RlciA/ICdcdTMwQURcdTMwRTNcdTMwRTlcdTUxNjhcdTRGNTNcdTMwNkVcdTU5MjdcdTMwNERcdTMwNTUnIDogJ1x1MzA1M1x1MzA2RVx1MzBEMVx1MzBGQ1x1MzBDNFx1MzA2RVx1NTkyN1x1MzA0RFx1MzA1NSd9PC9zcGFuPjxzcGFuIGlkPVwibGFiZWwtc2NhbGUtdmFsXCI+JHtNYXRoLnJvdW5kKHNlbGVjdGVkLnNjYWxlICogMTAwKX0lPC9zcGFuPjwvZGl2PlxuICAgICAgICAgICAgPGlucHV0IGlkPVwic2xpZGVyLXNjYWxlXCIgdHlwZT1cInJhbmdlXCIgbWluPVwiMC4xNlwiIG1heD1cIjEuNFwiIHN0ZXA9XCIwLjAyXCIgdmFsdWU9XCIke3NlbGVjdGVkLnNjYWxlfVwiPlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgJHtcbiAgICAgICAgICAgIGlzQ2hhck1lbWJlciAmJiBhbmNob3IgJiYgIWlzQW5jaG9yU2VsZWN0ZWRcbiAgICAgICAgICAgICAgPyBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNsaWRlci1yb3dcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzbGlkZXItbGFiZWxcIj48c3Bhbj5cdUQ4M0VcdURERjggXHUzMEFEXHUzMEUzXHUzMEU5XHU1MTY4XHU0RjUzXHUzMDZFXHU1OTI3XHUzMDREXHUzMDU1PC9zcGFuPjxzcGFuIGlkPVwibGFiZWwtZ3JvdXAtc2NhbGUtdmFsXCI+JHtNYXRoLnJvdW5kKGFuY2hvci5zY2FsZSAqIDEwMCl9JTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICAgIDxpbnB1dCBpZD1cInNsaWRlci1ncm91cC1zY2FsZVwiIHR5cGU9XCJyYW5nZVwiIG1pbj1cIjAuMTZcIiBtYXg9XCIxLjRcIiBzdGVwPVwiMC4wMlwiIHZhbHVlPVwiJHthbmNob3Iuc2NhbGV9XCI+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgYFxuICAgICAgICAgICAgICA6ICcnXG4gICAgICAgICAgfVxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tdGl0bGVcIj48c3Bhbj5cdTI3MjggXHUzMEQxXHUzMEZDXHUzMEM0XHUzMDZFXHU1Rjg1XHU2QTVGXHUzMEUyXHUzMEZDXHUzMEI3XHUzMEU3XHUzMEYzPC9zcGFuPjwvZGl2PlxuICAgICAgICAgIDxzZWxlY3QgaWQ9XCJzZWxlY3QtbW90aW9uLXR5cGVcIiBjbGFzcz1cImNvenktc2VsZWN0XCI+XG4gICAgICAgICAgICAke09iamVjdC5lbnRyaWVzKE1PVElPTl9MQUJFTFMpXG4gICAgICAgICAgICAgIC5tYXAoXG4gICAgICAgICAgICAgICAgKFt2YWwsIGxhYmVsXSkgPT5cbiAgICAgICAgICAgICAgICAgIGA8b3B0aW9uIHZhbHVlPVwiJHt2YWx9XCIgJHtzZWxlY3RlZC5tb3Rpb24udHlwZSA9PT0gdmFsID8gJ3NlbGVjdGVkJyA6ICcnfT4ke2xhYmVsfTwvb3B0aW9uPmBcbiAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAuam9pbignJyl9XG4gICAgICAgICAgPC9zZWxlY3Q+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2xpZGVyLXJvd1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNsaWRlci1sYWJlbFwiPjxzcGFuPlx1OTAxRlx1MzA1NTwvc3Bhbj48c3BhbiBpZD1cImxhYmVsLXNwZWVkLXZhbFwiPiR7c2VsZWN0ZWQubW90aW9uLnNwZWVkLnRvRml4ZWQoMSl9eDwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICAgIDxpbnB1dCBpZD1cInNsaWRlci1tb3Rpb24tc3BlZWRcIiB0eXBlPVwicmFuZ2VcIiBtaW49XCIwLjJcIiBtYXg9XCIzLjBcIiBzdGVwPVwiMC4xXCIgdmFsdWU9XCIke3NlbGVjdGVkLm1vdGlvbi5zcGVlZH1cIj5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzbGlkZXItcm93XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic2xpZGVyLWxhYmVsXCI+PHNwYW4+XHU1MkQ1XHUzMDREXHUzMDZFXHU1RTQ1PC9zcGFuPjxzcGFuIGlkPVwibGFiZWwtcmFuZ2UtdmFsXCI+JHtzZWxlY3RlZC5tb3Rpb24ucmFuZ2V9PC9zcGFuPjwvZGl2PlxuICAgICAgICAgICAgPGlucHV0IGlkPVwic2xpZGVyLW1vdGlvbi1yYW5nZVwiIHR5cGU9XCJyYW5nZVwiIG1pbj1cIjBcIiBtYXg9XCIzMlwiIHN0ZXA9XCIxXCIgdmFsdWU9XCIke3NlbGVjdGVkLm1vdGlvbi5yYW5nZX1cIj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIC8vICdjYXJlJyB0YWJcbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tY2FyZFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi10aXRsZVwiPjxzcGFuPlx1RDgzRFx1REM5NSBcdTMwNEFcdTRFMTZcdThBNzFcdTMwRkJcdTMwNzVcdTMwOENcdTMwNDJcdTMwNDRcdThBMkRcdTVCOUFcdUZGMDhcdTUxNjhcdTRGNTNcdTMwQUFcdTMwRjMvXHUzMEFBXHUzMEQ1XHVGRjA5PC9zcGFuPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwidG9nZ2xlLXJvd1wiPlxuICAgICAgICAgIDxzcGFuPlx1MzAwQ1x1MzA2QVx1MzA2N1x1MzA4Qlx1MzBGQlx1MzA2QVx1MzA1RVx1MzA4Qlx1MzAwRFx1NTNDRFx1NUZEQ1x1MzA5Mlx1NjcwOVx1NTJCOVx1MzA2Qlx1MzA1OVx1MzA4Qjwvc3Bhbj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwidG9nZ2xlLWdsb2JhbC1wZXRcIiBjbGFzcz1cInRvZ2dsZS1zd2l0Y2ggJHtzZXR0aW5ncy5nbG9iYWxQZXRFbmFibGVkID8gJ29uJyA6ICcnfVwiIHR5cGU9XCJidXR0b25cIj48L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0b2dnbGUtcm93XCI+XG4gICAgICAgICAgPHNwYW4+XHUzMDBDXHUzMDU0XHUzMDZGXHUzMDkzXHUzMDBEXHU1M0NEXHU1RkRDXHUzMDkyXHU2NzA5XHU1MkI5XHUzMDZCXHUzMDU5XHUzMDhCPC9zcGFuPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJ0b2dnbGUtZ2xvYmFsLWZlZWRcIiBjbGFzcz1cInRvZ2dsZS1zd2l0Y2ggJHtzZXR0aW5ncy5nbG9iYWxGZWVkRW5hYmxlZCA/ICdvbicgOiAnJ31cIiB0eXBlPVwiYnV0dG9uXCI+PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjExcHg7Y29sb3I6dmFyKC0tdGV4dC1tdXRlZCk7bGluZS1oZWlnaHQ6MS40NTtcIj5cbiAgICAgICAgICBcdTMwQUFcdTMwRjNcdTMwNkVcdTMwNjhcdTMwNERcdTMwNkZcdTMwQURcdTMwRTNcdTMwRTlcdTMwOTJcdTMwQkZcdTMwQzNcdTMwRDdcdTMwNTdcdTMwNUZcdTMwOEFcdTRFMEFcdTMwOTJcdTMwNkFcdTMwNUVcdTMwOEJcdTMwNjBcdTMwNTFcdTMwNjdcdTgxRUFcdTUyRDVcdTMwNjdcdTg4NjhcdTYwQzVcdTMwNENcdTU5MDlcdTMwOEZcdTMwOEFcdTMwN0VcdTMwNTlcdTMwMDJcbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgJHtcbiAgICAgICAgc2VsZWN0ZWRcbiAgICAgICAgICA/IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLXRpdGxlXCI+PHNwYW4+XHVEODNFXHVEREY4IFx1OTA3OFx1NjI5RVx1NEUyRFx1MzAwQyR7ZXNjYXBlSHRtbChzZWxlY3RlZC5sYWJlbCl9XHUzMDBEXHUzMDZFXHUzMDRBXHU0RTE2XHU4QTcxXHU4QTJEXHU1QjlBPC9zcGFuPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0b2dnbGUtcm93XCI+XG4gICAgICAgICAgICA8c3Bhbj5cdTMwNkFcdTMwNjdcdTMwOEJcdTMwNjhcdTU1OUNcdTMwNzY8L3NwYW4+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwidG9nZ2xlLWl0ZW0tcGV0XCIgY2xhc3M9XCJ0b2dnbGUtc3dpdGNoICR7c2VsZWN0ZWQuY2FyZS5wZXR0YWJsZSA/ICdvbicgOiAnJ31cIiB0eXBlPVwiYnV0dG9uXCI+PC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRvZ2dsZS1yb3dcIj5cbiAgICAgICAgICAgIDxzcGFuPlx1MzA1NFx1MzA2Rlx1MzA5M1x1MzA5Mlx1OThERlx1MzA3OVx1MzA4OVx1MzA4Q1x1MzA4Qjwvc3Bhbj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJ0b2dnbGUtaXRlbS1mZWVkYWJsZVwiIGNsYXNzPVwidG9nZ2xlLXN3aXRjaCAke3NlbGVjdGVkLmNhcmUuZmVlZGFibGUgPyAnb24nIDogJyd9XCIgdHlwZT1cImJ1dHRvblwiPjwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0b2dnbGUtcm93XCI+XG4gICAgICAgICAgICA8c3Bhbj5cdTk4REZcdTMwNzlcdTcyNjlcdTMwQTJcdTMwQTRcdTMwQzZcdTMwRTBcdTMwNkJcdTMwNTlcdTMwOEI8L3NwYW4+XG4gICAgICAgICAgICA8YnV0dG9uIGlkPVwidG9nZ2xlLWl0ZW0tZm9vZFwiIGNsYXNzPVwidG9nZ2xlLXN3aXRjaCAke3NlbGVjdGVkLmNhcmUuaXNGb29kID8gJ29uJyA6ICcnfVwiIHR5cGU9XCJidXR0b25cIj48L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgXG4gICAgICAgICAgOiAnJ1xuICAgICAgfVxuXG4gICAgICAke3RoaXMucmVuZGVyUGcydlNlY3Rpb24odHJ1ZSl9XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUGcydlNlY3Rpb24oaW5jbHVkZVJlc2V0OiBib29sZWFuKTogc3RyaW5nIHtcbiAgICBjb25zdCByZXNvbHZlZE5hbWUgPSBmb3JtYXRQZzJ2RmlsZW5hbWUodGhpcy5wZW5kaW5nRXhwb3J0RmlsZW5hbWUpO1xuICAgIGNvbnN0IGNhblNoYXJlID0gdGhpcy5sYXN0RXhwb3J0ID8gdGhpcy5jYW5TaGFyZVBnMnZGaWxlKHRoaXMubGFzdEV4cG9ydC5maWxlbmFtZSkgOiBmYWxzZTtcbiAgICByZXR1cm4gYFxuICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tY2FyZFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi10aXRsZVwiPjxzcGFuPlx1RDgzRFx1RENCRSBcdTRGRERcdTVCNThcdTMwRkJcdThBQURcdThGQkNcdUZGMDhcdTMwQThcdTMwQUZcdTMwQjlcdTMwRERcdTMwRkNcdTMwQzggLyBcdTMwQTRcdTMwRjNcdTMwRERcdTMwRkNcdTMwQzhcdUZGMDk8L3NwYW4+PC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTFweDtjb2xvcjp2YXIoLS10ZXh0LW11dGVkKTtsaW5lLWhlaWdodDoxLjQ1O1wiPlxuICAgICAgICAgIFx1MzBBQlx1MzBCOVx1MzBCRlx1MzBFMFx1MzBEMVx1MzBGQ1x1MzBDNFx1MzBGQlx1NjExRlx1NjBDNVx1NURFRVx1NTIwNlx1MzBGQlx1NTJENVx1MzA0RFx1MzBGQlx1MzA0QVx1NEUxNlx1OEE3MVx1OEEyRFx1NUI5QVx1MzBGQlx1MzA0QVx1OTBFOFx1NUM0Qlx1MzA2RVx1OTE0RFx1N0Y2RVx1MzA5Mlx1MzA3RVx1MzA2OFx1MzA4MVx1MzA2NiA8c3Ryb25nPi5wZzJ2PC9zdHJvbmc+IFx1MzBENVx1MzBBMVx1MzBBNFx1MzBFQlx1MzA2N1x1NEZERFx1NUI1OFx1RkYwRlx1NUZBOVx1NTE0M1x1MzA2N1x1MzA0RFx1MzA3RVx1MzA1OVx1MzAwMlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNsaWRlci1yb3dcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic2xpZGVyLWxhYmVsXCI+XG4gICAgICAgICAgICA8c3Bhbj5cdTMwRDVcdTMwQTFcdTMwQTRcdTMwRUJcdTU0MEQ8L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj5cdTYyRTFcdTVGMzVcdTVCNTAgLnBnMnYgXHU4MUVBXHU1MkQ1XHU0RUQ4XHU0RTBFPC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmaWxlbmFtZS1pbnB1dC13cmFwXCI+XG4gICAgICAgICAgICA8aW5wdXQgaWQ9XCJpbnB1dC1leHBvcnQtZmlsZW5hbWVcIiBjbGFzcz1cImNvenktaW5wdXRcIiB0eXBlPVwidGV4dFwiIG1heGxlbmd0aD1cIjY0XCIgcGxhY2Vob2xkZXI9XCJcdTMwRDVcdTMwQTFcdTMwQTRcdTMwRUJcdTU0MERcdTMwOTJcdTUxNjVcdTUyOUJcdUZGMDhcdTRGOEI6IG15X2NoYXJhXHVGRjA5XCIgdmFsdWU9XCIke2VzY2FwZUh0bWwodGhpcy5wZW5kaW5nRXhwb3J0RmlsZW5hbWUpfVwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJmaWxlbmFtZS1leHQtYmFkZ2VcIj4ucGcydjwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicGcydi1wcmV2aWV3LWxpbmVcIj5cdTRGRERcdTVCNThcdTU0MEQ6IDxzdHJvbmcgaWQ9XCJleHBvcnQtZmlsZW5hbWUtcHJldmlld1wiPiR7ZXNjYXBlSHRtbChyZXNvbHZlZE5hbWUpfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImJ0bi1yb3dcIj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWV4cG9ydC1wZzJ2XCIgY2xhc3M9XCJhY3Rpb24tYnRuIG1pbnRcIiB0eXBlPVwiYnV0dG9uXCI+XHUyQjA3IFx1MzBBOFx1MzBBRlx1MzBCOVx1MzBERFx1MzBGQ1x1MzBDODwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4taW1wb3J0LXBnMnZcIiBjbGFzcz1cImFjdGlvbi1idG5cIiB0eXBlPVwiYnV0dG9uXCI+XHVEODNEXHVEQ0MyIFx1MzBBNFx1MzBGM1x1MzBERFx1MzBGQ1x1MzBDODwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgJHtcbiAgICAgICAgICB0aGlzLnBnMnZGZWVkYmFja1xuICAgICAgICAgICAgPyBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBnMnYtZmVlZGJhY2sgJHt0aGlzLnBnMnZGZWVkYmFjay50eXBlfVwiPlxuICAgICAgICAgICAgPGRpdj4ke2VzY2FwZUh0bWwodGhpcy5wZzJ2RmVlZGJhY2subWVzc2FnZSl9PC9kaXY+XG4gICAgICAgICAgICAke1xuICAgICAgICAgICAgICB0aGlzLnBnMnZGZWVkYmFjay50eXBlID09PSAnc3VjY2VzcycgJiYgdGhpcy5sYXN0RXhwb3J0XG4gICAgICAgICAgICAgICAgPyBgXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwZzJ2LWZhbGxiYWNrLWFjdGlvbnNcIj5cbiAgICAgICAgICAgICAgICA8YSBpZD1cInBnMnYtZmFsbGJhY2stZG93bmxvYWRcIiBjbGFzcz1cImFjdGlvbi1idG4gcGcydi1taW5pLWJ0blwiIGhyZWY9XCIke2VzY2FwZUh0bWwodGhpcy5sYXN0RXhwb3J0LmJsb2JVcmwgPz8gJyMnKX1cIiBkb3dubG9hZD1cIiR7ZXNjYXBlSHRtbCh0aGlzLmxhc3RFeHBvcnQuZmlsZW5hbWUpfVwiPlx1RDgzRFx1RENFNSBcdTYyNEJcdTUyRDVcdTMwNjdcdTRGRERcdTVCNTg8L2E+XG4gICAgICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgICAgIGNhblNoYXJlXG4gICAgICAgICAgICAgICAgICAgID8gYDxidXR0b24gaWQ9XCJidG4tc2hhcmUtcGcydlwiIGNsYXNzPVwiYWN0aW9uLWJ0biBwZzJ2LW1pbmktYnRuXCIgdHlwZT1cImJ1dHRvblwiPlx1RDgzRFx1RENFNCBcdTUxNzFcdTY3MDkvXHU0RkREXHU1QjU4PC9idXR0b24+YFxuICAgICAgICAgICAgICAgICAgICA6ICcnXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tb3Blbi1wZzJ2XCIgY2xhc3M9XCJhY3Rpb24tYnRuIHBnMnYtbWluaS1idG5cIiB0eXBlPVwiYnV0dG9uXCI+XHVEODNFXHVERTlGIFx1NTIyNVx1MzBCRlx1MzBENlx1MzA2N1x1OTU4Qlx1MzA0RjwvYnV0dG9uPlxuICAgICAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tY29weS1wZzJ2XCIgY2xhc3M9XCJhY3Rpb24tYnRuIHBnMnYtbWluaS1idG5cIiB0eXBlPVwiYnV0dG9uXCI+XHVEODNEXHVEQ0NCIFx1MzBCM1x1MzBENFx1MzBGQzwvYnV0dG9uPlxuICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIGBcbiAgICAgICAgICAgICAgICA6ICcnXG4gICAgICAgICAgICB9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGBcbiAgICAgICAgICAgIDogJydcbiAgICAgICAgfVxuICAgICAgICAke1xuICAgICAgICAgIGluY2x1ZGVSZXNldFxuICAgICAgICAgICAgPyBgPGJ1dHRvbiBpZD1cImJ0bi1yZXNldC1yb29tXCIgY2xhc3M9XCJhY3Rpb24tYnRuIGRhbmdlclwiIHR5cGU9XCJidXR0b25cIj5cdUQ4M0RcdUREMDQgXHU1MjFEXHU2NzFGXHUzMDZFXHUzMDRBXHU5MEU4XHU1QzRCXHUzMDZCXHUzMDgyXHUzMDY5XHUzMDU5PC9idXR0b24+YFxuICAgICAgICAgICAgOiAnJ1xuICAgICAgICB9XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJQaG90b0JhcigpOiBzdHJpbmcge1xuICAgIGNvbnN0IGN1ckZyYW1lID0gdGhpcy5zY2VuZS5nZXRQaG90b0ZyYW1lKCk7XG4gICAgY29uc3QgZmFjZUl0ZW0gPSB0aGlzLnNjZW5lLmdldEZhY2VMYXllckl0ZW0oKTtcbiAgICBjb25zdCBwaG90b0V4cHIgPSB0aGlzLnNjZW5lLmdldFBob3RvRXhwcmVzc2lvbigpO1xuICAgIGNvbnN0IGF2YWlsYWJsZUV4cHJzID0gZmFjZUl0ZW0/LmV4cHJlc3Npb25zXG4gICAgICA/IEVYUFJFU1NJT05fU0xPVFMuZmlsdGVyKChzKSA9PiBCb29sZWFuKGZhY2VJdGVtLmV4cHJlc3Npb25zPy5bcy50eXBlXSkpXG4gICAgICA6IFtdO1xuICAgIGNvbnN0IHNob3dQcmVzZXRFeWVzID0gYXZhaWxhYmxlRXhwcnMubGVuZ3RoID09PSAwICYmIHRoaXMuc2NlbmUuaGFzUHJlc2V0Q2hhcmFjdGVyRXllcygpO1xuICAgIGNvbnN0IGhhc0FuY2hvciA9IEJvb2xlYW4odGhpcy5zY2VuZS5nZXRDaGFyYWN0ZXJBbmNob3JJdGVtKCkpO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJwaG90by1iYXIgYWN0aXZlIHVpLWludGVyYWN0aXZlXCI+XG4gICAgICAgICR7XG4gICAgICAgICAgYXZhaWxhYmxlRXhwcnMubGVuZ3RoID4gMFxuICAgICAgICAgICAgPyBgXG4gICAgICAgIDxkaXYgc3R5bGU9XCJkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDo0cHg7ZmxleC13cmFwOndyYXA7XCI+XG4gICAgICAgICAgPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTJweDtmb250LXdlaWdodDo3MDA7XCI+XHU2MTFGXHU2MEM1XHU1REVFXHU1MjA2Ojwvc3Bhbj5cbiAgICAgICAgICA8YnV0dG9uIGRhdGEtcGhvdG8tZXhwcj1cImF1dG9cIiBjbGFzcz1cImFjdGlvbi1idG4gJHtwaG90b0V4cHIgPT09IG51bGwgPyAncHJpbWFyeScgOiAnJ31cIiBzdHlsZT1cImZsZXg6MCAwIGF1dG87bWluLXdpZHRoOmF1dG87cGFkZGluZzo0cHggOHB4O2ZvbnQtc2l6ZToxMXB4O1wiIHR5cGU9XCJidXR0b25cIj5cdTgxRUFcdTUyRDU8L2J1dHRvbj5cbiAgICAgICAgICAke2F2YWlsYWJsZUV4cHJzXG4gICAgICAgICAgICAubWFwKFxuICAgICAgICAgICAgICAocykgPT5cbiAgICAgICAgICAgICAgICBgPGJ1dHRvbiBkYXRhLXBob3RvLWV4cHI9XCIke3MudHlwZX1cIiBjbGFzcz1cImFjdGlvbi1idG4gJHtwaG90b0V4cHIgPT09IHMudHlwZSA/ICdwcmltYXJ5JyA6ICcnfVwiIHN0eWxlPVwiZmxleDowIDAgYXV0bzttaW4td2lkdGg6YXV0bztwYWRkaW5nOjRweCA4cHg7Zm9udC1zaXplOjExcHg7XCIgdHlwZT1cImJ1dHRvblwiPiR7cy5lbW9qaX0gJHtzLmxhYmVsfTwvYnV0dG9uPmBcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIGBcbiAgICAgICAgICAgIDogc2hvd1ByZXNldEV5ZXNcbiAgICAgICAgICAgID8gYFxuICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6NHB4O2ZsZXgtd3JhcDp3cmFwO1wiPlxuICAgICAgICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEycHg7Zm9udC13ZWlnaHQ6NzAwO1wiPlx1ODg2OFx1NjBDNTo8L3NwYW4+XG4gICAgICAgICAgJHtFWUVTX1BSRVNFVFMubWFwKFxuICAgICAgICAgICAgKGUpID0+XG4gICAgICAgICAgICAgIGA8YnV0dG9uIGRhdGEtcGhvdG8tZXllcz1cIiR7ZS5rZXl9XCIgY2xhc3M9XCJhY3Rpb24tYnRuXCIgc3R5bGU9XCJmbGV4OjAgMCBhdXRvO21pbi13aWR0aDphdXRvO3BhZGRpbmc6NHB4IDhweDtmb250LXNpemU6MTFweDtcIiB0eXBlPVwiYnV0dG9uXCI+JHtlLmxhYmVsfTwvYnV0dG9uPmBcbiAgICAgICAgICApLmpvaW4oJycpfVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgYFxuICAgICAgICAgICAgOiAnJ1xuICAgICAgICB9XG5cbiAgICAgICAgJHtcbiAgICAgICAgICBoYXNBbmNob3JcbiAgICAgICAgICAgID8gYDxidXR0b24gaWQ9XCJidG4tcGhvdG8tZmxpcFwiIGNsYXNzPVwiYWN0aW9uLWJ0blwiIHN0eWxlPVwiZmxleDowIDAgYXV0bzttaW4td2lkdGg6YXV0bztwYWRkaW5nOjRweCA5cHg7Zm9udC1zaXplOjExcHg7XCIgdHlwZT1cImJ1dHRvblwiPlx1MjE5NCBcdTU0MTFcdTMwNERcdTUzQ0RcdThFRTI8L2J1dHRvbj5gXG4gICAgICAgICAgICA6ICcnXG4gICAgICAgIH1cblxuICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6NHB4O2ZsZXgtd3JhcDp3cmFwO1wiPlxuICAgICAgICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEycHg7Zm9udC13ZWlnaHQ6NzAwO1wiPlx1NjdBMDo8L3NwYW4+XG4gICAgICAgICAgJHsoXG4gICAgICAgICAgICBbXG4gICAgICAgICAgICAgIFsnbm9uZScsICdcdTMwNkFcdTMwNTcnXSxcbiAgICAgICAgICAgICAgWydwb2xhcm9pZCcsICdcdTMwQzFcdTMwQTdcdTMwQUQnXSxcbiAgICAgICAgICAgICAgWydyaWJib24nLCAnXHUzMEVBXHUzMERDXHUzMEYzJ10sXG4gICAgICAgICAgICAgIFsnc3BhcmtsZScsICdcdTMwNERcdTMwODlcdTMwNERcdTMwODknXSxcbiAgICAgICAgICAgIF0gYXMgQXJyYXk8W1Bob3RvRnJhbWVUeXBlLCBzdHJpbmddPlxuICAgICAgICAgIClcbiAgICAgICAgICAgIC5tYXAoXG4gICAgICAgICAgICAgIChbaWQsIGxibF0pID0+XG4gICAgICAgICAgICAgICAgYDxidXR0b24gZGF0YS1waG90by1mcmFtZT1cIiR7aWR9XCIgY2xhc3M9XCJhY3Rpb24tYnRuICR7Y3VyRnJhbWUgPT09IGlkID8gJ3ByaW1hcnknIDogJyd9XCIgc3R5bGU9XCJmbGV4OjAgMCBhdXRvO21pbi13aWR0aDphdXRvO3BhZGRpbmc6NHB4IDhweDtmb250LXNpemU6MTFweDtcIiB0eXBlPVwiYnV0dG9uXCI+JHtsYmx9PC9idXR0b24+YFxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgLmpvaW4oJycpfVxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6NHB4O2ZsZXgtd3JhcDp3cmFwO1wiPlxuICAgICAgICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEycHg7Zm9udC13ZWlnaHQ6NzAwO1wiPlx1MzBCOVx1MzBCRlx1MzBGM1x1MzBENzo8L3NwYW4+XG4gICAgICAgICAgJHtQSE9UT19TVElDS0VSUy5tYXAoXG4gICAgICAgICAgICAoZW0pID0+IGA8YnV0dG9uIGRhdGEtYWRkLXN0aWNrZXI9XCIke2VtfVwiIGNsYXNzPVwic3RpY2tlci1idG5cIiB0eXBlPVwiYnV0dG9uXCI+JHtlbX08L2J1dHRvbj5gXG4gICAgICAgICAgKS5qb2luKCcnKX1cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLWNsZWFyLXN0aWNrZXJzXCIgY2xhc3M9XCJhY3Rpb24tYnRuXCIgc3R5bGU9XCJmbGV4OjAgMCBhdXRvO21pbi13aWR0aDphdXRvO3BhZGRpbmc6NHB4IDhweDtmb250LXNpemU6MTFweDtcIiB0eXBlPVwiYnV0dG9uXCI+XHU2RDg4XHUzMDU5PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxidXR0b24gaWQ9XCJidG4tdGFrZS1waG90b1wiIGNsYXNzPVwiYWN0aW9uLWJ0biBwcmltYXJ5XCIgc3R5bGU9XCJmbGV4OjAgMCBhdXRvO3BhZGRpbmc6OHB4IDE2cHg7XCIgdHlwZT1cImJ1dHRvblwiPlx1RDgzRFx1RENGOCBcdTMwRDFcdTMwQjdcdTMwRTNcdTMwQzNcdTMwNjhcdTRGRERcdTVCNTg8L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIGJpbmRVSUV2ZW50cyhzZWxlY3RlZDogUmV0dXJuVHlwZTxSb29tU2NlbmVbJ2dldFNlbGVjdGVkSXRlbSddPiwgc2V0dGluZ3M6IFJldHVyblR5cGU8Um9vbVNjZW5lWydnZXRTZXR0aW5ncyddPik6IHZvaWQge1xuICAgIC8vIE1vZGUgYnV0dG9uc1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtbW9kZV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICBjb25zdCBtID0gYnRuLmRhdGFzZXQubW9kZSBhcyAnbW92ZScgfCAncGV0JyB8ICdmZWVkJztcbiAgICAgICAgdGhpcy5zY2VuZS5zZXRNb2RlKG0pO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdyb3VwLW1vdmUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNjZW5lLnVwZGF0ZVNldHRpbmdzKHsgZ3JvdXBNb3ZlQ2hhcmFjdGVyOiAhc2V0dGluZ3MuZ3JvdXBNb3ZlQ2hhcmFjdGVyIH0pO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1waG90by1tb2RlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2VuZS5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zY2VuZS5zZXRNb2RlKHRoaXMuc2NlbmUuZ2V0TW9kZSgpID09PSAncGhvdG8nID8gJ21vdmUnIDogJ3Bob3RvJyk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLnVwZGF0ZVNldHRpbmdzKHsgbXV0ZWQ6ICFzZXR0aW5ncy5tdXRlZCB9KTtcbiAgICAgIGlmICghc2V0dGluZ3MubXV0ZWQpIHtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoJ1x1OTdGM1x1NThGMFx1MzA5Mlx1MzBERlx1MzBFNVx1MzBGQ1x1MzBDOFx1MzA2Qlx1MzA1N1x1MzA3RVx1MzA1N1x1MzA1RicpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zY2VuZS5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLnNob3dUb2FzdCgnXHU5N0YzXHU1OEYwXHUzMDkyXHUzMEFBXHUzMEYzXHUzMDZCXHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGJyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRvZ2dsZS1kcmF3ZXInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmRyYXdlckNvbGxhcHNlZCA9ICF0aGlzLmRyYXdlckNvbGxhcHNlZDtcbiAgICAgIHRoaXMuc2NlbmUuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG5cbiAgICAvLyBUYWJzXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS10YWJdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYWN0aXZlVGFiID0gYnRuLmRhdGFzZXQudGFiIGFzIERyYXdlclRhYjtcbiAgICAgICAgdGhpcy5zY2VuZS5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBQYXJ0IGxheWVyIG1hbmFnZXIgY29udHJvbHNcbiAgICBjb25zdCBuZXdMYXllck5hbWVJbnB1dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCduZXctbGF5ZXItbmFtZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQgfCBudWxsO1xuICAgIGlmIChuZXdMYXllck5hbWVJbnB1dCkge1xuICAgICAgbmV3TGF5ZXJOYW1lSW5wdXQuYWRkRXZlbnRMaXN0ZW5lcignZm9jdXMnLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuaXNFZGl0aW5nVGV4dCA9IHRydWU7XG4gICAgICB9KTtcbiAgICAgIG5ld0xheWVyTmFtZUlucHV0LmFkZEV2ZW50TGlzdGVuZXIoJ2JsdXInLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuaXNFZGl0aW5nVGV4dCA9IGZhbHNlO1xuICAgICAgfSk7XG4gICAgICBuZXdMYXllck5hbWVJbnB1dC5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsICgpID0+IHtcbiAgICAgICAgdGhpcy5wZW5kaW5nTmV3TGF5ZXJOYW1lID0gbmV3TGF5ZXJOYW1lSW5wdXQudmFsdWU7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLXF1aWNrLWxheWVyLW5hbWVdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGJhc2UgPSBidG4uZGF0YXNldC5xdWlja0xheWVyTmFtZSE7XG4gICAgICAgIHRoaXMucGVuZGluZ05ld0xheWVyTmFtZSA9IGJhc2U7XG4gICAgICAgIGlmIChuZXdMYXllck5hbWVJbnB1dCkge1xuICAgICAgICAgIG5ld0xheWVyTmFtZUlucHV0LnZhbHVlID0gYmFzZTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnNjZW5lLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYWRkLXBhcnQtcG5nJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5wYXJ0TGF5ZXJBZGRNb2RlID0gJ3NpbmdsZSc7XG4gICAgICB0aGlzLnBhcnRMYXllckFkZElucHV0LmNsaWNrKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFkZC1wYXJ0LWJhdGNoJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5wYXJ0TGF5ZXJBZGRNb2RlID0gJ2JhdGNoJztcbiAgICAgIHRoaXMucGFydExheWVyQWRkSW5wdXQuY2xpY2soKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYWRkLXBhcnQtZW1wdHknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBhc3luYyAoKSA9PiB7XG4gICAgICBjb25zdCBuYW1lID0gKHRoaXMucGVuZGluZ05ld0xheWVyTmFtZSB8fCAnJykudHJpbSgpIHx8IGBcdTMwRDFcdTMwRkNcdTMwQzQke3RoaXMuc2NlbmUuZ2V0Q2hhcmFjdGVyTGF5ZXJzKCkubGVuZ3RoICsgMX1gO1xuICAgICAgdGhpcy5wZW5kaW5nTmV3TGF5ZXJOYW1lID0gJyc7XG4gICAgICBhd2FpdCB0aGlzLnNjZW5lLmFkZFBhcnRMYXllcihuYW1lKTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KGBcdTdBN0FcdTMwRUNcdTMwQTRcdTMwRTRcdTMwRkNcdTMwMEMke25hbWV9XHUzMDBEXHUzMDkyXHU4RkZEXHU1MkEwXHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGXHVGRjAxYCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLXNlbGVjdC1sYXllcl0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICB0aGlzLnNjZW5lLnNlbGVjdEl0ZW0oYnRuLmRhdGFzZXQuc2VsZWN0TGF5ZXIhKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1sYXllci12aXNdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHZpc2libGUgPSB0aGlzLnNjZW5lLnRvZ2dsZUl0ZW1WaXNpYmlsaXR5KGJ0bi5kYXRhc2V0LmxheWVyVmlzISk7XG4gICAgICAgIHRoaXMuc2hvd1RvYXN0KHZpc2libGUgPyAnXHUzMEVDXHUzMEE0XHUzMEU0XHUzMEZDXHUzMDkyXHU4ODY4XHU3OTNBXHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGJyA6ICdcdTMwRUNcdTMwQTRcdTMwRTRcdTMwRkNcdTMwOTJcdTk3NUVcdTg4NjhcdTc5M0FcdTMwNkJcdTMwNTdcdTMwN0VcdTMwNTdcdTMwNUYnKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1sYXllci11cF0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5zd2FwQ2hhcmFjdGVyTGF5ZXJPcmRlcihidG4uZGF0YXNldC5sYXllclVwISwgJ3VwJyk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtbGF5ZXItZG93bl0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5zd2FwQ2hhcmFjdGVyTGF5ZXJPcmRlcihidG4uZGF0YXNldC5sYXllckRvd24hLCAnZG93bicpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLWxheWVyLXBuZ10nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5wZW5kaW5nUmVwbGFjZUxheWVySWQgPSBidG4uZGF0YXNldC5sYXllclBuZyE7XG4gICAgICAgIHRoaXMucGFydExheWVyUmVwbGFjZUlucHV0LmNsaWNrKCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtbGF5ZXItcmVuYW1lXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBpZCA9IGJ0bi5kYXRhc2V0LmxheWVyUmVuYW1lITtcbiAgICAgICAgdGhpcy5lZGl0aW5nTGF5ZXJJZCA9IHRoaXMuZWRpdGluZ0xheWVySWQgPT09IGlkID8gbnVsbCA6IGlkO1xuICAgICAgICB0aGlzLnNjZW5lLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIGlmICh0aGlzLmVkaXRpbmdMYXllcklkID09PSBpZCkge1xuICAgICAgICAgIGNvbnN0IGlucCA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yPEhUTUxJbnB1dEVsZW1lbnQ+KGBbZGF0YS1yZW5hbWUtaW5wdXQ9XCIke2lkfVwiXWApO1xuICAgICAgICAgIGlucD8uZm9jdXMoKTtcbiAgICAgICAgICBpbnA/LnNlbGVjdCgpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxJbnB1dEVsZW1lbnQ+KCdbZGF0YS1yZW5hbWUtaW5wdXRdJykuZm9yRWFjaCgoaW5wKSA9PiB7XG4gICAgICBjb25zdCBpZCA9IGlucC5kYXRhc2V0LnJlbmFtZUlucHV0ITtcbiAgICAgIGxldCBjb21taXR0ZWQgPSBmYWxzZTtcbiAgICAgIGNvbnN0IGNvbW1pdCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGNvbW1pdHRlZCkgcmV0dXJuO1xuICAgICAgICBjb21taXR0ZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLmlzRWRpdGluZ1RleHQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5lZGl0aW5nTGF5ZXJJZCA9IG51bGw7XG4gICAgICAgIHRoaXMuc2NlbmUucmVuYW1lSXRlbShpZCwgaW5wLnZhbHVlKTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH07XG4gICAgICBpbnAuYWRkRXZlbnRMaXN0ZW5lcignZm9jdXMnLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuaXNFZGl0aW5nVGV4dCA9IHRydWU7XG4gICAgICB9KTtcbiAgICAgIGlucC5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgICAgaWYgKGUua2V5ID09PSAnRW50ZXInKSB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIGNvbW1pdCgpO1xuICAgICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgICAgIGNvbW1pdHRlZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy5pc0VkaXRpbmdUZXh0ID0gZmFsc2U7XG4gICAgICAgICAgdGhpcy5lZGl0aW5nTGF5ZXJJZCA9IG51bGw7XG4gICAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICBpbnAuYWRkRXZlbnRMaXN0ZW5lcignYmx1cicsIGNvbW1pdCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLWxheWVyLWFkanVzdF0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hY3RpdmVUYWIgPSAnbW90aW9uJztcbiAgICAgICAgdGhpcy5zY2VuZS5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICB0aGlzLnNjZW5lLnNlbGVjdEl0ZW0oYnRuLmRhdGFzZXQubGF5ZXJBZGp1c3QhKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1sYXllci1kZWxdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2NlbmUuZGVsZXRlSXRlbShidG4uZGF0YXNldC5sYXllckRlbCEpO1xuICAgICAgICB0aGlzLnNob3dUb2FzdCgnXHUzMEVDXHUzMEE0XHUzMEU0XHUzMEZDXHUzMDkyXHU1MjRBXHU5NjY0XHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGJyk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIEVtb3Rpb24gZXhwcmVzc2lvbiBQTkcgbGF5ZXIgY29udHJvbHMgJiB3YWxrIHRvZ2dsZVxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtdG9nZ2xlLXdhbGtdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IG5vd1dhbGtpbmcgPSB0aGlzLnNjZW5lLnRvZ2dsZUNoYXJhY3RlcldhbmRlcigpO1xuICAgICAgICB0aGlzLnNob3dUb2FzdChub3dXYWxraW5nID8gJ1x1MzA0QVx1MzA1NVx1MzA5M1x1MzA3RFx1RkYwOFx1ODFFQVx1NTJENVx1NkI2OVx1MzA0RFx1RkYwOVx1MzA5Mlx1OTU4Qlx1NTlDQlx1MzA1N1x1MzA3RVx1MzA1N1x1MzA1Rlx1RkYwMScgOiAnXHUzMDRBXHUzMDU1XHUzMDkzXHUzMDdEXHUzMDkyXHUzMDRBXHU0RjExXHUzMDdGXHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGJyk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtdXBsb2FkLWV4cHJdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMucGVuZGluZ0V4cHJlc3Npb25TbG90ID0gYnRuLmRhdGFzZXQudXBsb2FkRXhwciBhcyBFeHByZXNzaW9uVHlwZTtcbiAgICAgICAgdGhpcy5mYWNlRXhwcmVzc2lvbklucHV0LmNsaWNrKCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtcHJldmlldy1leHByXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBleHByID0gYnRuLmRhdGFzZXQucHJldmlld0V4cHIgYXMgRXhwcmVzc2lvblR5cGU7XG4gICAgICAgIHRoaXMuc2NlbmUuYXVkaW8ucGxheVNmeCgnc3dhcCcpO1xuICAgICAgICB0aGlzLnNjZW5lLnRyaWdnZXJFeHByZXNzaW9uUHJldmlldyhleHByLCAxLjgpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLWNsZWFyLWV4cHJdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGV4cHIgPSBidG4uZGF0YXNldC5jbGVhckV4cHIgYXMgRXhwcmVzc2lvblR5cGU7XG4gICAgICAgIHRoaXMuc2NlbmUuY2xlYXJGYWNlRXhwcmVzc2lvbihleHByKTtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoJ1x1NjExRlx1NjBDNVx1NURFRVx1NTIwNlBOR1x1MzA5Mlx1NTkxNlx1MzA1N1x1MzA3RVx1MzA1N1x1MzA1RicpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFkanVzdC1mYWNlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgZmFjZUl0ZW0gPSB0aGlzLnNjZW5lLmdldEZhY2VMYXllckl0ZW0oKTtcbiAgICAgIGlmIChmYWNlSXRlbSkge1xuICAgICAgICB0aGlzLmFjdGl2ZVRhYiA9ICdtb3Rpb24nO1xuICAgICAgICB0aGlzLnNjZW5lLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMuc2NlbmUuc2VsZWN0SXRlbShmYWNlSXRlbS5pZCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBTd2FwIGNoYXJhY3RlciBwYXJ0cyAoZXllcywgaGFpciwgYm9keSlcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLXN3YXAtc2xvdF0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3Qgc2xvdCA9IGJ0bi5kYXRhc2V0LnN3YXBTbG90IGFzIFBhcnRTbG90O1xuICAgICAgICBjb25zdCBrZXkgPSBidG4uZGF0YXNldC5wcmVzZXRLZXkhO1xuICAgICAgICBjb25zdCBwcmVzZXQgPSBbLi4uRVlFU19QUkVTRVRTLCAuLi5IQUlSX1BSRVNFVFMsIC4uLkJPRFlfUFJFU0VUU10uZmluZCgocCkgPT4gcC5rZXkgPT09IGtleSk7XG4gICAgICAgIGlmIChwcmVzZXQpIHRoaXMuc2NlbmUuc3dhcENoYXJhY3RlclNsb3Qoc2xvdCwgcHJlc2V0KTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gQWRkIHByZXNldCBpdGVtc1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtYWRkLXByZXNldF0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3Qga2V5ID0gYnRuLmRhdGFzZXQuYWRkUHJlc2V0ITtcbiAgICAgICAgY29uc3QgcHJlc2V0ID0gWy4uLkFDQ0VTU09SWV9QUkVTRVRTLCAuLi5GVVJOSVRVUkVfUFJFU0VUUywgLi4uRk9PRF9QUkVTRVRTXS5maW5kKChwKSA9PiBwLmtleSA9PT0ga2V5KTtcbiAgICAgICAgaWYgKHByZXNldCkge1xuICAgICAgICAgIHRoaXMuc2NlbmUuYWRkUHJlc2V0SXRlbShwcmVzZXQpO1xuICAgICAgICAgIHRoaXMuc2hvd1RvYXN0KGBcdTMwMEMke3ByZXNldC5sYWJlbH1cdTMwMERcdTMwOTJcdThGRkRcdTUyQTBcdTMwNTdcdTMwN0VcdTMwNTdcdTMwNUZcdUZGMDFgKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBDdXN0b20gdXBsb2FkIHNsb3QgKyB0cmlnZ2VyXG4gICAgY29uc3Qgc2xvdFNlbGVjdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1cGxvYWQtc2xvdC1zZWxlY3QnKSBhcyBIVE1MU2VsZWN0RWxlbWVudCB8IG51bGw7XG4gICAgc2xvdFNlbGVjdD8uYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKCkgPT4ge1xuICAgICAgdGhpcy5jdXN0b21VcGxvYWRTbG90ID0gc2xvdFNlbGVjdC52YWx1ZSBhcyBQYXJ0U2xvdDtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXVwbG9hZC1wYXJ0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jdXN0b21QYXJ0SW5wdXQuY2xpY2soKTtcbiAgICB9KTtcblxuICAgIC8vIFdhbGxwYXBlciAmIGZsb29yIHByZXNldHNcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLXdhbGwta2V5XScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB2b2lkIHRoaXMuc2NlbmUuc2V0V2FsbHBhcGVyKGJ0bi5kYXRhc2V0LndhbGxLZXkhKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtZmxvb3Ita2V5XScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB2b2lkIHRoaXMuc2NlbmUuc2V0Rmxvb3IoYnRuLmRhdGFzZXQuZmxvb3JLZXkhKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdXBsb2FkLXdhbGwnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmN1c3RvbVdhbGxJbnB1dC5jbGljaygpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdXBsb2FkLWZsb29yJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jdXN0b21GbG9vcklucHV0LmNsaWNrKCk7XG4gICAgfSk7XG5cbiAgICAvLyBRdWljayBwYXJ0IHNlbGVjdGlvbiBjaGlwcyBpbiBtb3Rpb24gdGFiXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1zZWxlY3QtaXRlbV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICB0aGlzLnNjZW5lLnNlbGVjdEl0ZW0oYnRuLmRhdGFzZXQuc2VsZWN0SXRlbSEpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBNb3Rpb24gJiBsYXllciBjb250cm9sc1xuICAgIGlmIChzZWxlY3RlZCkge1xuICAgICAgY29uc3QgcmVuYW1lSW5wdXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5wdXQtc2VsZWN0ZWQtcmVuYW1lJykgYXMgSFRNTElucHV0RWxlbWVudCB8IG51bGw7XG4gICAgICBpZiAocmVuYW1lSW5wdXQpIHtcbiAgICAgICAgcmVuYW1lSW5wdXQuYWRkRXZlbnRMaXN0ZW5lcignZm9jdXMnLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5pc0VkaXRpbmdUZXh0ID0gdHJ1ZTtcbiAgICAgICAgfSk7XG4gICAgICAgIHJlbmFtZUlucHV0LmFkZEV2ZW50TGlzdGVuZXIoJ2JsdXInLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5pc0VkaXRpbmdUZXh0ID0gZmFsc2U7XG4gICAgICAgICAgaWYgKHJlbmFtZUlucHV0LnZhbHVlLnRyaW0oKSAmJiByZW5hbWVJbnB1dC52YWx1ZS50cmltKCkgIT09IHNlbGVjdGVkLmxhYmVsKSB7XG4gICAgICAgICAgICB0aGlzLnNjZW5lLnJlbmFtZUl0ZW0oc2VsZWN0ZWQuaWQsIHJlbmFtZUlucHV0LnZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICByZW5hbWVJbnB1dC5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgICAgICBpZiAoZS5rZXkgPT09ICdFbnRlcicpIHtcbiAgICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIHJlbmFtZUlucHV0LmJsdXIoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgfVxuXG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRvZ2dsZS12aXNpYmlsaXR5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCB2aXNpYmxlID0gdGhpcy5zY2VuZS50b2dnbGVJdGVtVmlzaWJpbGl0eShzZWxlY3RlZC5pZCk7XG4gICAgICAgIHRoaXMuc2hvd1RvYXN0KHZpc2libGUgPyAnXHU4ODY4XHU3OTNBXHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGJyA6ICdcdTk3NUVcdTg4NjhcdTc5M0FcdTMwNkJcdTMwNTdcdTMwN0VcdTMwNTdcdTMwNUYnKTtcbiAgICAgIH0pO1xuXG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxheWVyLXVwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNjZW5lLm1vdmVJdGVtTGF5ZXIoc2VsZWN0ZWQuaWQsICd1cCcpO1xuICAgICAgfSk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxheWVyLWRvd24nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2NlbmUubW92ZUl0ZW1MYXllcihzZWxlY3RlZC5pZCwgJ2Rvd24nKTtcbiAgICAgIH0pO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1mbGlwLXgnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2NlbmUuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5zY2VuZS5mbGlwQ2hhcmFjdGVyR3JvdXAoc2VsZWN0ZWQuaWQpO1xuICAgICAgfSk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRvZ2dsZS1ncm91cCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICB0aGlzLnNjZW5lLnVwZGF0ZUl0ZW0oc2VsZWN0ZWQuaWQsIHtcbiAgICAgICAgICBncm91cFRhZzogc2VsZWN0ZWQuZ3JvdXBUYWcgPT09ICdjaGFyYWN0ZXInID8gdW5kZWZpbmVkIDogJ2NoYXJhY3RlcicsXG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRlbGV0ZS1pdGVtJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNjZW5lLmRlbGV0ZUl0ZW0oc2VsZWN0ZWQuaWQpO1xuICAgICAgICB0aGlzLnNob3dUb2FzdCgnXHUzMEQxXHUzMEZDXHUzMEM0XHUzMDkyXHU1MjRBXHU5NjY0XHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGJyk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1udWRnZV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIGNvbnN0IFtkeFN0ciwgZHlTdHJdID0gKGJ0bi5kYXRhc2V0Lm51ZGdlIHx8ICcwLDAnKS5zcGxpdCgnLCcpO1xuICAgICAgICAgIHRoaXMuc2NlbmUuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLnNjZW5lLm51ZGdlSXRlbShzZWxlY3RlZC5pZCwgTnVtYmVyKGR4U3RyKSwgTnVtYmVyKGR5U3RyKSk7XG4gICAgICAgIH0pO1xuICAgICAgfSk7XG5cbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYWxpZ24tYW5jaG9yJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNjZW5lLmFsaWduUGFydFRvQW5jaG9yKHNlbGVjdGVkLmlkKTtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoJ1x1NTdGQVx1NkU5Nlx1MzBEMVx1MzBGQ1x1MzBDNFx1MzA2RVx1NEY0RFx1N0Y2RVx1MzA2Qlx1NjNDM1x1MzA0OFx1MzA3RVx1MzA1N1x1MzA1RicpO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IHNjYWxlU2xpZGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NsaWRlci1zY2FsZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQgfCBudWxsO1xuICAgICAgc2NhbGVTbGlkZXI/LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgICB0aGlzLmlzQWRqdXN0aW5nU2xpZGVyID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgdmFsID0gTnVtYmVyKHNjYWxlU2xpZGVyLnZhbHVlKTtcbiAgICAgICAgY29uc3QgbGJsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xhYmVsLXNjYWxlLXZhbCcpO1xuICAgICAgICBpZiAobGJsKSBsYmwudGV4dENvbnRlbnQgPSBgJHtNYXRoLnJvdW5kKHZhbCAqIDEwMCl9JWA7XG4gICAgICAgIHRoaXMuc2NlbmUuc2NhbGVJdGVtV2l0aEdyb3VwKHNlbGVjdGVkLmlkLCB2YWwpO1xuICAgICAgfSk7XG4gICAgICBzY2FsZVNsaWRlcj8uYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmlzQWRqdXN0aW5nU2xpZGVyID0gZmFsc2U7XG4gICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICB9KTtcblxuICAgICAgY29uc3QgZ3JvdXBTY2FsZVNsaWRlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzbGlkZXItZ3JvdXAtc2NhbGUnKSBhcyBIVE1MSW5wdXRFbGVtZW50IHwgbnVsbDtcbiAgICAgIGdyb3VwU2NhbGVTbGlkZXI/LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgICB0aGlzLmlzQWRqdXN0aW5nU2xpZGVyID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgdmFsID0gTnVtYmVyKGdyb3VwU2NhbGVTbGlkZXIudmFsdWUpO1xuICAgICAgICBjb25zdCBsYmwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGFiZWwtZ3JvdXAtc2NhbGUtdmFsJyk7XG4gICAgICAgIGlmIChsYmwpIGxibC50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQodmFsICogMTAwKX0lYDtcbiAgICAgICAgdGhpcy5zY2VuZS5zY2FsZUNoYXJhY3Rlckdyb3VwKHZhbCk7XG4gICAgICB9KTtcbiAgICAgIGdyb3VwU2NhbGVTbGlkZXI/LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsICgpID0+IHtcbiAgICAgICAgdGhpcy5pc0FkanVzdGluZ1NsaWRlciA9IGZhbHNlO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IG1vdGlvblNlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWxlY3QtbW90aW9uLXR5cGUnKSBhcyBIVE1MU2VsZWN0RWxlbWVudCB8IG51bGw7XG4gICAgICBtb3Rpb25TZWw/LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS51cGRhdGVJdGVtKHNlbGVjdGVkLmlkLCB7XG4gICAgICAgICAgbW90aW9uOiB7IC4uLnNlbGVjdGVkLm1vdGlvbiwgdHlwZTogbW90aW9uU2VsLnZhbHVlIGFzIE1vdGlvblR5cGUgfSxcbiAgICAgICAgfSk7XG4gICAgICB9KTtcblxuICAgICAgY29uc3Qgc3BlZWRTbGlkZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2xpZGVyLW1vdGlvbi1zcGVlZCcpIGFzIEhUTUxJbnB1dEVsZW1lbnQgfCBudWxsO1xuICAgICAgc3BlZWRTbGlkZXI/LmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JywgKCkgPT4ge1xuICAgICAgICB0aGlzLmlzQWRqdXN0aW5nU2xpZGVyID0gdHJ1ZTtcbiAgICAgICAgY29uc3QgdmFsID0gTnVtYmVyKHNwZWVkU2xpZGVyLnZhbHVlKTtcbiAgICAgICAgY29uc3QgbGJsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xhYmVsLXNwZWVkLXZhbCcpO1xuICAgICAgICBpZiAobGJsKSBsYmwudGV4dENvbnRlbnQgPSBgJHt2YWwudG9GaXhlZCgxKX14YDtcbiAgICAgICAgdGhpcy5zY2VuZS51cGRhdGVJdGVtKHNlbGVjdGVkLmlkLCB7XG4gICAgICAgICAgbW90aW9uOiB7IC4uLnNlbGVjdGVkLm1vdGlvbiwgc3BlZWQ6IHZhbCB9LFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgc3BlZWRTbGlkZXI/LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsICgpID0+IHtcbiAgICAgICAgdGhpcy5pc0FkanVzdGluZ1NsaWRlciA9IGZhbHNlO1xuICAgICAgICB0aGlzLnJlbmRlcigpO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IHJhbmdlU2xpZGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NsaWRlci1tb3Rpb24tcmFuZ2UnKSBhcyBIVE1MSW5wdXRFbGVtZW50IHwgbnVsbDtcbiAgICAgIHJhbmdlU2xpZGVyPy5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsICgpID0+IHtcbiAgICAgICAgdGhpcy5pc0FkanVzdGluZ1NsaWRlciA9IHRydWU7XG4gICAgICAgIGNvbnN0IHZhbCA9IE51bWJlcihyYW5nZVNsaWRlci52YWx1ZSk7XG4gICAgICAgIGNvbnN0IGxibCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYWJlbC1yYW5nZS12YWwnKTtcbiAgICAgICAgaWYgKGxibCkgbGJsLnRleHRDb250ZW50ID0gYCR7dmFsfWA7XG4gICAgICAgIHRoaXMuc2NlbmUudXBkYXRlSXRlbShzZWxlY3RlZC5pZCwge1xuICAgICAgICAgIG1vdGlvbjogeyAuLi5zZWxlY3RlZC5tb3Rpb24sIHJhbmdlOiB2YWwgfSxcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICAgIHJhbmdlU2xpZGVyPy5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuaXNBZGp1c3RpbmdTbGlkZXIgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIENhcmUgdG9nZ2xlcyAmIFNhdmUvTG9hZFxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2dnbGUtZ2xvYmFsLXBldCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2NlbmUuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2NlbmUudXBkYXRlU2V0dGluZ3MoeyBnbG9iYWxQZXRFbmFibGVkOiAhc2V0dGluZ3MuZ2xvYmFsUGV0RW5hYmxlZCB9KTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9nZ2xlLWdsb2JhbC1mZWVkJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2VuZS5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zY2VuZS51cGRhdGVTZXR0aW5ncyh7IGdsb2JhbEZlZWRFbmFibGVkOiAhc2V0dGluZ3MuZ2xvYmFsRmVlZEVuYWJsZWQgfSk7XG4gICAgfSk7XG5cbiAgICBpZiAoc2VsZWN0ZWQpIHtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2dnbGUtaXRlbS1wZXQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2NlbmUuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5zY2VuZS51cGRhdGVJdGVtKHNlbGVjdGVkLmlkLCB7XG4gICAgICAgICAgY2FyZTogeyAuLi5zZWxlY3RlZC5jYXJlLCBwZXR0YWJsZTogIXNlbGVjdGVkLmNhcmUucGV0dGFibGUgfSxcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2dnbGUtaXRlbS1mZWVkYWJsZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICB0aGlzLnNjZW5lLnVwZGF0ZUl0ZW0oc2VsZWN0ZWQuaWQsIHtcbiAgICAgICAgICBjYXJlOiB7IC4uLnNlbGVjdGVkLmNhcmUsIGZlZWRhYmxlOiAhc2VsZWN0ZWQuY2FyZS5mZWVkYWJsZSB9LFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvZ2dsZS1pdGVtLWZvb2QnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2NlbmUuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5zY2VuZS51cGRhdGVJdGVtKHNlbGVjdGVkLmlkLCB7XG4gICAgICAgICAgY2FyZTogeyAuLi5zZWxlY3RlZC5jYXJlLCBpc0Zvb2Q6ICFzZWxlY3RlZC5jYXJlLmlzRm9vZCB9LFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGNvbnN0IGV4cG9ydEZpbGVuYW1lSW5wdXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5wdXQtZXhwb3J0LWZpbGVuYW1lJykgYXMgSFRNTElucHV0RWxlbWVudCB8IG51bGw7XG4gICAgaWYgKGV4cG9ydEZpbGVuYW1lSW5wdXQpIHtcbiAgICAgIGV4cG9ydEZpbGVuYW1lSW5wdXQuYWRkRXZlbnRMaXN0ZW5lcignZm9jdXMnLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuaXNFZGl0aW5nVGV4dCA9IHRydWU7XG4gICAgICB9KTtcbiAgICAgIGV4cG9ydEZpbGVuYW1lSW5wdXQuYWRkRXZlbnRMaXN0ZW5lcignYmx1cicsICgpID0+IHtcbiAgICAgICAgdGhpcy5pc0VkaXRpbmdUZXh0ID0gZmFsc2U7XG4gICAgICB9KTtcbiAgICAgIGV4cG9ydEZpbGVuYW1lSW5wdXQuYWRkRXZlbnRMaXN0ZW5lcignaW5wdXQnLCAoKSA9PiB7XG4gICAgICAgIHRoaXMucGVuZGluZ0V4cG9ydEZpbGVuYW1lID0gZXhwb3J0RmlsZW5hbWVJbnB1dC52YWx1ZTtcbiAgICAgICAgY29uc3QgcHJldmlld0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V4cG9ydC1maWxlbmFtZS1wcmV2aWV3Jyk7XG4gICAgICAgIGlmIChwcmV2aWV3RWwpIHtcbiAgICAgICAgICBwcmV2aWV3RWwudGV4dENvbnRlbnQgPSBmb3JtYXRQZzJ2RmlsZW5hbWUodGhpcy5wZW5kaW5nRXhwb3J0RmlsZW5hbWUpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIGV4cG9ydEZpbGVuYW1lSW5wdXQuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICAgIGlmIChlLmtleSA9PT0gJ0VudGVyJykge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICBleHBvcnRGaWxlbmFtZUlucHV0LmJsdXIoKTtcbiAgICAgICAgICB0aGlzLmV4cG9ydFBnMnYoKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1leHBvcnQtcGcydicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZXhwb3J0UGcydigpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWltcG9ydC1wZzJ2Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5wZzJ2SW1wb3J0SW5wdXQuY2xpY2soKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IGZhbGxiYWNrTGluayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwZzJ2LWZhbGxiYWNrLWRvd25sb2FkJykgYXMgSFRNTEFuY2hvckVsZW1lbnQgfCBudWxsO1xuICAgIGlmIChmYWxsYmFja0xpbmspIHtcbiAgICAgIGNvbnN0IHByZXBhcmVGYWxsYmFja0hyZWYgPSAoKSA9PiB7XG4gICAgICAgIGlmICghdGhpcy5sYXN0RXhwb3J0KSByZXR1cm47XG4gICAgICAgIGNvbnN0IHVzZURhdGFVcmwgPSAhdGhpcy5sYXN0RXhwb3J0LmJsb2JVcmwgfHwgdGhpcy5sYXN0RXhwb3J0Lmpzb24ubGVuZ3RoIDw9IDRfMDAwXzAwMDtcbiAgICAgICAgZmFsbGJhY2tMaW5rLmhyZWYgPSB1c2VEYXRhVXJsXG4gICAgICAgICAgPyB0aGlzLmJ1aWxkUGcydkRhdGFVcmwodGhpcy5sYXN0RXhwb3J0Lmpzb24pXG4gICAgICAgICAgOiB0aGlzLmxhc3RFeHBvcnQuYmxvYlVybCE7XG4gICAgICAgIGZhbGxiYWNrTGluay5kb3dubG9hZCA9IHRoaXMubGFzdEV4cG9ydC5maWxlbmFtZTtcbiAgICAgIH07XG4gICAgICBmYWxsYmFja0xpbmsuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBwcmVwYXJlRmFsbGJhY2tIcmVmKTtcbiAgICAgIGZhbGxiYWNrTGluay5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgcHJlcGFyZUZhbGxiYWNrSHJlZigpO1xuICAgICAgICBpZiAodGhpcy5sYXN0RXhwb3J0KSB7XG4gICAgICAgICAgdGhpcy5zY2VuZS5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMuc2hvd1RvYXN0KGBcdTMwMEMke3RoaXMubGFzdEV4cG9ydC5maWxlbmFtZX1cdTMwMERcdTMwNkVcdTRGRERcdTVCNThcdTMwOTJcdTk1OEJcdTU5Q0JcdTMwNTdcdTMwN0VcdTMwNTdcdTMwNUZgKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zaGFyZS1wZzJ2Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgYXN5bmMgKCkgPT4ge1xuICAgICAgaWYgKCF0aGlzLmxhc3RFeHBvcnQgfHwgdHlwZW9mIG5hdmlnYXRvci5zaGFyZSAhPT0gJ2Z1bmN0aW9uJyB8fCB0eXBlb2YgRmlsZSA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgZmlsZSA9IG5ldyBGaWxlKFt0aGlzLmxhc3RFeHBvcnQuanNvbl0sIHRoaXMubGFzdEV4cG9ydC5maWxlbmFtZSwge1xuICAgICAgICAgIHR5cGU6ICdhcHBsaWNhdGlvbi9vY3RldC1zdHJlYW0nLFxuICAgICAgICB9KTtcbiAgICAgICAgYXdhaXQgbmF2aWdhdG9yLnNoYXJlKHtcbiAgICAgICAgICBmaWxlczogW2ZpbGVdLFxuICAgICAgICAgIHRpdGxlOiB0aGlzLmxhc3RFeHBvcnQuZmlsZW5hbWUsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnNob3dUb2FzdChgXHUzMDBDJHt0aGlzLmxhc3RFeHBvcnQuZmlsZW5hbWV9XHUzMDBEXHUzMDkyXHU1MTcxXHU2NzA5XHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGXHVGRjAxYCk7XG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgaWYgKChlcnIgYXMgeyBuYW1lPzogc3RyaW5nIH0pPy5uYW1lICE9PSAnQWJvcnRFcnJvcicpIHtcbiAgICAgICAgICB0aGlzLnNob3dUb2FzdCgnXHU1MTcxXHU2NzA5XHUzMDkyXHU5NThCXHUzMDUxXHUzMDdFXHUzMDVCXHUzMDkzXHUzMDY3XHUzMDU3XHUzMDVGXHUzMDAyXHUzMDBDXHU2MjRCXHU1MkQ1XHUzMDY3XHU0RkREXHU1QjU4XHUzMDBEXHUzMDkyXHUzMDRBXHU4QTY2XHUzMDU3XHUzMDRGXHUzMDYwXHUzMDU1XHUzMDQ0Jyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tb3Blbi1wZzJ2Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKCF0aGlzLmxhc3RFeHBvcnQpIHJldHVybjtcbiAgICAgIHRoaXMuc2NlbmUuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIGNvbnN0IHRhcmdldFVybCA9IHRoaXMubGFzdEV4cG9ydC5ibG9iVXJsID8/IHRoaXMuYnVpbGRQZzJ2RGF0YVVybCh0aGlzLmxhc3RFeHBvcnQuanNvbiwgJ3RleHQvcGxhaW4nKTtcbiAgICAgIGNvbnN0IG9wZW5lZCA9IHdpbmRvdy5vcGVuKHRhcmdldFVybCwgJ19ibGFuaycsICdub29wZW5lcicpO1xuICAgICAgaWYgKCFvcGVuZWQpIHtcbiAgICAgICAgdGhpcy5zaG93VG9hc3QoJ1x1MzBERFx1MzBDM1x1MzBEN1x1MzBBMlx1MzBDM1x1MzBEN1x1MzA0Q1x1MzBENlx1MzBFRFx1MzBDM1x1MzBBRlx1MzA1NVx1MzA4Q1x1MzA3RVx1MzA1N1x1MzA1Rlx1MzAwMlx1MzAwQ1x1NjI0Qlx1NTJENVx1MzA2N1x1NEZERFx1NUI1OFx1MzAwRFx1MzA0Qlx1MzAwQ1x1MzBCM1x1MzBENFx1MzBGQ1x1MzAwRFx1MzA5Mlx1MzA0QVx1OEE2Nlx1MzA1N1x1MzA0Rlx1MzA2MFx1MzA1NVx1MzA0NCcpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jb3B5LXBnMnYnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBhc3luYyAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMubGFzdEV4cG9ydCkgcmV0dXJuO1xuICAgICAgY29uc3Qgb2sgPSBhd2FpdCB0aGlzLmNvcHlUZXh0VG9DbGlwYm9hcmQodGhpcy5sYXN0RXhwb3J0Lmpzb24pO1xuICAgICAgdGhpcy5zY2VuZS5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zaG93VG9hc3QoXG4gICAgICAgIG9rXG4gICAgICAgICAgPyBgXHUzMDBDJHt0aGlzLmxhc3RFeHBvcnQuZmlsZW5hbWV9XHUzMDBEXHUzMDZFXHUzMEM3XHUzMEZDXHUzMEJGXHUzMDkyXHUzMEIzXHUzMEQ0XHUzMEZDXHUzMDU3XHUzMDdFXHUzMDU3XHUzMDVGXHVGRjAxYFxuICAgICAgICAgIDogJ1x1MzBCM1x1MzBENFx1MzBGQ1x1MzA2Qlx1NTkzMVx1NjU1N1x1MzA1N1x1MzA3RVx1MzA1N1x1MzA1RidcbiAgICAgICk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc2V0LXJvb20nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnBnMnZGZWVkYmFjayA9IG51bGw7XG4gICAgICB0aGlzLnJldm9rZUxhc3RFeHBvcnRVcmwoKTtcbiAgICAgIHRoaXMubGFzdEV4cG9ydCA9IG51bGw7XG4gICAgICB2b2lkIHRoaXMuc2NlbmUucmVzZXRUb0RlZmF1bHQoKTtcbiAgICAgIHRoaXMuc2hvd1RvYXN0KCdcdTMwNEFcdTkwRThcdTVDNEJcdTMwOTJcdTUyMURcdTY3MUZcdTUzMTZcdTMwNTdcdTMwN0VcdTMwNTdcdTMwNUYnKTtcbiAgICB9KTtcblxuICAgIC8vIFBob3RvIG1vZGUgY29udHJvbHNcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MRWxlbWVudD4oJ1tkYXRhLXBob3RvLWV4cHJdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHZhbCA9IGJ0bi5kYXRhc2V0LnBob3RvRXhwciE7XG4gICAgICAgIHRoaXMuc2NlbmUuc2V0UGhvdG9FeHByZXNzaW9uKHZhbCA9PT0gJ2F1dG8nID8gbnVsbCA6ICh2YWwgYXMgRXhwcmVzc2lvblR5cGUpKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtcGhvdG8tZXllc10nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgcHJlc2V0ID0gRVlFU19QUkVTRVRTLmZpbmQoKHApID0+IHAua2V5ID09PSBidG4uZGF0YXNldC5waG90b0V5ZXMpO1xuICAgICAgICBpZiAocHJlc2V0KSB0aGlzLnNjZW5lLnN3YXBDaGFyYWN0ZXJTbG90KCdleWVzJywgcHJlc2V0KTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGhvdG8tZmxpcCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IGFuY2hvciA9IHRoaXMuc2NlbmUuZ2V0Q2hhcmFjdGVyQW5jaG9ySXRlbSgpO1xuICAgICAgaWYgKGFuY2hvcikge1xuICAgICAgICB0aGlzLnNjZW5lLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMuc2NlbmUuZmxpcENoYXJhY3Rlckdyb3VwKGFuY2hvci5pZCk7XG4gICAgICB9XG4gICAgfSk7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1waG90by1mcmFtZV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5zZXRQaG90b0ZyYW1lKGJ0bi5kYXRhc2V0LnBob3RvRnJhbWUgYXMgUGhvdG9GcmFtZVR5cGUpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCdbZGF0YS1hZGQtc3RpY2tlcl0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5hZGRTdGlja2VyKGJ0bi5kYXRhc2V0LmFkZFN0aWNrZXIhKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xlYXItc3RpY2tlcnMnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLmNsZWFyU3RpY2tlcnMoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRha2UtcGhvdG8nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB2b2lkIHRoaXMub3BlblBob3RvU25hcHNob3QoKTtcbiAgICB9KTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUIsTUFBQUEsaUJBQW1COzs7QUNBbkIsTUFBTSxpQkFBaUIsb0JBQUksSUFBb0I7QUFFeEMsTUFBTSxjQUFjO0FBRTNCLGlCQUFzQixlQUFrQixjQUE2QjtBQUNuRSxVQUFNLFVBQVUsT0FBTyxZQUFZO0FBQ25DLFFBQUksU0FBUztBQUNYLFVBQUk7QUFDRixjQUFNLE1BQU0sTUFBTSxRQUFRLEtBQUs7QUFBQSxVQUM3QixRQUFRLElBQU8sYUFBYSxZQUFZO0FBQUEsVUFDeEMsSUFBSSxRQUFjLENBQUMsWUFBWSxXQUFXLE1BQU0sUUFBUSxJQUFJLEdBQUcsR0FBRyxDQUFDO0FBQUEsUUFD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O0FBQUEsUUFDdkIsVUFBVSxTQUFTO0FBQUEsTUFDckI7QUFBQSxJQUNGO0FBRUEsVUFBTSxzQkFBc0IsTUFBTTtBQUNoQyxhQUFPLE9BQU87QUFBQSxRQUNaLElBQUksUUFBUTtBQUNWLGlCQUFPLGVBQWU7QUFBQSxRQUN4QjtBQUFBLFFBQ0EsS0FBSyxDQUFDLFlBQW9CO0FBQ3hCLG9CQUFVLFdBQVcsT0FBTztBQUFBLFFBQzlCO0FBQUEsUUFDQSxPQUFPLE1BQU07QUFDWCxlQUFLLE1BQU0sTUFBTSxXQUFXO0FBQUEsUUFDOUI7QUFBQSxRQUNBLFFBQVEsTUFBTTtBQUNaLGVBQUssTUFBTSxPQUFPLFdBQVc7QUFBQSxRQUMvQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsd0JBQW9CO0FBRXBCLGNBQVUsUUFBUSxZQUFZO0FBQzVCLGNBQVEsSUFBSSxNQUFNLFNBQVM7QUFHM0IsWUFBTSxRQUFRLE1BQU0sZUFBb0MsSUFBSTtBQUM1RCxVQUFJLFNBQVMsTUFBTSxRQUFRLE1BQU0sS0FBSyxLQUFLLE1BQU0sTUFBTSxTQUFTLEdBQUc7QUFDakUsY0FBTSxVQUFVLGFBQWEsT0FBTyxJQUFJO0FBQUEsTUFDMUM7QUFFQSxnQkFBVSxjQUFjLE1BQU07QUFDNUIsNEJBQW9CO0FBQ3BCLGNBQU0sV0FBVyxVQUFVLFlBQVk7QUFDdkMsWUFBSSxLQUFLLFVBQVUsUUFBUSxFQUFFLFNBQVMsTUFBTztBQUMzQyxlQUFLLFVBQVUsUUFBUTtBQUFBLFFBQ3pCO0FBQUEsTUFDRixDQUFDO0FBRUQsdUJBQWlCLE1BQU07QUFDckIsY0FBTSxXQUFXLFVBQVUsWUFBWTtBQUN2QyxlQUFPLEtBQUssVUFBVSxRQUFRLEVBQUUsU0FBUyxPQUFRLFdBQVc7QUFBQSxNQUM5RCxDQUFDO0FBRUQsMEJBQW9CO0FBQUEsSUFDdEIsQ0FBQztBQUdELFVBQU0sZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUM1RCxVQUFNLFlBQVksU0FBUyxlQUFlLFlBQVk7QUFDdEQsY0FBVSxNQUFNLFVBQVU7QUFDMUIsVUFBTSxXQUFXLFNBQVMsZUFBZSxnQkFBZ0I7QUFDekQsYUFBUyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3ZDLHNCQUFnQjtBQUNoQixlQUFTLGFBQWEsYUFBYSxTQUFTO0FBQzVDLG1CQUFhLFVBQVUsSUFBSSxRQUFRO0FBQ25DLGdCQUFVLE1BQU0sVUFBVTtBQUMxQixnQkFBVSxvQkFBb0IsSUFBSTtBQUNsQyxnQkFBVSxPQUFPLGtCQUFrQjtBQUNuQyxnQkFBVSxPQUFPLFFBQVEsTUFBTTtBQUMvQiwwQkFBb0I7QUFDcEIsYUFBTyxPQUFPO0FBQUEsSUFDaEIsQ0FBQztBQUdELFNBQUssUUFBUSxpQkFBaUIsb0JBQW9CLENBQUMsTUFBTTtBQUN2RCxRQUFFLGVBQWU7QUFBQSxJQUNuQixDQUFDO0FBQUEsRUFDSDtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiYXV0b1NjYWxlIiwgIlBoYXNlciJdCn0K
