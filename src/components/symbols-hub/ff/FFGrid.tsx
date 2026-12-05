'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface FFGridProps {
  onCopy: (msg: string) => void;
}

interface SymbolGroup {
  title: string;
  desc: string;
  symbols: string[];
}

const FF_SYMBOL_GROUPS: SymbolGroup[] = [
  {
    title: 'Mahkota & Sultan',
    desc: 'Simbol mahkota raja dan ratu untuk nickname berasa sultan dan pro player.',
    symbols: ['👑', '♛', '♚', '♕', '♔', '亗', '♜', '♞', '♝', '⚜'],
  },
  {
    title: 'Bingkai & Border Nickname',
    desc: 'Bingkai sayap dan kurung legendaris untuk membungkus nickname FF Anda.',
    symbols: ['꧁༺', '༻꧂', '꧁', '꧂', '༺', '༻', '『', '』', '「', '」', '〘', '〙'],
  },
  {
    title: 'Bintang & Kilau',
    desc: 'Bintang dan kilau untuk menandai pemain bintang di squad Anda.',
    symbols: ['★', '✦', '✧', '✪', '✰', '☆', '⍟', '✯', '✡', '❂'],
  },
  {
    title: 'Senjata & Tempur',
    desc: 'Simbol pedang, panah, dan api untuk nickname petarung sejati.',
    symbols: ['⚔', '🗡', '🏹', '🎯', '💣', '🔥', '☠', '⚡', '🛡', '💥'],
  },
  {
    title: 'Simbol Guild & Tim',
    desc: 'Penanda khas untuk nama guild, tag tim, dan identitas squad.',
    symbols: ['々', '乂', '〆', '࿐', 'ツ', '™', '®', '×', '⸙', 'ꨄ'],
  },
  {
    title: 'Kartu & Wajah',
    desc: 'Simbol kartu dan wajah klasik yang sering dipakai pemain old.',
    symbols: ['♠', '♥', '♦', '♣', '☻', '☺', '♟', '♞', '☯', '✞'],
  },
];

export function FFGrid({ onCopy }: FFGridProps) {
  const [copiedSymbol, setCopiedSymbol] = useState<string | null>(null);

  const handleCopy = (symbol: string) => {
    navigator.clipboard.writeText(symbol);
    setCopiedSymbol(symbol);
    onCopy(`Simbol FF "${symbol}" berhasil disalin!`);
    setTimeout(() => setCopiedSymbol(null), 1500);
  };

  return (
    <>
      {FF_SYMBOL_GROUPS.map((group, gIdx) => (
        <section
          key={group.title}
          className={`py-12 bg-slate-50/50 dark:bg-slate-950/50 relative ${
            gIdx > 0 ? 'border-t border-slate-200/70 dark:border-slate-800/70' : ''
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold font-poppins">{group.title}</h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">{group.desc}</p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
              {group.symbols.map((symbol, idx) => {
                const isCopied = copiedSymbol === symbol;
                return (
                  <motion.button
                    key={`${group.title}-${idx}`}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: (idx % 6) * 0.03 }}
                    onClick={() => handleCopy(symbol)}
                    className={`relative rounded-2xl p-5 shadow-lg flex items-center justify-center min-h-[84px] border transition-all group ${
                      isCopied
                        ? 'bg-emerald-500/15 border-emerald-400/60'
                        : 'bg-white dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 hover:border-orange-500/60 hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`}
                    title={`Salin simbol ${symbol}`}
                  >
                    <span className="text-2xl sm:text-3xl leading-none break-all">{symbol}</span>
                    {isCopied && (
                      <span className="absolute top-2 right-2 text-emerald-400">
                        <Check className="w-4 h-4" />
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
