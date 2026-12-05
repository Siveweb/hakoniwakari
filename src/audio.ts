import Phaser from 'phaser';

export type SfxName = 'click' | 'place' | 'pet' | 'feed' | 'shutter' | 'swap';

export class AudioManager {
  private scene: Phaser.Scene;
  private bgm?: Phaser.Sound.BaseSound;
  private muted = false;
  private started = false;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  public unlockAndStartBgm(): void {
    if (this.started) {
      if (this.bgm && !this.bgm.isPlaying && !this.muted) {
        this.bgm.play({ loop: true, volume: 0.34 });
      }
      return;
    }
    this.started = true;
    try {
      if (this.scene.cache.audio.exists('bgm_cozy')) {
        this.bgm = this.scene.sound.add('bgm_cozy', { loop: true, volume: 0.34 });
        if (!this.muted) {
          this.bgm.play();
        }
      }
    } catch {
      // Audio context may still be locked in headless environment
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    try {
      this.scene.sound.mute = muted;
      if (!muted && this.started && this.bgm && !this.bgm.isPlaying) {
        this.bgm.play({ loop: true, volume: 0.34 });
      }
    } catch {
      // Ignore
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public playSfx(name: SfxName): void {
    if (this.muted) return;
    try {
      const key = `sfx_${name}`;
      if (this.scene.cache.audio.exists(key)) {
        const vol = name === 'click' ? 0.35 : name === 'pet' || name === 'feed' ? 0.52 : 0.45;
        this.scene.sound.play(key, { volume: vol });
      }
    } catch {
      // Ignore audio errors
    }
  }
}
