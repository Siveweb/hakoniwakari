import { createDefaultRoomData } from './catalog';
import { formatMsg, t } from './i18n';
import type {
  CareConfig,
  ExpressionSlotData,
  ExpressionType,
  MotionConfig,
  MotionType,
  PartSlot,
  Pg2vSaveData,
  PhotoFrameType,
  RoomItemData,
  RoomSettings,
  StickerData,
} from './types';

const VALID_SLOTS = new Set<PartSlot>([
  'body',
  'face',
  'eyes',
  'hair',
  'accessory',
  'part',
  'furniture',
  'food',
  'charger',
  'custom',
]);

const VALID_MOTIONS = new Set<MotionType>(['none', 'bob', 'sway', 'cw', 'ccw', 'wander']);

const VALID_EXPRESSIONS: ExpressionType[] = ['normal', 'walk', 'happy', 'eat', 'charge'];

const VALID_PHOTO_FRAMES = new Set<PhotoFrameType>(['none', 'polaroid', 'ribbon', 'sparkle']);

export function getDefaultPg2vBaseName(): string {
  return `hakoniwa_chara_${new Date().toISOString().slice(0, 10)}`;
}

export function formatPg2vFilename(rawInput: string, fallbackBase?: string): string {
  let name = String(rawInput ?? '').trim();
  // Strip any existing .pg2v suffix (case-insensitive, even if repeated)
  name = name.replace(/(\.pg2v)+$/i, '').trim();
  // Sanitize characters disallowed in filenames across OSes
  name = name.replace(/[\\/:*?"<>|\x00-\x1f]/g, '_').trim();
  // Strip leading/trailing dots and any newly exposed .pg2v suffix
  name = name.replace(/^\.+|\.+$/g, '').replace(/(\.pg2v)+$/i, '').trim();
  if (!name) {
    name = fallbackBase?.trim() || getDefaultPg2vBaseName();
    name = name.replace(/(\.pg2v)+$/i, '').trim() || 'hakoniwa_chara';
  }
  return `${name}.pg2v`;
}

export function serializePg2v(data: Pg2vSaveData): string {
  const payload: Pg2vSaveData = {
    format: 'pg2v',
    version: 1,
    exportedAt: new Date().toISOString(),
    settings: { ...data.settings },
    items: data.items.map((it) => ({
      ...it,
      motion: { ...it.motion },
      care: { ...it.care },
      expressions: it.expressions
        ? (Object.fromEntries(
            Object.entries(it.expressions)
              .filter(([, v]) => Boolean(v))
              .map(([k, v]) => [k, { ...v! }])
          ) as Partial<Record<ExpressionType, ExpressionSlotData>>)
        : undefined,
    })),
    stickers: (data.stickers ?? []).map((s) => ({ ...s })),
    photoFrame: data.photoFrame,
  };
  return JSON.stringify(payload, null, 2);
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

function isValidImageUrl(val: unknown): val is string {
  return typeof val === 'string' && /^data:image\/[a-zA-Z0-9.+-]+;base64,/.test(val);
}

function clampFinite(val: unknown, min: number, max: number, fallback: number): number {
  if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
  return Math.min(max, Math.max(min, val));
}

export type Pg2vParseResult =
  | {
      ok: true;
      data: Pg2vSaveData;
      stats: {
        itemCount: number;
        partCount: number;
        expressionCount: number;
      };
    }
  | {
      ok: false;
      error: string;
    };

export function parseAndValidatePg2v(rawText: string): Pg2vParseResult {
  const dict = t();
  const normalizedText = typeof rawText === 'string' ? rawText.replace(/^\uFEFF/, '') : '';
  if (!normalizedText || !normalizedText.trim()) {
    return { ok: false, error: dict.pg2vErrEmpty };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(normalizedText);
  } catch {
    return {
      ok: false,
      error: dict.pg2vErrJson,
    };
  }

  if (!isPlainObject(parsed)) {
    return { ok: false, error: dict.pg2vErrInvalid };
  }

  if (parsed.format !== 'pg2v') {
    return {
      ok: false,
      error: dict.pg2vErrFormat,
    };
  }

  if (
    parsed.version !== undefined &&
    (typeof parsed.version !== 'number' || !Number.isFinite(parsed.version) || parsed.version < 1)
  ) {
    return {
      ok: false,
      error: dict.pg2vErrVersion,
    };
  }

  if (!Array.isArray(parsed.items)) {
    return {
      ok: false,
      error: dict.pg2vErrNoItems,
    };
  }

  const defaultData = createDefaultRoomData();
  const rawSettings = isPlainObject(parsed.settings) ? parsed.settings : {};

  const settings: RoomSettings = {
    wallpaperKey:
      typeof rawSettings.wallpaperKey === 'string' && rawSettings.wallpaperKey.trim()
        ? rawSettings.wallpaperKey
        : defaultData.settings.wallpaperKey,
    wallpaperCustomUrl: isValidImageUrl(rawSettings.wallpaperCustomUrl)
      ? rawSettings.wallpaperCustomUrl
      : undefined,
    floorKey:
      typeof rawSettings.floorKey === 'string' && rawSettings.floorKey.trim()
        ? rawSettings.floorKey
        : defaultData.settings.floorKey,
    floorCustomUrl: isValidImageUrl(rawSettings.floorCustomUrl)
      ? rawSettings.floorCustomUrl
      : undefined,
    globalPetEnabled:
      typeof rawSettings.globalPetEnabled === 'boolean'
        ? rawSettings.globalPetEnabled
        : defaultData.settings.globalPetEnabled,
    globalFeedEnabled:
      typeof rawSettings.globalFeedEnabled === 'boolean'
        ? rawSettings.globalFeedEnabled
        : defaultData.settings.globalFeedEnabled,
    globalChargeEnabled:
      typeof rawSettings.globalChargeEnabled === 'boolean'
        ? rawSettings.globalChargeEnabled
        : defaultData.settings.globalChargeEnabled,
    groupMoveCharacter:
      typeof rawSettings.groupMoveCharacter === 'boolean'
        ? rawSettings.groupMoveCharacter
        : defaultData.settings.groupMoveCharacter,
    muted:
      typeof rawSettings.muted === 'boolean' ? rawSettings.muted : defaultData.settings.muted,
    affection: Math.max(
      0,
      Math.round(clampFinite(rawSettings.affection, 0, 999999, defaultData.settings.affection))
    ),
  };

  const usedIds = new Set<string>();
  const items: RoomItemData[] = [];
  let expressionCount = 0;
  let partCount = 0;

  for (let i = 0; i < parsed.items.length; i++) {
    const raw = parsed.items[i];
    if (!isPlainObject(raw)) {
      return { ok: false, error: formatMsg(dict.pg2vErrItemFormat, { n: i + 1 }) };
    }

    let id =
      typeof raw.id === 'string' && raw.id.trim()
        ? raw.id.trim()
        : `imported-item-${i}-${Date.now()}`;
    if (usedIds.has(id)) {
      id = `${id}_${i}`;
    }
    usedIds.add(id);

    const rawSlot = typeof raw.slot === 'string' ? (raw.slot as PartSlot) : 'custom';
    const slot: PartSlot = VALID_SLOTS.has(rawSlot) ? rawSlot : 'custom';

    const label =
      typeof raw.label === 'string' && raw.label.trim()
        ? raw.label.trim().slice(0, 40)
        : formatMsg(dict.partNumberedDefault, { n: i + 1 });

    const customDataUrl = isValidImageUrl(raw.customDataUrl) ? raw.customDataUrl : undefined;
    const textureKey =
      typeof raw.textureKey === 'string'
        ? raw.textureKey
        : customDataUrl
        ? `imported_tex_${i}_${Date.now()}`
        : '';

    const rawMotion = isPlainObject(raw.motion) ? raw.motion : {};
    const motionType =
      typeof rawMotion.type === 'string' && VALID_MOTIONS.has(rawMotion.type as MotionType)
        ? (rawMotion.type as MotionType)
        : 'none';
    const motion: MotionConfig = {
      type: motionType,
      speed: clampFinite(rawMotion.speed, 0, 5, 1.0),
      range: clampFinite(rawMotion.range, 0, 60, 6),
    };

    const rawCare = isPlainObject(raw.care) ? raw.care : {};
    const isCharLike =
      slot === 'body' ||
      slot === 'face' ||
      slot === 'eyes' ||
      slot === 'hair' ||
      slot === 'part' ||
      raw.groupTag === 'character';
    const care: CareConfig = {
      pettable: Boolean(rawCare.pettable),
      feedable: Boolean(rawCare.feedable),
      isFood: Boolean(rawCare.isFood),
      chargeable:
        typeof rawCare.chargeable === 'boolean'
          ? rawCare.chargeable
          : Boolean(rawCare.feedable || (isCharLike && !rawCare.isFood && slot !== 'accessory')),
      isCharger:
        typeof rawCare.isCharger === 'boolean' ? rawCare.isCharger : slot === 'charger',
    };

    let expressions: Partial<Record<ExpressionType, ExpressionSlotData>> | undefined;
    if (isPlainObject(raw.expressions)) {
      const parsedExprs: Partial<Record<ExpressionType, ExpressionSlotData>> = {};
      for (const exprKey of VALID_EXPRESSIONS) {
        const rawExpr = raw.expressions[exprKey];
        if (!isPlainObject(rawExpr)) continue;
        const exprDataUrl = isValidImageUrl(rawExpr.customDataUrl)
          ? rawExpr.customDataUrl
          : undefined;
        const exprTexKey =
          typeof rawExpr.textureKey === 'string' && rawExpr.textureKey.trim()
            ? rawExpr.textureKey
            : exprDataUrl
            ? `imported_face_${exprKey}_${Date.now()}`
            : '';
        if (exprDataUrl || exprTexKey) {
          parsedExprs[exprKey] = {
            textureKey: exprTexKey,
            customDataUrl: exprDataUrl,
            label: typeof rawExpr.label === 'string' ? rawExpr.label : exprKey,
          };
          expressionCount += 1;
        }
      }
      if (Object.keys(parsedExprs).length > 0) {
        expressions = parsedExprs;
      }
    }

    if (slot === 'part' || slot === 'face' || raw.groupTag === 'character') {
      partCount += 1;
    }

    items.push({
      id,
      label,
      slot,
      textureKey,
      customDataUrl,
      visible: raw.visible !== false,
      x: clampFinite(raw.x, -2.0, 3.0, 0.45),
      y: clampFinite(raw.y, -2.0, 3.0, 0.56),
      depth: clampFinite(raw.depth, 2, 7900, 20 + i * 2),
      scale: clampFinite(raw.scale, 0.05, 3.0, 0.45),
      flipX: Boolean(raw.flipX),
      groupTag: typeof raw.groupTag === 'string' ? raw.groupTag : undefined,
      motion,
      care,
      expressions,
    });
  }

  const stickers: StickerData[] = [];
  if (Array.isArray(parsed.stickers)) {
    for (let i = 0; i < parsed.stickers.length; i++) {
      const rawSt = parsed.stickers[i];
      if (!isPlainObject(rawSt)) continue;
      if (typeof rawSt.emoji !== 'string' || !rawSt.emoji) continue;
      stickers.push({
        id:
          typeof rawSt.id === 'string' && rawSt.id.trim()
            ? rawSt.id.trim()
            : `st-${i}-${Date.now()}`,
        emoji: rawSt.emoji.slice(0, 8),
        x: clampFinite(rawSt.x, 0.04, 0.96, 0.5),
        y: clampFinite(rawSt.y, 0.04, 0.96, 0.5),
        scale: clampFinite(rawSt.scale, 0.2, 4.0, 1.0),
      });
    }
  }

  const photoFrame =
    typeof parsed.photoFrame === 'string' &&
    VALID_PHOTO_FRAMES.has(parsed.photoFrame as PhotoFrameType)
      ? (parsed.photoFrame as PhotoFrameType)
      : undefined;

  return {
    ok: true,
    data: {
      format: 'pg2v',
      version: typeof parsed.version === 'number' ? parsed.version : 1,
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : undefined,
      settings,
      items,
      stickers,
      photoFrame,
    },
    stats: {
      itemCount: items.length,
      partCount,
      expressionCount,
    },
  };
}
