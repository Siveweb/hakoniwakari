import { LOCALES_A } from './localesA';
import { LOCALES_B } from './localesB';
import type { LocaleCode, LocaleMeta, TranslationDict } from './types';

export type { LocaleCode, LocaleMeta, TranslationDict };

export const LANG_STORAGE_KEY = 'hakoniwa_lang_v1';

export const SUPPORTED_LOCALES: LocaleMeta[] = [
  { code: 'ja', shortCode: 'JA', flag: '🇯🇵', nativeName: '日本語', htmlLang: 'ja' },
  { code: 'en', shortCode: 'EN', flag: '🇬🇧', nativeName: 'English (UK)', htmlLang: 'en-GB' },
  { code: 'en-US', shortCode: 'EN-US', flag: '🇺🇸', nativeName: 'English (US)', htmlLang: 'en-US' },
  { code: 'ko', shortCode: 'KO', flag: '🇰🇷', nativeName: '한국어', htmlLang: 'ko' },
  { code: 'zh-CN', shortCode: 'ZH-CN', flag: '🇨🇳', nativeName: '简体中文', htmlLang: 'zh-CN' },
  { code: 'zh-TW', shortCode: 'ZH-TW', flag: '🇹🇼', nativeName: '繁體中文 (台灣)', htmlLang: 'zh-TW' },
  { code: 'zh-HK', shortCode: 'ZH-HK', flag: '🇭🇰', nativeName: '繁體中文 (香港)', htmlLang: 'zh-HK' },
  { code: 'ru', shortCode: 'RU', flag: '🇷🇺', nativeName: 'Русский', htmlLang: 'ru' },
  { code: 'pt', shortCode: 'PT', flag: '🇵🇹', nativeName: 'Português', htmlLang: 'pt' },
  { code: 'es', shortCode: 'ES', flag: '🇪🇸', nativeName: 'Español', htmlLang: 'es' },
  { code: 'fr', shortCode: 'FR', flag: '🇫🇷', nativeName: 'Français', htmlLang: 'fr' },
  { code: 'it', shortCode: 'IT', flag: '🇮🇹', nativeName: 'Italiano', htmlLang: 'it' },
  { code: 'de', shortCode: 'DE', flag: '🇩🇪', nativeName: 'Deutsch', htmlLang: 'de' },
  { code: 'pl', shortCode: 'PL', flag: '🇵🇱', nativeName: 'Polski', htmlLang: 'pl' },
  { code: 'tr', shortCode: 'TR', flag: '🇹🇷', nativeName: 'Türkçe', htmlLang: 'tr' },
  { code: 'vi', shortCode: 'VI', flag: '🇻🇳', nativeName: 'Tiếng Việt', htmlLang: 'vi' },
  { code: 'fil', shortCode: 'FIL', flag: '🇵🇭', nativeName: 'Filipino', htmlLang: 'fil' },
  { code: 'th', shortCode: 'TH', flag: '🇹🇭', nativeName: 'ไทย', htmlLang: 'th' },
];

export const ALL_TRANSLATIONS: Record<LocaleCode, TranslationDict> = {
  ...LOCALES_A,
  ...LOCALES_B,
};

const VALID_LOCALE_SET = new Set<LocaleCode>(SUPPORTED_LOCALES.map((l) => l.code));

export function isValidLocale(code: unknown): code is LocaleCode {
  return typeof code === 'string' && VALID_LOCALE_SET.has(code as LocaleCode);
}

let memoryLocale: LocaleCode | null = null;

function readSavedLocaleSync(): LocaleCode {
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isValidLocale(raw)) {
      return raw;
    }
  } catch {
    // Ignore SecurityError in sandboxed iframes
  }
  if (memoryLocale && isValidLocale(memoryLocale)) {
    return memoryLocale;
  }
  return 'ja';
}

let currentLocale: LocaleCode = readSavedLocaleSync();
const localeListeners = new Set<(locale: LocaleCode) => void>();

function applyDocumentLocaleMetadata(locale: LocaleCode): void {
  const meta = getLocaleMeta(locale);
  const dict = ALL_TRANSLATIONS[locale];
  if (typeof document !== 'undefined') {
    document.documentElement.lang = meta.htmlLang;
    document.title = dict.docTitle;
  }
}

export function getLocale(): LocaleCode {
  return currentLocale;
}

export function getLocaleMeta(code: LocaleCode = currentLocale): LocaleMeta {
  return SUPPORTED_LOCALES.find((l) => l.code === code) ?? SUPPORTED_LOCALES[0];
}

export function t(code: LocaleCode = currentLocale): TranslationDict {
  return ALL_TRANSLATIONS[code] ?? ALL_TRANSLATIONS.ja;
}

export function formatMsg(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : `{${key}}`
  );
}

export function persistLocale(locale: LocaleCode): void {
  memoryLocale = locale;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, locale);
  } catch {
    // Ignore SecurityError inside sandboxed iframes
  }
  const storage = typeof window !== 'undefined' ? window.pillowfort?.storage : undefined;
  if (storage) {
    try {
      void storage.set(LANG_STORAGE_KEY, locale);
    } catch {
      // Ignore platform storage errors
    }
  }
}

export async function hydrateLocaleFromPlatform(): Promise<LocaleCode> {
  // Prefer localStorage if already set
  try {
    const local = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isValidLocale(local)) {
      if (local !== currentLocale) {
        setLocale(local, false);
      } else {
        applyDocumentLocaleMetadata(currentLocale);
      }
      return currentLocale;
    }
  } catch {
    // Fall through to pillowfort storage
  }

  const storage = typeof window !== 'undefined' ? window.pillowfort?.storage : undefined;
  if (storage) {
    try {
      const saved = await Promise.race([
        storage.get<string>(LANG_STORAGE_KEY, 'ja'),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 500)),
      ]);
      if (isValidLocale(saved) && saved !== currentLocale) {
        setLocale(saved, false);
      }
    } catch {
      // Ignore
    }
  }
  applyDocumentLocaleMetadata(currentLocale);
  return currentLocale;
}

export function setLocale(next: LocaleCode, persist = true): void {
  if (!isValidLocale(next)) return;
  const changed = next !== currentLocale;
  currentLocale = next;
  if (persist) {
    persistLocale(next);
  }
  applyDocumentLocaleMetadata(next);
  if (changed) {
    for (const cb of localeListeners) {
      cb(next);
    }
  }
}

export function onLocaleChange(cb: (locale: LocaleCode) => void): () => void {
  localeListeners.add(cb);
  return () => {
    localeListeners.delete(cb);
  };
}

export function getPresetLabel(key: string, fallback?: string): string {
  const dict = t();
  return dict.presets[key] ?? fallback ?? key;
}

// Build lookup sets of known default/preset labels across all 18 locales so
// switching language updates default labels cleanly without overwriting user renames.
const DEFAULT_BODY_LABELS = new Set<string>();
const DEFAULT_EYES_LABELS = new Set<string>();
const DEFAULT_HAIR_LABELS = new Set<string>();
const DEFAULT_ACC_LABELS = new Set<string>();
const DEFAULT_FACE_LABELS = new Set<string>();
const PRESET_LABEL_SETS = new Map<string, Set<string>>();

for (const dict of Object.values(ALL_TRANSLATIONS)) {
  DEFAULT_BODY_LABELS.add(dict.defaultBodyLabel);
  DEFAULT_EYES_LABELS.add(dict.defaultEyesLabel);
  DEFAULT_HAIR_LABELS.add(dict.defaultHairLabel);
  DEFAULT_ACC_LABELS.add(dict.defaultAccLabel);
  DEFAULT_FACE_LABELS.add(dict.faceLayerDefaultName);
  for (const [key, val] of Object.entries(dict.presets)) {
    let set = PRESET_LABEL_SETS.get(key);
    if (!set) {
      set = new Set<string>();
      PRESET_LABEL_SETS.set(key, set);
    }
    set.add(val);
  }
}

export function getLocalizedItemLabel(item: {
  id: string;
  label: string;
  slot: string;
  textureKey: string;
}): string {
  const dict = t();
  if (item.id === 'char-body-1' && DEFAULT_BODY_LABELS.has(item.label)) {
    return dict.defaultBodyLabel;
  }
  if (item.id === 'char-eyes-1' && DEFAULT_EYES_LABELS.has(item.label)) {
    return dict.defaultEyesLabel;
  }
  if (item.id === 'char-hair-1' && DEFAULT_HAIR_LABELS.has(item.label)) {
    return dict.defaultHairLabel;
  }
  if (item.id === 'char-acc-1' && DEFAULT_ACC_LABELS.has(item.label)) {
    return dict.defaultAccLabel;
  }
  if (item.slot === 'face' && DEFAULT_FACE_LABELS.has(item.label)) {
    return dict.faceLayerDefaultName;
  }
  const presetSet = PRESET_LABEL_SETS.get(item.textureKey);
  if (presetSet && presetSet.has(item.label)) {
    return dict.presets[item.textureKey] ?? item.label;
  }
  return item.label;
}

applyDocumentLocaleMetadata(currentLocale);
