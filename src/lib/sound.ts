/**
 * Subtle sci-fi Web Audio API synthesizer for AMTECH JavaScript World.
 * Pure client-side synthesis — no external audio files required.
 */

const MUTE_KEY = 'amtech_js_world_muted_v1';

let audioCtx: AudioContext | null = null;
let muted = readInitialMute();

function readInitialMute(): boolean {
  try {
    return window.localStorage.getItem(MUTE_KEY) === 'true';
  } catch {
    return false;
  }
}

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundMuted(): boolean {
  return muted;
}

export function setSoundMuted(next: boolean): void {
  muted = next;
  try {
    window.localStorage.setItem(MUTE_KEY, String(next));
  } catch {
    // Ignore storage errors
  }
  if (!next) {
    // Tiny confirmation chirp when unmuting
    tone({
      freq: 520,
      endFreq: 760,
      duration: 0.09,
      type: 'sine',
      gain: 0.045,
      delay: 0,
    });
  }
}

interface ToneOptions {
  freq: number;
  endFreq?: number;
  duration: number;
  type?: OscillatorType;
  gain?: number;
  delay?: number;
}

function tone({
  freq,
  endFreq,
  duration,
  type = 'sine',
  gain = 0.05,
  delay = 0,
}: ToneOptions): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(endFreq, 20),
      now + duration
    );
  }

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2400, now);

  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.linearRampToValueAtTime(gain, now + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  filter.connect(amp);
  amp.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClick(): void {
  if (muted) return;
  tone({
    freq: 640,
    endFreq: 920,
    duration: 0.048,
    type: 'triangle',
    gain: 0.032,
  });
}

export function playRun(): void {
  if (muted) return;
  tone({
    freq: 360,
    endFreq: 540,
    duration: 0.08,
    type: 'sine',
    gain: 0.04,
  });
}

export function playError(): void {
  if (muted) return;
  tone({
    freq: 220,
    endFreq: 165,
    duration: 0.14,
    type: 'triangle',
    gain: 0.045,
  });
  tone({
    freq: 175,
    endFreq: 120,
    duration: 0.16,
    type: 'sine',
    gain: 0.04,
    delay: 0.08,
  });
}

export function playSuccess(): void {
  if (muted) return;
  // Crisp C5 - E5 - G5 ascending sci-fi triad
  tone({ freq: 523.25, duration: 0.14, type: 'triangle', gain: 0.055, delay: 0 });
  tone({ freq: 659.25, duration: 0.16, type: 'triangle', gain: 0.055, delay: 0.075 });
  tone({ freq: 783.99, duration: 0.28, type: 'sine', gain: 0.06, delay: 0.15 });
}

export function playLevelUp(): void {
  if (muted) return;
  // Ascending G4 - B4 - D5 - G5 harmonic flourish
  tone({ freq: 392.0, duration: 0.18, type: 'triangle', gain: 0.055, delay: 0 });
  tone({ freq: 493.88, duration: 0.18, type: 'triangle', gain: 0.055, delay: 0.08 });
  tone({ freq: 587.33, duration: 0.2, type: 'triangle', gain: 0.06, delay: 0.16 });
  tone({ freq: 783.99, duration: 0.42, type: 'sine', gain: 0.065, delay: 0.24 });
  tone({ freq: 1174.66, duration: 0.36, type: 'sine', gain: 0.03, delay: 0.26 });
}

export function playBadgeUnlock(): void {
  if (muted) return;
  // Crystalline dual-voice E major sci-fi chime
  tone({ freq: 659.25, duration: 0.22, type: 'sine', gain: 0.055, delay: 0 });
  tone({ freq: 830.61, duration: 0.22, type: 'sine', gain: 0.05, delay: 0.09 });
  tone({ freq: 987.77, duration: 0.24, type: 'triangle', gain: 0.05, delay: 0.18 });
  tone({ freq: 1318.51, duration: 0.52, type: 'sine', gain: 0.06, delay: 0.27 });
  tone({ freq: 1975.53, duration: 0.38, type: 'sine', gain: 0.025, delay: 0.3 });
}
