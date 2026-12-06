import Phaser from 'phaser';
import { clearCustomBgmState, loadCustomBgmState, saveCustomBgmState } from './platform';

export type SfxName = 'click' | 'place' | 'pet' | 'feed' | 'charge' | 'shutter' | 'swap';

function readFileAsArrayBuffer(file: File): Promise<ArrayBuffer | null> {
  if (typeof file.arrayBuffer === 'function') {
    return file.arrayBuffer().catch(() => null);
  }
  return new Promise((resolve) => {
    try {
      const reader = new FileReader();
      reader.onload = () => {
        resolve(reader.result instanceof ArrayBuffer ? reader.result : null);
      };
      reader.onerror = () => resolve(null);
      reader.readAsArrayBuffer(file);
    } catch {
      resolve(null);
    }
  });
}

type GuardedAudioContext = AudioContext & { __pfResumeGuarded?: boolean };

export function guardPhaserAudioContext(soundManager: unknown): void {
  try {
    const mgr = soundManager as { context?: GuardedAudioContext } | undefined;
    const ctx = mgr?.context;
    if (!ctx || typeof ctx.resume !== 'function' || ctx.__pfResumeGuarded) {
      return;
    }
    const origResume = ctx.resume.bind(ctx);
    ctx.__pfResumeGuarded = true;
    ctx.resume = () => {
      try {
        if (ctx.state === 'closed') {
          return Promise.resolve();
        }
        const res = origResume();
        if (res && typeof res.catch === 'function') {
          return res.catch(() => {
            // Guard against Safari InvalidStateError: Failed to start the audio device
          });
        }
        return Promise.resolve();
      } catch {
        return Promise.resolve();
      }
    };
  } catch {
    // Ignore when Web Audio is unavailable
  }
}

export class AudioManager {
  private scene: Phaser.Scene;
  private bgm?: Phaser.Sound.BaseSound;
  private customAudio?: HTMLAudioElement;
  private customObjectUrl: string | null = null;
  private customTrackName: string | null = null;
  private customAudioBuffer: ArrayBuffer | null = null;
  private customAudioMime = 'audio/mpeg';
  private muted = false;
  private started = false;
  private bgmPaused = false;
  private bgmLoop = true;
  private bgmVolume = 0.34;
  private listeners = new Set<() => void>();

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    guardPhaserAudioContext(this.scene.sound);
  }

  public onChange(cb: () => void): () => void {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private emitChange(): void {
    for (const cb of this.listeners) {
      cb();
    }
  }

  private ensureContextReady(): boolean {
    guardPhaserAudioContext(this.scene.sound);
    try {
      const mgr = this.scene.sound as unknown as { context?: AudioContext; locked?: boolean };
      const ctx = mgr?.context;
      if (ctx) {
        if (ctx.state === 'closed') {
          return false;
        }
        if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
          void Promise.resolve(ctx.resume()).catch(() => {
            // Guard against Safari InvalidStateError
          });
        }
      }
    } catch {
      return false;
    }
    return true;
  }

  private safePlayCustomAudio(): Promise<boolean> {
    if (!this.customAudio) return Promise.resolve(false);
    try {
      this.customAudio.loop = this.bgmLoop;
      this.customAudio.volume = this.bgmVolume;
      this.customAudio.muted = this.muted;
      const playRes = this.customAudio.play();
      return Promise.resolve(playRes)
        .then(() => true)
        .catch(() => false);
    } catch {
      return Promise.resolve(false);
    }
  }

  private revokeCustomAudio(): void {
    if (this.customAudio) {
      try {
        this.customAudio.onended = null;
        this.customAudio.onerror = null;
        this.customAudio.pause();
        this.customAudio.removeAttribute('src');
        this.customAudio.load();
      } catch {
        // Ignore cleanup errors
      }
      this.customAudio = undefined;
    }
    if (this.customObjectUrl) {
      const oldUrl = this.customObjectUrl;
      this.customObjectUrl = null;
      try {
        URL.revokeObjectURL(oldUrl);
      } catch {
        // Ignore revoke errors
      }
    }
    this.customTrackName = null;
    this.customAudioBuffer = null;
  }

  private ensureDefaultBgmInstance(): void {
    if (this.bgm) return;
    if (!this.scene.cache.audio.exists('bgm_cozy')) return;
    this.bgm = this.scene.sound.add('bgm_cozy', {
      loop: this.bgmLoop,
      volume: this.bgmVolume,
    });
    this.bgm.on('complete', () => {
      if (!this.bgmLoop && !this.customAudio) {
        this.bgmPaused = true;
        this.emitChange();
      }
    });
  }

  public unlockAndStartBgm(): void {
    this.ensureContextReady();

    if (this.customAudio) {
      this.started = true;
      if (!this.bgmPaused && this.customAudio.paused) {
        void this.safePlayCustomAudio().then((ok) => {
          if (ok) this.emitChange();
        });
      }
      return;
    }

    if (this.bgmPaused) return;

    if (this.started) {
      if (this.bgm && !this.bgm.isPlaying && !this.muted) {
        try {
          if (this.bgm.isPaused) {
            this.bgm.resume();
          } else {
            this.bgm.play({ loop: this.bgmLoop, volume: this.bgmVolume });
          }
        } catch {
          // Ignore audio device errors
        }
      }
      return;
    }

    this.started = true;
    try {
      this.ensureDefaultBgmInstance();
      if (this.bgm && !this.muted) {
        this.bgm.play({ loop: this.bgmLoop, volume: this.bgmVolume });
      }
    } catch {
      // Audio context may still be locked or unavailable
    }
  }

  private persistCurrentCustomBgm(): void {
    if (!this.customAudioBuffer || !this.customTrackName) return;
    void saveCustomBgmState({
      name: this.customTrackName,
      type: this.customAudioMime,
      buffer: this.customAudioBuffer,
      loop: this.bgmLoop,
      volume: this.bgmVolume,
      savedAt: Date.now(),
    });
  }

  public async restoreSavedCustomBgm(): Promise<boolean> {
    const saved = await loadCustomBgmState();
    if (!saved) return false;
    let url = '';
    try {
      const blob = new Blob([saved.buffer], { type: saved.type || 'audio/mpeg' });
      url = URL.createObjectURL(blob);
    } catch {
      return false;
    }

    this.revokeCustomAudio();
    this.bgmLoop = typeof saved.loop === 'boolean' ? saved.loop : true;
    this.bgmVolume = Math.max(0, Math.min(1, Number.isFinite(saved.volume) ? saved.volume : 0.34));

    const audio = new Audio();
    audio.preload = 'auto';
    audio.loop = this.bgmLoop;
    audio.volume = this.bgmVolume;
    audio.muted = this.muted;
    audio.src = url;
    audio.onended = () => {
      if (!this.bgmLoop && this.customAudio === audio) {
        this.bgmPaused = true;
        this.emitChange();
      }
    };

    this.customAudio = audio;
    this.customObjectUrl = url;
    this.customTrackName = saved.name || 'Custom BGM';
    this.customAudioBuffer = saved.buffer;
    this.customAudioMime = saved.type || 'audio/mpeg';
    this.bgmPaused = false;
    this.emitChange();
    return true;
  }

  public async loadCustomBgm(file: File): Promise<{ ok: boolean; blocked: boolean }> {
    const bufferPromise = readFileAsArrayBuffer(file);
    let url = '';
    try {
      url = URL.createObjectURL(file);
    } catch {
      return { ok: false, blocked: false };
    }

    // Stop built-in Phaser BGM cleanly
    try {
      if (this.bgm && (this.bgm.isPlaying || this.bgm.isPaused)) {
        this.bgm.stop();
      }
    } catch {
      // Ignore
    }

    this.revokeCustomAudio();

    const audio = new Audio();
    audio.preload = 'auto';
    audio.loop = this.bgmLoop;
    audio.volume = this.bgmVolume;
    audio.muted = this.muted;
    audio.src = url;

    let loadErrored = false;
    audio.onended = () => {
      if (!this.bgmLoop && this.customAudio === audio) {
        this.bgmPaused = true;
        this.emitChange();
      }
    };
    audio.onerror = () => {
      loadErrored = true;
    };

    this.customAudio = audio;
    this.customObjectUrl = url;
    this.customTrackName = file.name || 'Custom BGM';
    this.customAudioMime = file.type || 'audio/mpeg';
    this.started = true;
    this.bgmPaused = false;

    const persistBuffer = async () => {
      const buf = await bufferPromise;
      if (buf && buf.byteLength > 0 && this.customAudio === audio) {
        this.customAudioBuffer = buf;
        this.persistCurrentCustomBgm();
      }
    };

    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        await playPromise;
      }
      if (loadErrored || audio.error) {
        this.revokeCustomAudio();
        this.emitChange();
        return { ok: false, blocked: false };
      }
      void persistBuffer();
      this.emitChange();
      return { ok: true, blocked: false };
    } catch (err) {
      const errName = (err as { name?: string })?.name || '';
      if (loadErrored || audio.error || errName === 'NotSupportedError') {
        this.revokeCustomAudio();
        this.emitChange();
        return { ok: false, blocked: false };
      }
      // Safari / mobile browsers may block playback if gesture token expired in async file picker
      this.bgmPaused = true;
      void persistBuffer();
      this.emitChange();
      return { ok: true, blocked: true };
    }
  }

  public clearCustomBgm(): void {
    this.revokeCustomAudio();
    void clearCustomBgmState();
    if (!this.bgmPaused && !this.muted && this.started) {
      if (this.ensureContextReady()) {
        try {
          this.ensureDefaultBgmInstance();
          if (this.bgm && !this.bgm.isPlaying) {
            this.bgm.play({ loop: this.bgmLoop, volume: this.bgmVolume });
          }
        } catch {
          // Ignore
        }
      }
    }
    this.emitChange();
  }

  public toggleBgmPlayPause(): boolean {
    this.ensureContextReady();

    if (this.customAudio) {
      if (!this.bgmPaused && !this.customAudio.paused) {
        try {
          this.customAudio.pause();
        } catch {
          // Ignore
        }
        this.bgmPaused = true;
      } else {
        this.bgmPaused = false;
        this.started = true;
        void this.safePlayCustomAudio().then((ok) => {
          if (!ok) {
            this.bgmPaused = true;
          }
          this.emitChange();
        });
      }
      this.emitChange();
      return !this.bgmPaused;
    }

    if (!this.started) {
      this.bgmPaused = false;
      this.unlockAndStartBgm();
      this.emitChange();
      return !this.bgmPaused;
    }

    try {
      this.ensureDefaultBgmInstance();
      if (this.bgm) {
        if (!this.bgmPaused && this.bgm.isPlaying) {
          this.bgm.pause();
          this.bgmPaused = true;
        } else {
          this.bgmPaused = false;
          if (!this.muted) {
            if (this.bgm.isPaused) {
              this.bgm.resume();
            } else {
              this.bgm.play({ loop: this.bgmLoop, volume: this.bgmVolume });
            }
          }
        }
      }
    } catch {
      // Ignore
    }
    this.emitChange();
    return !this.bgmPaused;
  }

  public setBgmLoop(loop: boolean): void {
    this.bgmLoop = loop;
    if (this.customAudio) {
      this.customAudio.loop = loop;
    }
    if (this.bgm) {
      try {
        const b = this.bgm as unknown as { setLoop?: (v: boolean) => void; loop?: boolean };
        if (typeof b.setLoop === 'function') {
          b.setLoop(loop);
        } else {
          b.loop = loop;
        }
      } catch {
        // Ignore
      }
    }
    this.persistCurrentCustomBgm();
    this.emitChange();
  }

  public setBgmVolume(volume: number): void {
    const clamped = Math.max(0, Math.min(1, Number.isFinite(volume) ? volume : 0.34));
    this.bgmVolume = clamped;
    if (this.customAudio) {
      try {
        this.customAudio.volume = clamped;
      } catch {
        // Ignore on read-only iOS Safari volume
      }
    }
    if (this.bgm) {
      try {
        const b = this.bgm as unknown as { setVolume?: (v: number) => void; volume?: number };
        if (typeof b.setVolume === 'function') {
          b.setVolume(clamped);
        } else {
          b.volume = clamped;
        }
      } catch {
        // Ignore
      }
    }
    this.persistCurrentCustomBgm();
    this.emitChange();
  }

  public getBgmTrackName(): string | null {
    return this.customTrackName;
  }

  public hasCustomBgm(): boolean {
    return Boolean(this.customAudio);
  }

  public isBgmPaused(): boolean {
    return this.bgmPaused;
  }

  public isBgmPlaying(): boolean {
    if (this.bgmPaused) return false;
    if (this.customAudio) {
      return !this.customAudio.paused;
    }
    return Boolean(this.bgm?.isPlaying);
  }

  public isBgmLoop(): boolean {
    return this.bgmLoop;
  }

  public getBgmVolume(): number {
    return this.bgmVolume;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    try {
      this.scene.sound.mute = muted;
      if (this.customAudio) {
        this.customAudio.muted = muted;
      }
      if (!muted && this.started && !this.bgmPaused) {
        if (this.customAudio) {
          if (this.customAudio.paused) {
            void this.safePlayCustomAudio();
          }
        } else if (this.bgm && !this.bgm.isPlaying) {
          if (this.ensureContextReady()) {
            if (this.bgm.isPaused) {
              this.bgm.resume();
            } else {
              this.bgm.play({ loop: this.bgmLoop, volume: this.bgmVolume });
            }
          }
        }
      }
    } catch {
      // Ignore
    }
    this.emitChange();
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public playSfx(name: SfxName): void {
    if (this.muted) return;
    if (!this.ensureContextReady()) return;
    try {
      const key = `sfx_${name}`;
      if (this.scene.cache.audio.exists(key)) {
        const vol =
          name === 'click'
            ? 0.35
            : name === 'pet' || name === 'feed' || name === 'charge'
            ? 0.52
            : 0.45;
        this.scene.sound.play(key, { volume: vol });
      }
    } catch {
      // Ignore audio errors
    }
  }

  public dispose(): void {
    this.revokeCustomAudio();
    this.listeners.clear();
  }
}
