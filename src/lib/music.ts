/**
 * A tiny zero-asset music box.
 * "Jingle Bells" (public domain) is synthesized with the Web Audio API so the
 * whole app works offline and ships without a single audio file.
 */

const BEAT = 60 / 112;
const LOOP_BEATS = 64;

type Note = [midi: number, beat: number, length: number];

const MELODY: Note[] = [
  // E E E | E E E | E G C D | E
  [76, 0, 1], [76, 1, 1], [76, 2, 1.9],
  [76, 4, 1], [76, 5, 1], [76, 6, 1.9],
  [76, 8, 1], [79, 9, 1], [72, 10, 1], [74, 11, 1],
  [76, 12, 3.6],
  // F F F F | F E E E | E D D E | D ... G
  [77, 16, 0.9], [77, 17, 0.9], [77, 18, 0.9], [77, 19, 0.9],
  [77, 20, 1], [76, 21, 1], [76, 22, 1.9],
  [76, 24, 1], [74, 25, 1], [74, 26, 1], [76, 27, 1],
  [74, 28, 2.8], [79, 31, 0.9],
  // E E E | E E E | E G C D | E
  [76, 32, 1], [76, 33, 1], [76, 34, 1.9],
  [76, 36, 1], [76, 37, 1], [76, 38, 1.9],
  [76, 40, 1], [79, 41, 1], [72, 42, 1], [74, 43, 1],
  [76, 44, 3.6],
  // F F F F | F E E E | G G F D | C
  [77, 48, 0.9], [77, 49, 0.9], [77, 50, 0.9], [77, 51, 0.9],
  [77, 52, 1], [76, 53, 1], [76, 54, 1.9],
  [79, 56, 1], [79, 57, 1], [77, 58, 1], [74, 59, 1],
  [72, 60, 3.9],
];

const CHORDS: Record<'C' | 'F' | 'G', number[]> = {
  C: [48, 55, 64],
  F: [53, 60, 65],
  G: [55, 62, 67],
};

const BASS: Record<'C' | 'F' | 'G', number> = { C: 36, F: 41, G: 43 };

const PROGRESSION: Array<'C' | 'F' | 'G'> = [
  'C', 'C', 'C', 'C',
  'F', 'C', 'G', 'G',
  'C', 'C', 'C', 'C',
  'F', 'C', 'G', 'C',
];

function hz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class MusicEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private timer: number | null = null;
  private nextLoopAt = 0;
  private enabled = false;

  private ensure(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      try {
        this.ctx = new AC();
      } catch {
        return null;
      }
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);
      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 0.9;
      this.sfxBus.connect(this.master);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  enableFromGesture(): void {
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    this.enabled = true;
    const now = ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(0.8, now, 0.08);
    this.startMusic();
  }

  setEnabled(on: boolean): void {
    if (on) {
      this.enableFromGesture();
    } else {
      this.enabled = false;
      const ctx = this.ctx;
      if (ctx && this.master) {
        this.master.gain.cancelScheduledValues(ctx.currentTime);
        this.master.gain.setTargetAtTime(0, ctx.currentTime, 0.06);
      }
      this.stopMusic();
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  private startMusic(): void {
    const ctx = this.ctx;
    if (!ctx || !this.master || this.musicBus) return;
    if (this.timer !== null) window.clearInterval(this.timer);

    const bus = ctx.createGain();
    bus.gain.value = 0;
    bus.connect(this.master);
    bus.gain.setTargetAtTime(1, ctx.currentTime, 0.4);
    this.musicBus = bus;

    this.nextLoopAt = ctx.currentTime + 0.18;
    const tick = () => {
      if (!this.ctx || !this.musicBus) return;
      while (this.nextLoopAt < this.ctx.currentTime + 1.2) {
        this.scheduleLoop(this.musicBus, this.nextLoopAt);
        this.nextLoopAt += LOOP_BEATS * BEAT;
      }
    };
    tick();
    this.timer = window.setInterval(tick, 450);
  }

  private stopMusic(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    const ctx = this.ctx;
    const bus = this.musicBus;
    this.musicBus = null;
    if (ctx && bus) {
      const now = ctx.currentTime;
      bus.gain.cancelScheduledValues(now);
      bus.gain.setTargetAtTime(0, now, 0.08);
      window.setTimeout(() => {
        try {
          bus.disconnect();
        } catch {
          /* already disconnected */
        }
      }, 500);
    }
  }

  private bell(destination: AudioNode, midi: number, when: number, gain: number, decay: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const freq = hz(midi);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.exponentialRampToValueAtTime(gain, when + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, when + decay);
    osc.connect(env);
    env.connect(destination);
    osc.start(when);
    osc.stop(when + decay + 0.06);

    const shimmer = ctx.createOscillator();
    shimmer.type = 'sine';
    shimmer.frequency.value = freq * 2.004;
    const shimmerEnv = ctx.createGain();
    shimmerEnv.gain.setValueAtTime(0.0001, when);
    shimmerEnv.gain.exponentialRampToValueAtTime(gain * 0.2, when + 0.006);
    shimmerEnv.gain.exponentialRampToValueAtTime(0.0001, when + decay * 0.45);
    shimmer.connect(shimmerEnv);
    shimmerEnv.connect(destination);
    shimmer.start(when);
    shimmer.stop(when + decay * 0.45 + 0.06);
  }

  private pad(destination: AudioNode, midi: number, when: number, gain: number, length: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = hz(midi);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(gain, when + 0.55);
    env.gain.setValueAtTime(gain, when + Math.max(0.6, length - 0.5));
    env.gain.linearRampToValueAtTime(0.0001, when + length + 0.7);
    osc.connect(env);
    env.connect(destination);
    osc.start(when);
    osc.stop(when + length + 0.8);
  }

  private scheduleLoop(destination: AudioNode, start: number): void {
    for (const [midi, beat, length] of MELODY) {
      this.bell(destination, midi, start + beat * BEAT, 0.085, Math.max(1.1, length * BEAT * 1.7));
    }
    PROGRESSION.forEach((chord, bar) => {
      const at = start + bar * 4 * BEAT;
      const length = 4 * BEAT;
      for (const tone of CHORDS[chord]) {
        this.pad(destination, tone, at, 0.017, length);
      }
      this.pad(destination, BASS[chord], at, 0.024, length);
    });
  }

  private sfxAllowed(): boolean {
    return this.enabled && !!this.ctx && !!this.sfxBus;
  }

  doorChime(): void {
    if (!this.sfxAllowed() || !this.ctx || !this.sfxBus) return;
    const t = this.ctx.currentTime + 0.02;
    [76, 79, 84, 88].forEach((midi, i) => this.bell(this.sfxBus!, midi, t + i * 0.085, 0.1, 1.5));
  }

  sparkle(): void {
    if (!this.sfxAllowed() || !this.ctx || !this.sfxBus) return;
    const t = this.ctx.currentTime + 0.02;
    [88, 91, 96, 93, 100].forEach((midi, i) => this.bell(this.sfxBus!, midi, t + i * 0.07, 0.06, 1.1));
  }

  pop(): void {
    if (!this.sfxAllowed() || !this.ctx || !this.sfxBus) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + 0.01;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.exponentialRampToValueAtTime(620, t + 0.11);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(0.09, t + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    osc.connect(env);
    env.connect(this.sfxBus);
    osc.start(t);
    osc.stop(t + 0.25);
  }

  shake(): void {
    if (!this.sfxAllowed() || !this.ctx || !this.sfxBus) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + 0.01;
    const duration = 0.55;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const fade = Math.sin((i / data.length) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * fade;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, t);
    filter.frequency.exponentialRampToValueAtTime(1900, t + duration);
    filter.Q.value = 0.9;
    const env = ctx.createGain();
    env.gain.value = 0.07;
    source.connect(filter);
    filter.connect(env);
    env.connect(this.sfxBus);
    source.start(t);
    this.bell(this.sfxBus, 96, t + 0.08, 0.035, 0.7);
    this.bell(this.sfxBus, 103, t + 0.22, 0.025, 0.6);
  }
}

export const music = new MusicEngine();
