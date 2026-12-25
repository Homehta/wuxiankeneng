/**
 * Web Audio API 轻量级互动音效（无需外部音频文件）
 */

window.EI = window.EI || {};
(function () {
class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  _ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _playTone(freq, duration, type = 'sine', volume = 0.14, delay = 0) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this._playTone(540, 0.06, 'triangle', 0.08);
  }

  startRecord() {
    this._playTone(440, 0.08, 'sine', 0.12, 0);
    this._playTone(660, 0.12, 'sine', 0.14, 0.07);
  }

  stopRecord() {
    this._playTone(520, 0.08, 'sine', 0.1, 0);
  }

  energyCharge() {
    this._playTone(523.25, 0.1, 'triangle', 0.14, 0);
    this._playTone(659.25, 0.1, 'triangle', 0.14, 0.08);
    this._playTone(783.99, 0.16, 'triangle', 0.15, 0.16);
  }

  perfect() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => this._playTone(f, 0.18, 'triangle', 0.15, i * 0.075));
  }

  tryAgain() {
    this._playTone(360, 0.14, 'sine', 0.12, 0);
    this._playTone(300, 0.2, 'sine', 0.11, 0.12);
  }

  bossVictory() {
    const melody = [523.25, 659.25, 783.99, 659.25, 1046.5];
    const delays = [0, 0.1, 0.2, 0.3, 0.42];
    melody.forEach((f, i) => this._playTone(f, 0.24, 'triangle', 0.16, delays[i]));
  }
}

window.EI.soundFX = new SoundFX();
})();
