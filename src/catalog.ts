import { getPresetLabel, t } from './i18n';
import type { ExpressionType, MotionType, PartSlot, Pg2vSaveData } from './types';

export interface PresetAsset {
  key: string;
  label: string;
  path: string;
  slot?: PartSlot;
  defaultScale?: number;
}

export interface ExpressionSlotMeta {
  type: ExpressionType;
  label: string;
  hint: string;
  emoji: string;
}

export function getExpressionSlots(): ExpressionSlotMeta[] {
  const dict = t();
  return [
    { type: 'normal', label: dict.exprNormalLabel, hint: dict.exprNormalHint, emoji: '😐' },
    { type: 'walk', label: dict.exprWalkLabel, hint: dict.exprWalkHint, emoji: '🚶' },
    { type: 'happy', label: dict.exprHappyLabel, hint: dict.exprHappyHint, emoji: '🥰' },
    { type: 'eat', label: dict.exprEatLabel, hint: dict.exprEatHint, emoji: '😋' },
    { type: 'charge', label: dict.exprChargeLabel, hint: dict.exprChargeHint, emoji: '⚡' },
  ];
}

export const EXPRESSION_SLOTS: ExpressionSlotMeta[] = [
  { type: 'normal', label: '通常', hint: 'いつもの顔', emoji: '😐' },
  { type: 'walk', label: '歩き', hint: 'おさんぽ中', emoji: '🚶' },
  { type: 'happy', label: '喜び', hint: 'なでられ時', emoji: '🥰' },
  { type: 'eat', label: 'もぐもぐ', hint: 'ごはん時', emoji: '😋' },
  { type: 'charge', label: '充電', hint: '充電時', emoji: '⚡' },
];

export const WALLPAPER_PRESETS: PresetAsset[] = [
  { key: 'wall_pastel_cream', label: 'パステルクリーム', path: 'assets/backgrounds/wall_pastel_cream.png' },
  { key: 'wall_mint_clouds', label: 'ミントくも空', path: 'assets/backgrounds/wall_mint_clouds.png' },
  { key: 'wall_sakura_check', label: 'さくらチェック', path: 'assets/backgrounds/wall_sakura_check.png' },
  { key: 'wall_lavender_night', label: 'ラベンダー夜空', path: 'assets/backgrounds/wall_lavender_night.png' },
];

export const FLOOR_PRESETS: PresetAsset[] = [
  { key: 'floor_warm_wood', label: 'あたたか木目', path: 'assets/backgrounds/floor_warm_wood.png' },
  { key: 'floor_pastel_tile', label: 'パステルタイル', path: 'assets/backgrounds/floor_pastel_tile.png' },
  { key: 'floor_fluffy_rug', label: 'ふわふわラグ', path: 'assets/backgrounds/floor_fluffy_rug.png' },
];

export const BODY_PRESETS: PresetAsset[] = [
  { key: 'char_body_chibi', label: 'ドレスちゃん', path: 'assets/sprites/char_body_chibi.png', slot: 'body', defaultScale: 0.62 },
  { key: 'char_body_plush', label: 'おすわりちゃん', path: 'assets/sprites/char_body_plush.png', slot: 'body', defaultScale: 0.62 },
];

export const EYES_PRESETS: PresetAsset[] = [
  { key: 'eyes_sparkle', label: 'きらきら', path: 'assets/sprites/eyes_sparkle.png', slot: 'eyes', defaultScale: 0.31 },
  { key: 'eyes_wink', label: 'ウインク', path: 'assets/sprites/eyes_wink.png', slot: 'eyes', defaultScale: 0.31 },
  { key: 'eyes_sleepy', label: 'ねむねむ', path: 'assets/sprites/eyes_sleepy.png', slot: 'eyes', defaultScale: 0.31 },
  { key: 'eyes_cat', label: 'ねこめ', path: 'assets/sprites/eyes_cat.png', slot: 'eyes', defaultScale: 0.31 },
];

export const HAIR_PRESETS: PresetAsset[] = [
  { key: 'hair_bob_pink', label: 'ピンクボブ', path: 'assets/sprites/hair_bob_pink.png', slot: 'hair', defaultScale: 0.56 },
  { key: 'hair_twintails_mint', label: 'ミントツインテ', path: 'assets/sprites/hair_twintails_mint.png', slot: 'hair', defaultScale: 0.56 },
  { key: 'hair_fluffy_honey', label: 'ハニーウェーブ', path: 'assets/sprites/hair_fluffy_honey.png', slot: 'hair', defaultScale: 0.56 },
];

export const ACCESSORY_PRESETS: PresetAsset[] = [
  { key: 'acc_ribbon', label: 'サテンリボン', path: 'assets/sprites/acc_ribbon.png', slot: 'accessory', defaultScale: 0.22 },
  { key: 'acc_catears', label: 'ねこみみ', path: 'assets/sprites/acc_catears.png', slot: 'accessory', defaultScale: 0.44 },
];

export const FURNITURE_PRESETS: PresetAsset[] = [
  { key: 'furn_cushion', label: '丸クッション', path: 'assets/sprites/furn_cushion.png', slot: 'furniture', defaultScale: 0.46 },
  { key: 'furn_table', label: 'ミニテーブル', path: 'assets/sprites/furn_table.png', slot: 'furniture', defaultScale: 0.45 },
  { key: 'furn_plant', label: 'にっこり鉢植え', path: 'assets/sprites/furn_plant.png', slot: 'furniture', defaultScale: 0.36 },
  { key: 'furn_bed', label: 'もこもこベッド', path: 'assets/sprites/furn_bed.png', slot: 'furniture', defaultScale: 0.44 },
];

export const FOOD_PRESETS: PresetAsset[] = [
  { key: 'food_bowl', label: '星クッキー皿', path: 'assets/sprites/food_bowl.png', slot: 'food', defaultScale: 0.34 },
  { key: 'food_pancake', label: 'パンケーキ', path: 'assets/sprites/food_pancake.png', slot: 'food', defaultScale: 0.34 },
  { key: 'food_pudding', label: 'プリンアラモード', path: 'assets/sprites/food_pudding.png', slot: 'food', defaultScale: 0.34 },
];

export const CHARGER_PRESETS: PresetAsset[] = [
  { key: 'charger_battery', label: 'バッテリー', path: 'assets/sprites/charger_battery.png', slot: 'charger', defaultScale: 0.30 },
  { key: 'charger_dock', label: '充電ドック', path: 'assets/sprites/charger_dock.png', slot: 'charger', defaultScale: 0.36 },
];

export const ALL_SPRITE_PRESETS: PresetAsset[] = [
  ...BODY_PRESETS,
  ...EYES_PRESETS,
  ...HAIR_PRESETS,
  ...ACCESSORY_PRESETS,
  ...FURNITURE_PRESETS,
  ...FOOD_PRESETS,
  ...CHARGER_PRESETS,
];

export const PHOTO_STICKERS = ['💖', '✨', '🌸', '🎀', '🐾', '⚡', '⭐', '🎵'];

export function getPartLayerNamePresets(): string[] {
  return t().partPresets;
}

export function getMotionLabels(): Record<MotionType, string> {
  const dict = t();
  return {
    wander: dict.motionWander,
    bob: dict.motionBob,
    sway: dict.motionSway,
    cw: dict.motionCw,
    ccw: dict.motionCcw,
    none: dict.motionNone,
  };
}

export function createDefaultRoomData(): Pg2vSaveData {
  const dict = t();
  return {
    format: 'pg2v',
    version: 1,
    settings: {
      wallpaperKey: 'wall_pastel_cream',
      floorKey: 'floor_warm_wood',
      globalPetEnabled: true,
      globalFeedEnabled: true,
      globalChargeEnabled: true,
      groupMoveCharacter: true,
      muted: false,
      affection: 3,
    },
    items: [
      {
        id: 'furn-bed-1',
        label: getPresetLabel('furn_bed', 'もこもこベッド'),
        slot: 'furniture',
        textureKey: 'furn_bed',
        x: 0.20,
        y: 0.65,
        depth: 10,
        scale: 0.44,
        flipX: false,
        motion: { type: 'none', speed: 1.0, range: 6 },
        care: { pettable: false, feedable: false, isFood: false, chargeable: false, isCharger: false },
      },
      {
        id: 'furn-cushion-1',
        label: getPresetLabel('furn_cushion', '丸クッション'),
        slot: 'furniture',
        textureKey: 'furn_cushion',
        x: 0.44,
        y: 0.74,
        depth: 12,
        scale: 0.48,
        flipX: false,
        motion: { type: 'none', speed: 1.0, range: 6 },
        care: { pettable: false, feedable: false, isFood: false, chargeable: false, isCharger: false },
      },
      {
        id: 'furn-plant-1',
        label: getPresetLabel('furn_plant', 'にっこり鉢植え'),
        slot: 'furniture',
        textureKey: 'furn_plant',
        x: 0.16,
        y: 0.47,
        depth: 14,
        scale: 0.35,
        flipX: false,
        motion: { type: 'sway', speed: 0.8, range: 3 },
        care: { pettable: true, feedable: false, isFood: false, chargeable: false, isCharger: false },
      },
      {
        id: 'furn-table-1',
        label: getPresetLabel('furn_table', 'ミニテーブル'),
        slot: 'furniture',
        textureKey: 'furn_table',
        x: 0.66,
        y: 0.70,
        depth: 16,
        scale: 0.46,
        flipX: false,
        motion: { type: 'none', speed: 1.0, range: 6 },
        care: { pettable: false, feedable: false, isFood: false, chargeable: false, isCharger: false },
      },
      {
        id: 'food-pancake-1',
        label: getPresetLabel('food_pancake', 'パンケーキ'),
        slot: 'food',
        textureKey: 'food_pancake',
        x: 0.66,
        y: 0.62,
        depth: 20,
        scale: 0.32,
        flipX: false,
        motion: { type: 'bob', speed: 0.9, range: 2 },
        care: { pettable: false, feedable: false, isFood: true, chargeable: false, isCharger: false },
      },
      {
        id: 'char-body-1',
        label: dict.defaultBodyLabel,
        slot: 'body',
        textureKey: 'char_body_chibi',
        x: 0.44,
        y: 0.57,
        depth: 30,
        scale: 0.62,
        flipX: false,
        groupTag: 'character',
        motion: { type: 'bob', speed: 1.0, range: 4 },
        care: { pettable: true, feedable: true, isFood: false, chargeable: true, isCharger: false },
      },
      {
        id: 'char-eyes-1',
        label: dict.defaultEyesLabel,
        slot: 'eyes',
        textureKey: 'eyes_sparkle',
        x: 0.44,
        y: 0.562,
        depth: 32,
        scale: 0.31,
        flipX: false,
        groupTag: 'character',
        motion: { type: 'bob', speed: 1.0, range: 4 },
        care: { pettable: true, feedable: true, isFood: false, chargeable: true, isCharger: false },
      },
      {
        id: 'char-hair-1',
        label: dict.defaultHairLabel,
        slot: 'hair',
        textureKey: 'hair_bob_pink',
        x: 0.44,
        y: 0.448,
        depth: 34,
        scale: 0.56,
        flipX: false,
        groupTag: 'character',
        motion: { type: 'bob', speed: 1.0, range: 4 },
        care: { pettable: true, feedable: true, isFood: false, chargeable: true, isCharger: false },
      },
      {
        id: 'char-acc-1',
        label: dict.defaultAccLabel,
        slot: 'accessory',
        textureKey: 'acc_ribbon',
        x: 0.495,
        y: 0.435,
        depth: 36,
        scale: 0.21,
        flipX: false,
        groupTag: 'character',
        motion: { type: 'bob', speed: 1.0, range: 4 },
        care: { pettable: true, feedable: false, isFood: false, chargeable: false, isCharger: false },
      },
    ],
    stickers: [],
  };
}
