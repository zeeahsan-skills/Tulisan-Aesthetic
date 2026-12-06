'use client';

import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Gamepad2,
  Hash,
  Info,
  LayoutGrid,
  Search,
  SearchX,
  Sparkles,
  Type,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react';
import { searchPages, type SearchResult } from '@/lib/search';
import type { SearchCategory } from '@/data/searchIndex';
import { useSound } from '@/lib/sound/SoundContext';

const CATEGORY_ICONS: Record<SearchCategory, LucideIcon> = {
  Generator: Sparkles,
  Font: Type,
  Platform: LayoutGrid,
  Game: Gamepad2,
  Simbol: Hash,
  Alat: Wrench,
  Blog: BookOpen,
  Info: Info,
};

/** Render a title with the first query occurrence highlighted. */
function HighlightedTitle({ result, query }: { result: SearchResult; query: string }) {
  const { title, matchIndex } = result;
  if (matchIndex < 0 || !query) return <>{title}</>;
  const before = title.slice(0, matchIndex);
  const match = title.slice(matchIndex, matchIndex + query.length);
  const after = title.slice(matchIndex + query.length);
  return (
    <>
      {before}
      <mark className="bg-transparent font-extrabold text-purple-700 dark:text-pink-300">
        {match}
      </mark>
      {after}
    </>
  );
}

export function SearchBar() {
  const router = useRouter();
  const { playSelect } = useSound();
  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const results = useMemo(() => searchPages(query, 8), [query]);
  const showDropdown = open && query.trim().length >= 1;

  // Close when clicking / tapping outside the component.
  useEffect(() => {
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, []);

  const goTo = (url: string) => {
    playSelect();
    setOpen(false);
    router.push(url);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!showDropdown) {
        setOpen(true);
        return;
      }
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : -1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) =>
        results.length ? (prev <= 0 ? results.length - 1 : prev - 1) : -1,
      );
    } else if (event.key === 'Enter') {
      if (showDropdown && results.length > 0) {
        event.preventDefault();
        goTo(results[activeIndex >= 0 ? activeIndex : 0].url);
      }
    } else if (event.key === 'Escape') {
      setOpen(false);
      setActiveIndex(-1);
    }
  };

  const clearQuery = () => {
    setQuery('');
    setActiveIndex(-1);
    inputRef.current?.focus();
  };

  const optionId = (index: number) => `${listboxId}-option-${index}`;

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto text-left">
      <div
        className={`flex items-center gap-2 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border shadow-xl shadow-purple-500/10 transition-colors ${
          showDropdown
            ? 'border-purple-400 dark:border-pink-500/60'
            : 'border-slate-200 dark:border-purple-900/40'
        }`}
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-500 dark:text-pink-400" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={showDropdown}
            aria-controls={listboxId}
            aria-activedescendant={
              showDropdown && activeIndex >= 0 ? optionId(activeIndex) : undefined
            }
            aria-autocomplete="list"
            aria-label="Cari halaman di Tulisan Aesthetic"
            autoComplete="off"
            spellCheck={false}
            value={query}
            placeholder="Cari font, simbol, nickname game…"
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(-1);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            className="w-full bg-transparent rounded-l-2xl pl-12 pr-10 py-3.5 sm:py-4 text-base text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={clearQuery}
              aria-label="Hapus pencarian"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => results.length > 0 && goTo(results[0].url)}
          aria-label="Cari"
          className="m-1.5 shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-purple-500/25 hover:opacity-90 active:scale-[0.98] transition min-h-[44px]"
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">Cari</span>
        </button>
      </div>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-slate-200 dark:border-purple-900/40 bg-white dark:bg-slate-900 shadow-2xl shadow-purple-500/15"
          >
            {results.length > 0 ? (
              <ul role="listbox" id={listboxId} aria-label="Saran pencarian" className="max-h-[70vh] overflow-y-auto py-1.5">
                {results.map((result, index) => {
                  const Icon = CATEGORY_ICONS[result.category];
                  const active = index === activeIndex;
                  return (
                    <li
                      key={result.url}
                      role="option"
                      id={optionId(index)}
                      aria-selected={active}
                      onMouseEnter={() => setActiveIndex(index)}
                    >
                      <Link
                        href={result.url}
                        onClick={() => {
                          playSelect();
                          setOpen(false);
                        }}
                        className={`flex items-center gap-3 px-4 py-3 min-h-[52px] transition-colors ${
                          active
                            ? 'bg-purple-50 dark:bg-purple-500/10'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            active
                              ? 'bg-gradient-to-br from-purple-600 to-pink-500 text-white'
                              : 'bg-purple-500/10 text-purple-600 dark:text-pink-300'
                          }`}
                        >
                          <Icon className="w-4.5 h-4.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm sm:text-[15px] font-semibold text-slate-800 dark:text-slate-100">
                            <HighlightedTitle result={result} query={query.trim()} />
                          </span>
                          <span className="block text-xs font-medium text-purple-600 dark:text-pink-300">
                            {result.category}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="flex items-center gap-3 px-4 py-4 text-sm text-slate-500 dark:text-slate-400">
                <SearchX className="w-5 h-5 shrink-0 text-slate-400" />
                <span>
                  Tidak ada hasil untuk{' '}
                  <span className="font-bold text-slate-700 dark:text-slate-200">
                    &ldquo;{query.trim()}&rdquo;
                  </span>
                  . Coba kata kunci lain, misalnya &ldquo;font&rdquo;, &ldquo;simbol&rdquo;, atau
                  &ldquo;nickname&rdquo;.
                </span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
