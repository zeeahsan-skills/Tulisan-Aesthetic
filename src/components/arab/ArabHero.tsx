'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Copy, Check } from 'lucide-react';

interface ArabHeroProps {
  onCopy: (msg: string) => void;
}

interface ArabPhrase {
  latin: string;
  arti: string;
  variants: { label: string; text: string }[];
}

const ARAB_PHRASES: ArabPhrase[] = [
  {
    latin: 'Bismillah',
    arti: 'Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang',
    variants: [
      { label: 'Berharakat', text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ' },
      { label: 'Biasa', text: 'بسم الله الرحمن الرحيم' },
      { label: 'Ligatur', text: '﷽' },
    ],
  },
  {
    latin: 'Alhamdulillah',
    arti: 'Segala puji bagi Allah',
    variants: [
      { label: 'Berharakat', text: 'الْحَمْدُ لِلَّهِ' },
      { label: 'Biasa', text: 'الحمد لله' },
      { label: 'Dekorasi', text: '﴿ الْحَمْدُ لِلَّهِ ﴾' },
    ],
  },
  {
    latin: 'Masya Allah',
    arti: 'Apa yang dikehendaki Allah, itulah yang terjadi',
    variants: [
      { label: 'Berharakat', text: 'مَا شَاءَ اللَّهُ' },
      { label: 'Biasa', text: 'ما شاء الله' },
      { label: 'Dekorasi', text: '﴿ مَا شَاءَ اللَّهُ ﴾' },
    ],
  },
  {
    latin: 'Subhanallah',
    arti: 'Maha Suci Allah',
    variants: [
      { label: 'Berharakat', text: 'سُبْحَانَ اللَّهِ' },
      { label: 'Biasa', text: 'سبحان الله' },
      { label: 'Dekorasi', text: '﴿ سُبْحَانَ اللَّهِ ﴾' },
    ],
  },
  {
    latin: 'Insya Allah',
    arti: 'Jika Allah menghendaki',
    variants: [
      { label: 'Berharakat', text: 'إِنْ شَاءَ اللَّهُ' },
      { label: 'Biasa', text: 'ان شاء الله' },
      { label: 'Dekorasi', text: '﴿ إِنْ شَاءَ اللَّهُ ﴾' },
    ],
  },
  {
    latin: 'Barakallah',
    arti: 'Semoga Allah memberkahimu',
    variants: [
      { label: 'Berharakat', text: 'بَارَكَ اللَّهُ فِيكَ' },
      { label: 'Biasa', text: 'بارك الله فيك' },
      { label: 'Dekorasi', text: '﴿ بَارَكَ اللَّهُ فِيكَ ﴾' },
    ],
  },
  {
    latin: 'Assalamualaikum',
    arti: 'Semoga keselamatan tercurah atas kalian',
    variants: [
      { label: 'Berharakat', text: 'السَّلَامُ عَلَيْكُمْ' },
      { label: 'Biasa', text: 'السلام عليكم' },
      {
        label: 'Lengkap',
        text: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
      },
    ],
  },
  {
    latin: 'Astaghfirullah',
    arti: 'Aku memohon ampun kepada Allah',
    variants: [
      { label: 'Berharakat', text: 'أَسْتَغْفِرُ اللَّهَ' },
      { label: 'Biasa', text: 'استغفر الله' },
      { label: 'Dekorasi', text: '﴿ أَسْتَغْفِرُ اللَّهَ ﴾' },
    ],
  },
  {
    latin: 'Allahu Akbar',
    arti: 'Allah Maha Besar',
    variants: [
      { label: 'Berharakat', text: 'اللَّهُ أَكْبَرُ' },
      { label: 'Biasa', text: 'الله أكبر' },
      { label: 'Dekorasi', text: '﴿ اللَّهُ أَكْبَرُ ﴾' },
    ],
  },
  {
    latin: 'La Ilaha Illallah',
    arti: 'Tidak ada tuhan selain Allah',
    variants: [
      { label: 'Berharakat', text: 'لَا إِلَٰهَ إِلَّا اللَّهُ' },
      { label: 'Biasa', text: 'لا إله إلا الله' },
      { label: 'Dekorasi', text: '﴿ لَا إِلَٰهَ إِلَّا اللَّهُ ﴾' },
    ],
  },
  {
    latin: 'Shalawat Nabi',
    arti: 'Ya Allah, limpahkanlah shalawat kepada Nabi Muhammad',
    variants: [
      { label: 'Berharakat', text: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ' },
      { label: 'Biasa', text: 'اللهم صل على محمد' },
      {
        label: 'Lengkap',
        text: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ',
      },
    ],
  },
  {
    latin: 'Jazakallah Khairan',
    arti: 'Semoga Allah membalasmu dengan kebaikan',
    variants: [
      { label: 'Berharakat', text: 'جَزَاكَ اللَّهُ خَيْرًا' },
      { label: 'Biasa', text: 'جزاك الله خيرا' },
      { label: 'Dekorasi', text: '﴿ جَزَاكَ اللَّهُ خَيْرًا ﴾' },
    ],
  },
  {
    latin: 'Inna Lillahi',
    arti: 'Sesungguhnya kami milik Allah dan kepada-Nya kami kembali',
    variants: [
      {
        label: 'Berharakat',
        text: 'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',
      },
      { label: 'Biasa', text: 'انا لله وانا اليه راجعون' },
      {
        label: 'Dekorasi',
        text: '﴿ إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴾',
      },
    ],
  },
  {
    latin: 'Aamiin',
    arti: 'Kabulkanlah doa kami, wahai Tuhan seluruh alam',
    variants: [
      { label: 'Berharakat', text: 'آمِينَ' },
      { label: 'Biasa', text: 'آمين' },
      { label: 'Lengkap', text: 'آمِيْن يَا رَبَّ الْعَالَمِيْنَ' },
    ],
  },
];

export function ArabHero({ onCopy }: ArabHeroProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, latin: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    onCopy(`Tulisan Arab "${latin}" berhasil disalin!`);
    setTimeout(() => setCopiedKey(null), 1500);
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
            <Sparkles className="w-4 h-4 text-pink-500 animate-pulse" />
            <span>KLIK UNTUK MENYALIN</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white font-poppins leading-tight heading-gradient-flow"
          >
            Tulisan Arab Aesthetic Copy Paste
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            Kumpulan tulisan Arab aesthetic siap salin: Bismillah, Alhamdulillah, Masya Allah,
            shalawat, dan ucapan Islami lainnya dalam varian biasa, berharakat, dan dekorasi
            kaligrafi. Klik satu frasa untuk menyalinnya, lalu tempel di bio Instagram, status
            WhatsApp, atau nickname game Anda.
          </motion.p>
        </div>

        {/* Phrases Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARAB_PHRASES.map((phrase, pIdx) => (
            <motion.div
              key={phrase.latin}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (pIdx % 4) * 0.05 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-purple-900/40 shadow-lg"
            >
              <div className="flex items-baseline justify-between gap-3 flex-wrap">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
                  {phrase.latin}
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400 italic">
                  {phrase.arti}
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {phrase.variants.map((variant) => {
                  const key = `${phrase.latin}-${variant.label}`;
                  const isCopied = copiedKey === key;
                  return (
                    <button
                      key={key}
                      onClick={() => handleCopy(variant.text, phrase.latin, key)}
                      className={`w-full flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-all group ${
                        isCopied
                          ? 'border-emerald-400 bg-emerald-500/10'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:border-purple-400/70 hover:bg-purple-500/5'
                      }`}
                    >
                      <span
                        dir="rtl"
                        lang="ar"
                        className="text-xl sm:text-2xl leading-relaxed text-slate-900 dark:text-white text-right flex-1"
                      >
                        {variant.text}
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-bold uppercase tracking-wide text-purple-600 dark:text-pink-400">
                        {variant.label}
                        {isCopied ? (
                          <Check className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <Copy className="w-4 h-4 opacity-60 group-hover:opacity-100" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
          Semua frasa di atas adalah teks Arab Unicode asli — bukan gambar — sehingga bisa
          ditempel dan diedit kembali di aplikasi apa pun yang mendukung huruf Arab.
        </p>
      </div>
    </section>
  );
}
