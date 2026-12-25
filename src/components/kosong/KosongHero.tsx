'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Copy, Check, Eraser } from 'lucide-react';

interface KosongHeroProps {
  onCopy: (msg: string) => void;
  title?: string;
  subtitle?: string;
}

const BLANK_CHARS = [
  {
    id: 'braille',
    name: 'Braille Blank',
    code: 'U+2800',
    char: '\u2800',
    desc: 'Paling kompatibel — terbaca sebagai karakter oleh WhatsApp, FF & TikTok.',
  },
  {
    id: 'hangul',
    name: 'Hangul Filler',
    code: 'U+3164',
    char: '\u3164',
    desc: 'Favorit untuk nickname game kosong karena lebar seperti huruf biasa.',
  },
  {
    id: 'zwsp',
    name: 'Zero-Width Space',
    code: 'U+200B',
    char: '\u200B',
    desc: 'Karakter tak terlihat berlebar nol, cocok untuk spasi tersembunyi.',
  },
];

const QUICK_AMOUNTS = [1, 10, 50, 100, 250, 500];

export function KosongHero({ onCopy, title, subtitle }: KosongHeroProps) {
  const [charId, setCharId] = useState<string>('braille');
  const [amount, setAmount] = useState<number>(100);
  const [copied, setCopied] = useState<boolean>(false);

  const selected = BLANK_CHARS.find((c) => c.id === charId) ?? BLANK_CHARS[0];

  const blankText = useMemo(
    () => selected.char.repeat(Math.max(1, Math.min(1000, amount || 1))),
    [selected, amount]
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(blankText);
    setCopied(true);
    onCopy(`${amount} karakter kosong berhasil disalin!`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="hero" className="relative pt-8 pb-16 md:pt-12 md:pb-24">
      {/* Background Gradients */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-purple-600/15 via-pink-500/15 to-indigo-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title & Subtitle */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs sm:text-sm font-bold text-purple-700 dark:text-pink-300"
          >
            <Eraser className="w-4 h-4 text-pink-500 animate-pulse" />
            <span>BLANK TEXT GENERATOR</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white font-poppins leading-tight heading-gradient-flow"
          >
            {title ?? 'Generator Tulisan Kosong (Blank Text)'}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            {subtitle ??
              'Buat tulisan kosong (teks kosong / blank text) dalam hitungan detik untuk pesan kosong WhatsApp, nickname Free Fire tanpa nama, komentar kosong TikTok, dan bio minimalis. Pilih jenis karakter, atur jumlahnya, lalu salin dengan 1 klik.'}
          </motion.p>
        </div>

        {/* Tool Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-10 max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-purple-900/40 shadow-xl"
        >
          {/* Character Type Picker */}
          <p className="text-sm font-bold text-slate-900 dark:text-white font-poppins">
            1. Pilih Jenis Karakter Kosong
          </p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {BLANK_CHARS.map((item) => {
              const isActive = item.id === charId;
              return (
                <button
                  key={item.id}
                  onClick={() => setCharId(item.id)}
                  className={`text-left rounded-2xl border p-4 transition-all ${
                    isActive
                      ? 'border-purple-500 bg-purple-500/10 shadow-md'
                      : 'border-slate-200 dark:border-slate-700 hover:border-purple-400/60 bg-slate-50 dark:bg-slate-800/60'
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-white text-sm">
                      {item.name}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-600 dark:text-pink-400">
                      {item.code}
                    </span>
                  </span>
                  <span className="mt-1.5 block text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Amount Picker */}
          <p className="mt-7 text-sm font-bold text-slate-900 dark:text-white font-poppins">
            2. Atur Jumlah Karakter
          </p>
          <div className="mt-3 flex items-center gap-4">
            <input
              type="range"
              min={1}
              max={1000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="flex-1 accent-purple-600"
              aria-label="Jumlah karakter kosong"
            />
            <input
              type="number"
              min={1}
              max={1000}
              value={amount}
              onChange={(e) =>
                setAmount(Math.max(1, Math.min(1000, Number(e.target.value) || 1)))
              }
              className="w-24 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-center font-bold text-slate-900 dark:text-white"
              aria-label="Jumlah karakter kosong (angka)"
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {QUICK_AMOUNTS.map((n) => (
              <button
                key={n}
                onClick={() => setAmount(n)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  amount === n
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white border-transparent'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-purple-400/60'
                }`}
              >
                {n} karakter
              </button>
            ))}
          </div>

          {/* Preview */}
          <p className="mt-7 text-sm font-bold text-slate-900 dark:text-white font-poppins">
            3. Pratinjau Hasil
          </p>
          <div className="mt-3 rounded-2xl border-2 border-dashed border-purple-300/60 dark:border-purple-800/60 bg-slate-50 dark:bg-slate-800/50 px-4 py-5 min-h-[72px] break-all text-slate-700 dark:text-slate-200 select-all">
            {blankText}
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            Kotak di atas memang tampak kosong — itu tandanya berhasil. Di dalamnya ada{' '}
            <strong>{blankText.length} karakter</strong> {selected.name} ({selected.code}) yang siap
            ditempel.
          </p>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="mt-6 w-full px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-base shadow-xl shadow-pink-500/25 hover:shadow-pink-500/40 transition-all inline-flex items-center justify-center gap-2"
          >
            {copied ? (
              <>
                <Check className="w-5 h-5" />
                <span>Berhasil Disalin!</span>
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                <span>Salin Tulisan Kosong</span>
              </>
            )}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
