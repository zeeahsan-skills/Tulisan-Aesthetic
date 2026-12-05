'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Copy, Trash2, Camera } from 'lucide-react';

interface PenghitungHeroProps {
  onCopy: (msg: string) => void;
}

const IG_BIO_LIMIT = 150;

export function PenghitungHero({ onCopy }: PenghitungHeroProps) {
  const [text, setText] = useState<string>('');

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, '').length;
    const sentenceMatches = trimmed
      ? trimmed.split(/[.!?…]+/).filter((s) => s.trim().length > 0).length
      : 0;
    const paragraphs = trimmed
      ? text.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
      : 0;
    const readingSeconds = words > 0 ? Math.max(1, Math.round((words / 200) * 60)) : 0;
    return {
      words,
      characters,
      charactersNoSpaces,
      sentences: sentenceMatches,
      paragraphs,
      readingSeconds,
    };
  }, [text]);

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    onCopy('Teks berhasil disalin!');
  };

  const handleClear = () => {
    setText('');
    onCopy('Kolom teks dibersihkan.');
  };

  const statCards = [
    { label: 'Kata', value: stats.words },
    { label: 'Karakter', value: stats.characters },
    { label: 'Karakter Tanpa Spasi', value: stats.charactersNoSpaces },
    { label: 'Kalimat', value: stats.sentences },
    { label: 'Paragraf', value: stats.paragraphs },
    {
      label: 'Estimasi Waktu Baca',
      value: stats.words === 0 ? '0 dtk' : `±${stats.readingSeconds} dtk`,
    },
  ];

  const bioRemaining = IG_BIO_LIMIT - stats.characters;
  const bioPercent = Math.min(100, (stats.characters / IG_BIO_LIMIT) * 100);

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
            <Calculator className="w-4 h-4 text-pink-500 animate-pulse" />
            <span>WORD COUNTER REAL-TIME</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white font-poppins leading-tight heading-gradient-flow"
          >
            Penghitung Kata & Karakter Online
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            Ketik atau tempel teks Anda pada kolom di bawah — jumlah kata, karakter, karakter
            tanpa spasi, kalimat, dan paragraf dihitung otomatis secara real-time. Pas untuk
            mengecek batas bio Instagram, caption, dan tugas sekolah.
          </motion.p>
        </div>

        {/* Tool Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-10 max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-purple-900/40 shadow-xl"
        >
          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {statCards.map((card) => (
              <div
                key={card.label}
                className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-purple-900/30 px-4 py-4 text-center"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-poppins">
                  {card.value}
                </p>
                <p className="mt-1 text-[11px] sm:text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {card.label}
                </p>
              </div>
            ))}
          </div>

          {/* Textarea */}
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={9}
            placeholder="Ketik atau tempel teks Anda di sini…"
            className="mt-5 w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-4 py-4 text-base text-slate-800 dark:text-slate-100 leading-relaxed focus:outline-none focus:ring-2 focus:ring-purple-500/60 focus:border-purple-400 resize-y"
            aria-label="Kolom teks untuk dihitung"
          />

          {/* Instagram Bio Meter */}
          <div className="mt-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-4 py-3.5">
            <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200">
                <Camera className="w-4 h-4 text-pink-500" />
                Batas Bio Instagram ({IG_BIO_LIMIT} karakter)
              </span>
              <span
                className={`font-bold ${
                  bioRemaining < 0
                    ? 'text-red-500'
                    : bioRemaining <= 20
                      ? 'text-amber-500'
                      : 'text-emerald-500'
                }`}
              >
                {bioRemaining >= 0
                  ? `Sisa ${bioRemaining} karakter`
                  : `Kelebihan ${Math.abs(bioRemaining)} karakter`}
              </span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  bioRemaining < 0
                    ? 'bg-red-500'
                    : bioRemaining <= 20
                      ? 'bg-amber-500'
                      : 'bg-gradient-to-r from-pink-500 to-purple-600'
                }`}
                style={{ width: `${bioPercent}%` }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleCopy}
              disabled={!text}
              className="flex-1 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-sm sm:text-base shadow-lg shadow-pink-500/25 transition-all inline-flex items-center justify-center gap-2"
            >
              <Copy className="w-5 h-5" />
              <span>Salin Teks</span>
            </button>
            <button
              onClick={handleClear}
              disabled={!text}
              className="px-6 py-3.5 rounded-2xl border border-slate-300 dark:border-slate-600 hover:border-red-400 hover:text-red-500 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 dark:text-slate-200 font-bold text-sm sm:text-base transition-all inline-flex items-center justify-center gap-2"
            >
              <Trash2 className="w-5 h-5" />
              <span>Hapus Semua</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
