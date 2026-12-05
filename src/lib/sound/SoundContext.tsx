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
import { playSound, setSoundGate } from './engine';

const STORAGE_KEY = 'ta-sound-enabled';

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
