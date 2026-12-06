export type ToolMode = 'move' | 'pet' | 'feed' | 'charge' | 'photo';

export type PartSlot =
  | 'body'
  | 'face'
  | 'eyes'
  | 'hair'
  | 'accessory'
  | 'part'
  | 'furniture'
  | 'food'
  | 'charger'
  | 'custom';

export type ExpressionType = 'normal' | 'walk' | 'happy' | 'eat' | 'charge';

export type ActiveExpressionState = ExpressionType | 'tap';

export interface ExpressionSlotData {
  textureKey: string;
  customDataUrl?: string;
  label?: string;
}

export type MotionType = 'none' | 'bob' | 'sway' | 'cw' | 'ccw' | 'wander';

export type PhotoFrameType = 'none' | 'polaroid' | 'ribbon' | 'sparkle';

export interface MotionConfig {
  type: MotionType;
  speed: number; // 0.2 .. 3.0
  range: number; // 0 .. 40 (px or degrees)
}

export interface CareConfig {
  pettable: boolean;
  feedable: boolean;
  isFood: boolean;
  chargeable: boolean;
  isCharger: boolean;
}

export interface RoomItemData {
  id: string;
  label: string;
  slot: PartSlot;
  textureKey: string;
  customDataUrl?: string;
  visible?: boolean;
  x: number; // normalized 0..1 of room width (or world coord, let's store normalized 0..1 for responsive resize!)
  y: number; // normalized 0..1 of room height
  depth: number;
  scale: number;
  flipX: boolean;
  groupTag?: string; // e.g., 'character' so parts can move together when group move is enabled
  motion: MotionConfig;
  care: CareConfig;
  expressions?: Partial<Record<ExpressionType, ExpressionSlotData>>;
}

export interface StickerData {
  id: string;
  emoji: string;
  x: number; // normalized 0..1
  y: number; // normalized 0..1
  scale: number;
}

export interface RoomSettings {
  wallpaperKey: string;
  wallpaperCustomUrl?: string;
  floorKey: string;
  floorCustomUrl?: string;
  globalPetEnabled: boolean;
  globalFeedEnabled: boolean;
  globalChargeEnabled: boolean;
  groupMoveCharacter: boolean;
  muted: boolean;
  affection: number;
}

export interface Pg2vSaveData {
  format: 'pg2v';
  version: number;
  exportedAt?: string;
  settings: RoomSettings;
  items: RoomItemData[];
  stickers?: StickerData[];
  photoFrame?: PhotoFrameType;
}

export interface GameHandle {
  state: {
    screen: 'title' | 'playing' | 'gameover';
    mode: ToolMode;
    score: number;
    affection: number;
    itemCount: number;
    selectedId: string | null;
    muted: boolean;
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: {
        get<T = unknown>(key: string, defaultValue?: T): Promise<T | null>;
        set<T>(key: string, value: T): Promise<T>;
        delete(key: string): Promise<void>;
        clear(): Promise<void>;
        keys(): Promise<string[]>;
        onAutoSave(
          callback: (reason: string) => unknown,
          options?: { intervalMs?: number; key?: string }
        ): () => void;
      };
      gamepad?: unknown;
      multiplayer?: unknown;
    };
  }
}
