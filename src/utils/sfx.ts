// Ringan & bebas aset eksternal: Web Audio API synthesizer untuk SFX taktil + fallback loop kaset retro.

class RetroSfxEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public unlock() {
    this.ensureContext();
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
  }

  public getContext(): AudioContext | null {
    return this.ensureContext();
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    volume = 0.08,
    delay = 0,
    slideTo?: number
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public click() {
    this.playTone(520, 0.045, 'square', 0.04, 0, 280);
  }

  public powerOn() {
    this.playTone(220, 0.12, 'triangle', 0.08, 0, 440);
    this.playTone(660, 0.14, 'square', 0.04, 0.08, 880);
  }

  public openModal() {
    this.playTone(392, 0.07, 'triangle', 0.06, 0);
    this.playTone(523.25, 0.09, 'triangle', 0.06, 0.05);
  }

  public flip() {
    this.playTone(340, 0.05, 'triangle', 0.05, 0, 560);
  }

  public catchGood(combo = 1) {
    const pitch = Math.min(880, 440 + combo * 35);
    this.playTone(pitch, 0.08, 'square', 0.045, 0, pitch * 1.25);
  }

  public catchBad() {
    this.playTone(190, 0.14, 'sawtooth', 0.05, 0, 110);
  }

  public matchPair() {
    this.playTone(523.25, 0.09, 'triangle', 0.07, 0);
    this.playTone(659.25, 0.11, 'triangle', 0.07, 0.07);
  }

  public win() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => this.playTone(n, 0.16, 'triangle', 0.07, idx * 0.09));
  }
}

export const sfx = new RetroSfxEngine();
