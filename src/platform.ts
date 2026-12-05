const memoryFallback = new Map<string, string>();

export const STORAGE_KEY = 'hakoniwa_friends_v1';

export async function loadSavedState<T>(defaultValue: T): Promise<T> {
  const storage = window.pillowfort?.storage;
  if (storage) {
    try {
      const res = await Promise.race([
        storage.get<T>(STORAGE_KEY, defaultValue),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 600)),
      ]);
      if (res && typeof res === 'object') {
        return res;
      }
    } catch {
      // Fall through to memory/local fallback
    }
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as T;
    }
  } catch {
    // Ignore SecurityError inside sandboxed iframes
  }

  const mem = memoryFallback.get(STORAGE_KEY);
  if (mem) {
    try {
      return JSON.parse(mem) as T;
    } catch {
      return defaultValue;
    }
  }
  return defaultValue;
}

export async function saveState<T>(value: T): Promise<void> {
  const storage = window.pillowfort?.storage;
  if (storage) {
    try {
      await storage.set(STORAGE_KEY, value);
      return;
    } catch {
      // Fall through
    }
  }

  const serialized = JSON.stringify(value);
  memoryFallback.set(STORAGE_KEY, serialized);
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore SecurityError
  }
}

export function registerAutoSave(getSnapshot: () => unknown): () => void {
  const storage = window.pillowfort?.storage;
  if (storage?.onAutoSave) {
    return storage.onAutoSave(
      () => ({ [STORAGE_KEY]: getSnapshot() }),
      { intervalMs: 10000 }
    );
  }
  return () => {};
}
