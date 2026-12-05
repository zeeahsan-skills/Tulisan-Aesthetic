'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { playSound, playThemedClick, setSoundGate } from './engine';
import { getPageTheme, type ClickKind } from './themes';

const STORAGE_KEY = 'ta-sound-enabled';

/**
 * Classify a click by its nearest meaningful ancestor. Order matters:
 * tabs and accordion headers are usually <button>s too, so they are
 * tested before the generic link/button buckets. Selectable cards on
 * this site are plain elements carrying `cursor-pointer` (symbol/font
 * grids) or `role="option"` (search suggestions), so those count as
 * cards once real controls have had their chance.
 *
 * Returns null when the click landed on plain page background / empty
 * space with no interactive ancestor — Ahsan asked for those clicks to
 * stay completely silent, so the caller skips playback entirely.
 */
export function classifyClickKind(target: Element): ClickKind | null {
  if (target.closest('[role="tab"]')) return 'tab';
  if (target.closest('button[aria-expanded], [aria-expanded][role="button"]')) {
    return 'accordion';
  }
  if (target.closest('a[href]')) return 'link';
  if (target.closest('[role="option"]')) return 'card';
  if (target.closest('button, [role="button"]')) return 'button';
  if (target.closest('[class~="cursor-pointer"]')) return 'card';
  return null;
}

interface SoundContextValue {
  /** Whether UI sound effects are enabled. Always false until the user opts in. */
  enabled: boolean;
  /** Flip the preference; plays the confirmation blip when turning ON. */
  toggle: () => void;
  /** Copy-to-clipboard success sound. */
  playCopy: () => void;
  /** Selection sound (tabs, suggestions, toggles, cards). */
  playSelect: () => void;
  /** Accordion / disclosure opening sound. */
  playOpen: () => void;
  /** Successful primary-action sound. */
  playSuccess: () => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  // Default OFF — and the server render + first client render both use
  // `false`, so there is never a hydration mismatch. The stored
  // preference is applied in an effect after mount.
  const [enabled, setEnabledState] = useState(false);
  const enabledRef = useRef(false);

  const applyPreference = useCallback((value: boolean) => {
    enabledRef.current = value;
    setSoundGate(value);
    setEnabledState(value);
    try {
      localStorage.setItem(STORAGE_KEY, value ? 'true' : 'false');
    } catch {
      // Storage can be unavailable (private mode, quotas) — the in-memory
      // preference still applies for this session.
    }
  }, []);

  // Restore the saved preference once, on mount (client-only).
  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === 'true') {
        enabledRef.current = true;
        setSoundGate(true);
        setEnabledState(true);
      }
    } catch {
      // Ignore — sound simply stays OFF, the safe default.
    }
  }, []);

  // Themed click layer: ONE delegated listener for the whole app,
  // mounted once here in the root provider (so it survives client-side
  // route changes and is removed only when the provider unmounts).
  // Bubble phase + passive: the target's own handlers — including the
  // ones that play specific sounds — always run first, and we never
  // interfere with the click itself. The page theme is read from the
  // live pathname at click time, so every route is covered with no
  // per-page wiring. When sound is OFF the handler returns before any
  // classification work, and the engine's gate is checked again inside
  // playThemedClick — silence is double-locked.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!enabledRef.current) return;
      // Primary-button activations only (keyboard clicks report 0 too).
      if (event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      // The sound toggle has its own feedback (the confirmation blip).
      if (target.closest('[data-sound-toggle]')) return;
      // Typing contexts stay silent — a click that places a caret is
      // not an "interaction" the user wants narrated.
      if (target.closest('input, textarea, select, [contenteditable]')) return;
      // A click that ends a text selection / drag is not a click.
      const selection = window.getSelection();
      if (selection && !selection.isCollapsed && selection.toString().trim()) {
        return;
      }
      // Clicks on empty space / page background (no interactive
      // ancestor) get NO sound at all — only real controls speak.
      const kind = classifyClickKind(target);
      if (!kind) return;
      playThemedClick(getPageTheme(window.location.pathname), kind);
    };
    document.addEventListener('click', onClick, { passive: true });
    return () => document.removeEventListener('click', onClick);
  }, []);

  const toggle = useCallback(() => {
    const next = !enabledRef.current;
    applyPreference(next);
    if (next) {
      // The gate is already open at this point, so the user hears one
      // subtle confirmation that sound is now on. Turning OFF plays
      // nothing and blocks all future playback via the gate.
      playSound('toggleOn');
    }
  }, [applyPreference]);

  // Every play helper double-checks the current preference (via the ref)
  // before delegating to the engine, which checks its own gate as well.
  const playCopy = useCallback(() => {
    if (enabledRef.current) playSound('copy');
  }, []);
  const playSelect = useCallback(() => {
    if (enabledRef.current) playSound('select');
  }, []);
  const playOpen = useCallback(() => {
    if (enabledRef.current) playSound('open');
  }, []);
  const playSuccess = useCallback(() => {
    if (enabledRef.current) playSound('success');
  }, []);

  const value = useMemo<SoundContextValue>(
    () => ({ enabled, toggle, playCopy, playSelect, playOpen, playSuccess }),
    [enabled, toggle, playCopy, playSelect, playOpen, playSuccess],
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
}
