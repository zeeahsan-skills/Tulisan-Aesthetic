'use client';

import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useSound } from '@/lib/sound/SoundContext';

interface SoundToggleProps {
  /** Matches the padding of the neighbouring theme-toggle button. */
  variant?: 'desktop' | 'mobile';
}

/**
 * Header sound-effects toggle. Sound is OFF by default; the user must
 * explicitly turn it on. The tooltip / accessible name describe the
 * action the button will perform, per the site header spec.
 */
export function SoundToggle({ variant = 'desktop' }: SoundToggleProps) {
  const { enabled, toggle } = useSound();

  const label = enabled ? 'Disable Sound Effects' : 'Enable Sound Effects';

  const sizeClasses = variant === 'desktop' ? 'p-2.5 border' : 'p-2';
  const stateClasses = enabled
    ? 'bg-purple-50 dark:bg-purple-500/10 border-purple-300 dark:border-purple-700/60 text-purple-600 dark:text-pink-400'
    : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-pink-400';

  return (
    <span className="group relative inline-flex">
      <button
        type="button"
        data-sound-toggle
        onClick={toggle}
        aria-label={label}
        aria-pressed={enabled}
        className={`${sizeClasses} ${stateClasses} rounded-xl transition-all duration-200`}
      >
        {enabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute right-0 top-full z-50 mt-2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-slate-800"
      >
        {label}
      </span>
    </span>
  );
}
