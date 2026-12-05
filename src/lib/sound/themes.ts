/**
 * Page themes + click-kind tuning for the themed click layer.
 *
 * Ahsan's request: when sound is ON, clicks should make a sound that
 * FITS the page — font pages, symbol pages, game pages and so on each
 * get their own subtle variation. This module is pure data + a pure
 * route→theme function (no DOM, no imports) so it can be unit-tested
 * in plain Node and reused by the engine.
 *
 * Every sound stays inside the engine's whisper range (peak gain
 * ≤ 0.05 before the master gain): the differences are small shifts of
 * pitch, waveform and decay — seasoning, not cartoon sound effects.
 */

export type PageTheme =
  | 'font'
  | 'platform'
  | 'game'
  | 'simbol'
  | 'blog'
  | 'tools'
  | 'home';

/**
 * What sort of interactive element received the click. Clicks with no
 * interactive ancestor (empty space / page background) are not a kind
 * at all — they stay silent and never reach this layer.
 */
export type ClickKind = 'link' | 'button' | 'card' | 'tab' | 'accordion';

const GAME_SLUGS = new Set([
  'free-fire',
  'pubg-mobile',
  'mobile-legends',
  'roblox',
  'cod-mobile',
  'valorant',
]);

/**
 * Map a URL pathname to its page theme. Derived from the pathname at
 * click time, so it works on every route with zero per-page wiring.
 */
export function getPageTheme(pathname: string): PageTheme {
  const path = (pathname || '/').split(/[?#]/)[0];
  const segments = path.split('/').filter(Boolean);
  if (segments.length === 0) return 'home';

  const [first, second] = segments;
  switch (first) {
    case 'font':
      // The blank-text generator lives under /font/ but is a tool.
      return second === 'tulisan-kosong' ? 'tools' : 'font';
    case 'platform':
      return 'platform';
    case 'simbol':
      return 'simbol';
    case 'blog':
      return 'blog';
    case 'copas-font':
    case 'penghitung-kata':
      return 'tools';
    case 'game':
      return 'game';
    default:
      return GAME_SLUGS.has(first) ? 'game' : 'home';
  }
}

export interface ThemeClickSpec {
  /** Base oscillator frequency in Hz. */
  freq: number;
  type: OscillatorType;
  /** Note length in seconds. */
  dur: number;
  /** Peak gain — deliberately tiny. */
  gain: number;
  /**
   * Optional second note (a harmonic sparkle or a falling "pop" tail),
   * expressed relative to the base note.
   */
  echo?: { freqMul: number; start: number; gainMul: number };
}

/**
 * One click voice per page theme:
 * - font:     bright, crisp tick — the "typeface" pages feel sharp.
 * - simbol:   highest voice + a faint harmonic sparkle on top.
 * - game:     low, round pop with a falling tail — playful but muted.
 * - platform: mid-range tick, neutral and social.
 * - blog:     mellow sine with a longer, softer decay — reading pages.
 * - tools:    plain neutral tick — utility pages stay businesslike.
 * - home:     soft all-purpose tick for the homepage and the rest.
 */
export const THEME_CLICK_SOUNDS: Record<PageTheme, ThemeClickSpec> = {
  font: { freq: 880, type: 'triangle', dur: 0.055, gain: 0.036 },
  simbol: {
    freq: 1318,
    type: 'sine',
    dur: 0.06,
    gain: 0.026,
    echo: { freqMul: 1.5, start: 0.03, gainMul: 0.45 },
  },
  game: {
    freq: 262,
    type: 'sine',
    dur: 0.06,
    gain: 0.042,
    echo: { freqMul: 0.75, start: 0.035, gainMul: 0.6 },
  },
  platform: { freq: 659, type: 'triangle', dur: 0.055, gain: 0.034 },
  blog: { freq: 440, type: 'sine', dur: 0.09, gain: 0.028 },
  tools: { freq: 523, type: 'triangle', dur: 0.05, gain: 0.032 },
  home: { freq: 587, type: 'sine', dur: 0.06, gain: 0.026 },
};

export interface ClickKindModifier {
  gainMul: number;
  freqMul: number;
}

/**
 * The same page voice, shaded by which control was clicked — buttons
 * speak slightly louder, cards/tabs/accordions a touch softer or
 * shifted. (Background clicks never get here; they are silent.)
 */
export const CLICK_KIND_MODIFIERS: Record<ClickKind, ClickKindModifier> = {
  link: { gainMul: 1.0, freqMul: 1.0 },
  button: { gainMul: 1.1, freqMul: 1.0 },
  card: { gainMul: 0.85, freqMul: 1.12 },
  tab: { gainMul: 0.9, freqMul: 1.06 },
  accordion: { gainMul: 0.9, freqMul: 0.9 },
};
