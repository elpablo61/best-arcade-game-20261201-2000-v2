// Nova Harvest: all sound is synthesized with WebAudio. No audio files, no network.
export class SoundBank {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
  }

  tone(freq, dur, type, vol, slideTo) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  catchShard(combo) {
    const base = 520 + Math.min(combo, 8) * 60;
    this.tone(base, 0.12, 'sine', 0.16, base * 1.6);
  }

  crystal() {
    this.tone(880, 0.1, 'triangle', 0.18, 1320);
    setTimeout(() => this.tone(1320, 0.16, 'triangle', 0.14, 1760), 70);
  }

  nearMiss() {
    this.tone(300, 0.08, 'square', 0.06, 520);
  }

  dash() {
    this.tone(220, 0.18, 'sawtooth', 0.08, 660);
  }

  meteorHit() {
    this.tone(160, 0.35, 'sawtooth', 0.22, 40);
    this.tone(90, 0.3, 'square', 0.12, 30);
  }

  waveUp() {
    this.tone(440, 0.1, 'triangle', 0.14, 440);
    setTimeout(() => this.tone(660, 0.14, 'triangle', 0.14, 660), 90);
  }

  gameOver() {
    const notes = [392, 311, 233, 175];
    notes.forEach((f, i) => setTimeout(() => this.tone(f, 0.28, 'triangle', 0.16), i * 170));
  }

  click() {
    this.tone(700, 0.06, 'sine', 0.12, 900);
  }
}
