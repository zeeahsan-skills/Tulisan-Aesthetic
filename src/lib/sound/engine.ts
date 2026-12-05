/**
 * Synthesized UI sound engine for Tulisan Aesthetic.
 *
 * All sounds are generated with the Web Audio API — no audio files, no
 * network requests. A single AudioContext is created lazily, only from
 * inside a user gesture (every call site is a click/key handler or an
 * effect chained to one), which keeps us inside browser autoplay rules.
 *
 * The engine has a hard gate: `soundGateEnabled` starts FALSE and is only
 * ever flipped by the SoundProvider in response to the user's stored /
 * toggled preference. Every playback path checks the gate first, so when
 * sound is OFF nothing in the app can make a noise, and turning it OFF
 * stops all future playback immediately.
 */

import {
  CLICK_KIND_MODIFIERS,
  THEME_CLICK_SOUNDS,
  type ClickKind,
  type PageTheme,
} from './themes';

export type SoundName = 'copy' | 'select' | 'open' | 'success' | 'toggleOn';

let soundGateEnabled = false;

/** Called exclusively by SoundProvider to mirror the user's preference. */
export function setSoundGate(enabled: boolean) {
  soundGateEnabled = enabled;
  if (!enabled) {
    // Silencing is immediate: a click tick that was scheduled a few
    // milliseconds ago must not fire after the user turned sound OFF.
    cancelPendingClick();
  }
}

/** Read by the provider's play helpers (the engine re-checks internally). */
export function isSoundGateEnabled() {
  return soundGateEnabled;
}

interface SynthNote {
  /** Oscillator frequency in Hz. */
  freq: number;
  /** Offset from the start of the sound, in seconds. */
  start: number;
  /** Note length in seconds. */
  dur: number;
  type: OscillatorType;
  /** Peak gain (kept deliberately low — these are whispers, not alerts). */
  gain: number;
}

/**
 * Tiny, premium-feeling blips: short sine/triangle notes with a fast
 * attack and a smooth exponential decay. Total length per sound ≤ 220ms.
 */
const SOUNDS: Record<SoundName, SynthNote[]> = {
  // Copy success: pleasant two-note tick (up a perfect fifth).
  copy: [
    { freq: 840, start: 0, dur: 0.07, type: 'sine', gain: 0.055 },
    { freq: 1260, start: 0.055, dur: 0.1, type: 'sine', gain: 0.045 },
  ],
  // Selection (tabs, suggestions, toggles): one soft tick.
  select: [{ freq: 620, start: 0, dur: 0.06, type: 'triangle', gain: 0.04 }],
  // Accordion / dropdown opening: even softer, lower tick.
  open: [{ freq: 470, start: 0, dur: 0.055, type: 'triangle', gain: 0.032 }],
  // Successful primary action: gentle rising pair.
  success: [
    { freq: 660, start: 0, dur: 0.08, type: 'sine', gain: 0.045 },
    { freq: 990, start: 0.07, dur: 0.12, type: 'sine', gain: 0.04 },
  ],
  // Confirmation heard right after the user enables sound: soft rising blip.
  toggleOn: [
    { freq: 540, start: 0, dur: 0.06, type: 'sine', gain: 0.05 },
    { freq: 810, start: 0.06, dur: 0.11, type: 'sine', gain: 0.045 },
  ],
};

/** Minimum gap between any two sounds, and between repeats of one sound. */
const MIN_GAP_MS = 80;

/**
 * Dedupe window between "specific" sounds (copy / select / open /
 * success / toggleOn) and the generic themed click layer: if a specific
 * sound played — or is about to play — for a click, the generic click
 * for that same interaction stays silent.
 */
const SPECIFIC_WINDOW_MS = 250;

/**
 * The themed click is deferred by this much so that a specific sound
 * triggered by the same click (synchronously, or a few ms later via an
 * effect — e.g. the Toast's copy sound) can claim the moment first.
 */
const CLICK_DELAY_MS = 90;

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let lastPlayedAt = 0;
let lastSpecificAt = 0;
let lastClickAt = 0;
let pendingClickTimer: ReturnType<typeof setTimeout> | null = null;
const lastPlayedByName = new Map<SoundName, number>();

/** Drop a themed click that has been scheduled but not yet played. */
export function cancelPendingClick() {
  if (pendingClickTimer !== null) {
    clearTimeout(pendingClickTimer);
    pendingClickTimer = null;
  }
}

function getAudioContext(): AudioContext | null {
  try {
    if (typeof window === 'undefined') return null;
    if (!audioCtx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return null;
      audioCtx = new Ctor();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.9;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      // Fire-and-forget: resume() returns a promise; playback scheduled
      // right after still lands because the context starts running
      // within the same user-gesture window.
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

/** Schedule a set of synth notes on the shared context, starting now. */
function scheduleNotes(notes: SynthNote[]) {
  const ctx = audioCtx;
  if (!ctx || !masterGain) return;
  try {
    const t0 = ctx.currentTime;
    for (const note of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = t0 + note.start;
      const end = start + note.dur;

      osc.type = note.type;
      osc.frequency.setValueAtTime(note.freq, start);

      // Fast attack, smooth exponential decay to (near) silence.
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(note.gain, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);

      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(start);
      osc.stop(end + 0.02);
    }
  } catch {
    // Audio is a garnish, never a blocker — swallow any engine error.
  }
}

/**
 * Play a named sound. No-ops silently when the gate is closed, when the
 * call is throttled, or when Web Audio is unavailable.
 */
export function playSound(name: SoundName) {
  if (!soundGateEnabled) return;

  const now = performance.now();
  if (now - lastPlayedAt < MIN_GAP_MS) return;
  if (now - (lastPlayedByName.get(name) ?? 0) < MIN_GAP_MS) return;

  const ctx = getAudioContext();
  if (!ctx || !masterGain) return;

  lastPlayedAt = now;
  lastPlayedByName.set(name, now);
  lastSpecificAt = now;
  // A specific sound always wins over a pending generic click tick.
  cancelPendingClick();

  scheduleNotes(SOUNDS[name]);
}

/**
 * Play the themed click for a page theme + click kind. This is the
 * generic layer underneath the specific sounds: it defers briefly and
 * re-checks the dedupe window before firing, so an interaction that
 * already produced (or is producing) its own sound never gets a second
 * one stacked on top. Rapid clicking can neither stack nor overlap —
 * at most one click may be pending, and the shared MIN_GAP throttle
 * applies across every sound the engine makes.
 */
export function playThemedClick(theme: PageTheme, kind: ClickKind) {
  if (!soundGateEnabled) return;

  const now = performance.now();
  if (now - lastSpecificAt < SPECIFIC_WINDOW_MS) return;
  if (pendingClickTimer !== null) return;

  // Create/resume the context NOW, inside the click's gesture window —
  // by the time the deferred tick fires we are outside it, and a fresh
  // context created there could stay suspended.
  if (!getAudioContext()) return;

  pendingClickTimer = setTimeout(() => {
    pendingClickTimer = null;
    if (!soundGateEnabled) return;

    const t = performance.now();
    // A specific sound claimed this click while we were waiting.
    if (t - lastSpecificAt < SPECIFIC_WINDOW_MS) return;
    if (t - lastPlayedAt < MIN_GAP_MS) return;
    if (t - lastClickAt < MIN_GAP_MS) return;
    if (!audioCtx || !masterGain) return;

    lastPlayedAt = t;
    lastClickAt = t;

    const spec = THEME_CLICK_SOUNDS[theme];
    const mod = CLICK_KIND_MODIFIERS[kind];
    const gain = Math.min(spec.gain * mod.gainMul, 0.05);
    const notes: SynthNote[] = [
      {
        freq: spec.freq * mod.freqMul,
        start: 0,
        dur: spec.dur,
        type: spec.type,
        gain,
      },
    ];
    if (spec.echo) {
      notes.push({
        freq: spec.freq * mod.freqMul * spec.echo.freqMul,
        start: spec.echo.start,
        dur: spec.dur * 0.9,
        type: spec.type,
        gain: Math.min(gain * spec.echo.gainMul, 0.05),
      });
    }
    scheduleNotes(notes);
  }, CLICK_DELAY_MS);
}
