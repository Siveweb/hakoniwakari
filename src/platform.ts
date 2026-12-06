const memoryFallback = new Map<string, string>();

export const STORAGE_KEY = 'hakoniwa_friends_v1';
const CHUNK_PREFIX = `${STORAGE_KEY}_c`;
const MAX_SINGLE_KEY_CHARS = 54000;
const MAX_TOTAL_PLATFORM_CHARS = 235000;
const MAX_CHUNKS = 5;

const IDB_NAME = 'utau_no_life_db_v1';
const IDB_STORE = 'kv';
const IDB_ROOM_KEY = 'room_state_v1';
const IDB_BGM_KEY = 'custom_bgm_v1';

interface SavedEnvelope<T> {
  __pfSaved: true;
  savedAt: number;
  payload: T;
}

interface ChunkManifest {
  __pfChunked: true;
  version: 1;
  count: number;
  savedAt: number;
}

export interface SavedCustomBgm {
  name: string;
  type: string;
  buffer: ArrayBuffer;
  loop: boolean;
  volume: number;
  savedAt: number;
}

let cachedDbPromise: Promise<IDBDatabase | null> | null = null;

function openIdb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || typeof window.indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  if (cachedDbPromise) {
    return cachedDbPromise;
  }

  cachedDbPromise = new Promise<IDBDatabase | null>((resolve) => {
    let settled = false;
    const finish = (db: IDBDatabase | null) => {
      if (settled) return;
      settled = true;
      if (!db) {
        cachedDbPromise = null;
      }
      resolve(db);
    };

    const timer = window.setTimeout(() => finish(null), 1500);

    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        try {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE);
          }
        } catch {
          // Ignore upgrade errors
        }
      };
      req.onsuccess = () => {
        window.clearTimeout(timer);
        const db = req.result;
        db.onversionchange = () => {
          try {
            db.close();
          } catch {
            // Ignore
          }
          cachedDbPromise = null;
        };
        db.onclose = () => {
          cachedDbPromise = null;
        };
        finish(db);
      };
      req.onerror = () => {
        window.clearTimeout(timer);
        finish(null);
      };
      req.onblocked = () => {
        window.clearTimeout(timer);
        finish(null);
      };
    } catch {
      window.clearTimeout(timer);
      finish(null);
    }
  });

  return cachedDbPromise;
}

async function idbGet<T>(key: string): Promise<T | null> {
  const db = await openIdb();
  if (!db) return null;
  return new Promise<T | null>((resolve) => {
    let settled = false;
    const finish = (val: T | null) => {
      if (settled) return;
      settled = true;
      resolve(val);
    };
    const timer = window.setTimeout(() => finish(null), 1500);
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(key);
      req.onsuccess = () => {
        window.clearTimeout(timer);
        finish((req.result as T) ?? null);
      };
      req.onerror = () => {
        window.clearTimeout(timer);
        finish(null);
      };
      tx.onabort = () => {
        window.clearTimeout(timer);
        finish(null);
      };
    } catch {
      window.clearTimeout(timer);
      cachedDbPromise = null;
      finish(null);
    }
  });
}

async function idbSet<T>(key: string, value: T): Promise<boolean> {
  const db = await openIdb();
  if (!db) return false;
  return new Promise<boolean>((resolve) => {
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      resolve(ok);
    };
    const timer = window.setTimeout(() => finish(false), 2500);
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.put(value, key);
      tx.oncomplete = () => {
        window.clearTimeout(timer);
        finish(true);
      };
      tx.onerror = () => {
        window.clearTimeout(timer);
        finish(false);
      };
      tx.onabort = () => {
        window.clearTimeout(timer);
        finish(false);
      };
    } catch {
      window.clearTimeout(timer);
      cachedDbPromise = null;
      finish(false);
    }
  });
}

async function idbDelete(key: string): Promise<boolean> {
  const db = await openIdb();
  if (!db) return false;
  return new Promise<boolean>((resolve) => {
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      resolve(ok);
    };
    const timer = window.setTimeout(() => finish(false), 1500);
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.delete(key);
      tx.oncomplete = () => {
        window.clearTimeout(timer);
        finish(true);
      };
      tx.onerror = () => {
        window.clearTimeout(timer);
        finish(false);
      };
      tx.onabort = () => {
        window.clearTimeout(timer);
        finish(false);
      };
    } catch {
      window.clearTimeout(timer);
      cachedDbPromise = null;
      finish(false);
    }
  });
}

function isEnvelope<T>(raw: unknown): raw is SavedEnvelope<T> {
  return (
    typeof raw === 'object' &&
    raw !== null &&
    (raw as { __pfSaved?: unknown }).__pfSaved === true &&
    typeof (raw as { savedAt?: unknown }).savedAt === 'number' &&
    'payload' in raw
  );
}

function isChunkManifest(raw: unknown): raw is ChunkManifest {
  return (
    typeof raw === 'object' &&
    raw !== null &&
    (raw as { __pfChunked?: unknown }).__pfChunked === true &&
    typeof (raw as { count?: unknown }).count === 'number'
  );
}

function unwrapCandidate<T>(raw: unknown): { savedAt: number; payload: T } | null {
  if (!raw || typeof raw !== 'object') return null;
  if (isEnvelope<T>(raw)) {
    if (raw.payload && typeof raw.payload === 'object') {
      return { savedAt: raw.savedAt, payload: raw.payload };
    }
    return null;
  }
  // Legacy un-enveloped save
  return { savedAt: 1, payload: raw as T };
}

async function loadFromPlatformStorage<T>(): Promise<{ savedAt: number; payload: T } | null> {
  const storage = typeof window !== 'undefined' ? window.pillowfort?.storage : undefined;
  if (!storage) return null;
  try {
    const raw = await Promise.race([
      storage.get<unknown>(STORAGE_KEY, null),
      new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 800)),
    ]);
    if (!raw || typeof raw !== 'object') return null;

    if (isChunkManifest(raw)) {
      const count = Math.min(MAX_CHUNKS, Math.max(0, Math.floor(raw.count)));
      if (count <= 0) return null;
      const parts: string[] = [];
      for (let i = 0; i < count; i++) {
        const chunk = await Promise.race([
          storage.get<string>(`${CHUNK_PREFIX}${i}`, ''),
          new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 600)),
        ]);
        if (typeof chunk !== 'string' || !chunk) {
          return null;
        }
        parts.push(chunk);
      }
      const parsed = JSON.parse(parts.join('')) as unknown;
      const candidate = unwrapCandidate<T>(parsed);
      if (candidate) {
        return {
          savedAt: Math.max(candidate.savedAt, raw.savedAt || 1),
          payload: candidate.payload,
        };
      }
      return null;
    }

    return unwrapCandidate<T>(raw);
  } catch {
    return null;
  }
}

async function saveToPlatformStorage<T>(envelope: SavedEnvelope<T>, serialized: string): Promise<void> {
  const storage = typeof window !== 'undefined' ? window.pillowfort?.storage : undefined;
  if (!storage) return;

  try {
    if (serialized.length <= MAX_SINGLE_KEY_CHARS) {
      await storage.set(STORAGE_KEY, envelope);
      return;
    }

    if (serialized.length <= MAX_TOTAL_PLATFORM_CHARS) {
      const chunks: string[] = [];
      for (let offset = 0; offset < serialized.length; offset += MAX_SINGLE_KEY_CHARS) {
        chunks.push(serialized.slice(offset, offset + MAX_SINGLE_KEY_CHARS));
      }
      if (chunks.length <= MAX_CHUNKS) {
        for (let i = 0; i < chunks.length; i++) {
          await storage.set(`${CHUNK_PREFIX}${i}`, chunks[i]);
        }
        const manifest: ChunkManifest = {
          __pfChunked: true,
          version: 1,
          count: chunks.length,
          savedAt: envelope.savedAt,
        };
        await storage.set(STORAGE_KEY, manifest);
      }
    }
  } catch {
    // Platform storage quota or IPC error — IndexedDB / localStorage still retains full state
  }
}

export async function loadSavedState<T>(defaultValue: T): Promise<T> {
  const candidates: Array<{ savedAt: number; payload: T }> = [];

  // 1. IndexedDB (supports large PNG data URLs & full .pg2v rooms across tab closes)
  try {
    const idbRaw = await idbGet<unknown>(IDB_ROOM_KEY);
    const idbCand = unwrapCandidate<T>(idbRaw);
    if (idbCand) {
      candidates.push(idbCand);
    }
  } catch {
    // Ignore IDB errors
  }

  // 2. Pillowfort platform storage (supports sandboxed iframes & cloud sync)
  const pfCand = await loadFromPlatformStorage<T>();
  if (pfCand) {
    candidates.push(pfCand);
  }

  // 3. localStorage fallback (standalone browser without IDB)
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      const localCand = unwrapCandidate<T>(parsed);
      if (localCand) {
        candidates.push(localCand);
      }
    }
  } catch {
    // Ignore SecurityError inside sandboxed iframes
  }

  // 4. In-memory fallback
  const mem = memoryFallback.get(STORAGE_KEY);
  if (mem) {
    try {
      const parsed = JSON.parse(mem) as unknown;
      const memCand = unwrapCandidate<T>(parsed);
      if (memCand) {
        candidates.push(memCand);
      }
    } catch {
      // Ignore
    }
  }

  if (candidates.length === 0) {
    return defaultValue;
  }

  candidates.sort((a, b) => b.savedAt - a.savedAt);
  return candidates[0].payload;
}

// Serialized save queue so rapid updates never race out of order
let saveInFlight = false;
let queuedEnvelope: SavedEnvelope<unknown> | null = null;
let debounceTimer: number | null = null;
let lastSaveResolvers: Array<() => void> = [];

async function flushSaveQueue(): Promise<void> {
  if (saveInFlight) return;
  saveInFlight = true;
  try {
    while (queuedEnvelope) {
      const current = queuedEnvelope;
      queuedEnvelope = null;

      let serialized = '';
      try {
        serialized = JSON.stringify(current);
      } catch {
        continue;
      }

      memoryFallback.set(STORAGE_KEY, serialized);

      // Write full state (including all PNG data URLs) to IndexedDB first
      const idbOk = await idbSet(IDB_ROOM_KEY, current);

      // Also persist to Pillowfort storage when available (with chunking up to ~235KB)
      await saveToPlatformStorage(current, serialized);

      // Standalone localStorage backup if IDB wasn't available and payload fits safely
      if (!idbOk && serialized.length <= 2_500_000) {
        try {
          window.localStorage.setItem(STORAGE_KEY, serialized);
        } catch {
          // Ignore QuotaExceededError or SecurityError
        }
      }
    }
  } finally {
    saveInFlight = false;
    const resolvers = lastSaveResolvers;
    lastSaveResolvers = [];
    for (const resolve of resolvers) {
      resolve();
    }
  }
}

export function saveState<T>(value: T): Promise<void> {
  return saveStateImmediate(value);
}

export function saveStateImmediate<T>(value: T): Promise<void> {
  if (debounceTimer !== null) {
    window.clearTimeout(debounceTimer);
    debounceTimer = null;
  }

  queuedEnvelope = {
    __pfSaved: true,
    savedAt: Date.now(),
    payload: value,
  };

  return new Promise<void>((resolve) => {
    lastSaveResolvers.push(resolve);
    void flushSaveQueue();
  });
}

export function scheduleSaveState<T>(getValue: () => T, delayMs = 350): void {
  if (debounceTimer !== null) {
    window.clearTimeout(debounceTimer);
  }
  debounceTimer = window.setTimeout(() => {
    debounceTimer = null;
    void saveStateImmediate(getValue());
  }, delayMs);
}

export function flushPendingSave<T>(getValue: () => T): void {
  if (debounceTimer !== null) {
    window.clearTimeout(debounceTimer);
    debounceTimer = null;
  }
  void saveStateImmediate(getValue());
}

export function registerAutoSave(getSnapshot: () => unknown): () => void {
  const storage = typeof window !== 'undefined' ? window.pillowfort?.storage : undefined;
  if (storage?.onAutoSave) {
    return storage.onAutoSave(
      () => {
        const payload = getSnapshot();
        if (!payload) return undefined;
        const envelope: SavedEnvelope<unknown> = {
          __pfSaved: true,
          savedAt: Date.now(),
          payload,
        };
        try {
          const serialized = JSON.stringify(envelope);
          if (serialized.length <= MAX_SINGLE_KEY_CHARS) {
            return { [STORAGE_KEY]: envelope };
          }
          if (serialized.length <= MAX_TOTAL_PLATFORM_CHARS) {
            const entries: Record<string, unknown> = {};
            let idx = 0;
            for (let offset = 0; offset < serialized.length; offset += MAX_SINGLE_KEY_CHARS) {
              entries[`${CHUNK_PREFIX}${idx}`] = serialized.slice(
                offset,
                offset + MAX_SINGLE_KEY_CHARS
              );
              idx += 1;
            }
            entries[STORAGE_KEY] = {
              __pfChunked: true,
              version: 1,
              count: idx,
              savedAt: envelope.savedAt,
            } satisfies ChunkManifest;
            return entries;
          }
        } catch {
          // Ignore serialization errors
        }
        return undefined;
      },
      { intervalMs: 10000 }
    );
  }
  return () => {};
}

export async function saveCustomBgmState(bgm: SavedCustomBgm): Promise<boolean> {
  try {
    return await idbSet(IDB_BGM_KEY, bgm);
  } catch {
    return false;
  }
}

export async function loadCustomBgmState(): Promise<SavedCustomBgm | null> {
  try {
    const raw = await idbGet<SavedCustomBgm>(IDB_BGM_KEY);
    if (
      raw &&
      typeof raw === 'object' &&
      typeof raw.name === 'string' &&
      raw.buffer instanceof ArrayBuffer &&
      raw.buffer.byteLength > 0
    ) {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}

export async function clearCustomBgmState(): Promise<boolean> {
  try {
    return await idbDelete(IDB_BGM_KEY);
  } catch {
    return false;
  }
}
