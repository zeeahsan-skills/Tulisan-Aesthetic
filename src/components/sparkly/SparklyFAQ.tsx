'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useSound } from '@/lib/sound/SoundContext';

export const SPARKLY_FAQS = [
  {
    q: 'Apa itu Sparkly Font Generator?',
    a: 'Sparkly Font Generator adalah alat pengubah teks online gratis yang mengubah teks biasa menjadi gaya font berkilau bertema glitter, stardust (✧･ﾟ:*), kilau kristal (ੈ✩‧₊˚), dan ornamen aesthetic Unicode lainnya yang siap disalin dalam 1 klik.',
  },
  {
    q: 'Apa perbedaan antara halaman Sparkly Font dan Font Berkilau?',
    a: 'Halaman Sparkly Font menawarkan koleksi gaya starlight & glitter stardust berornamen modern (seperti ✧･ﾟ:*, ੈ✩‧₊˚, ⋆⁺₊⋆ ☾, ୨୧, dan tongkat sihir 🪄) dengan urutan dan kombinasi visual khusus tema sparkly aesthetic, berbeda dari koleksi bintang klasik di halaman Berkilau.',
  },
  {
    q: 'Bagaimana cara copy-paste font sparkly ke bio Instagram?',
    a: 'Ketik nama atau bio Anda di kolom generator, pilih gaya berkilau yang paling Anda sukai, klik tombol "Salin" (Copy), lalu buka aplikasi Instagram > Edit Profil > Tempel (Paste) di bagian Nama atau Bio.',
  },
  {
    q: 'Apakah font sparkly ini dapat dibaca oleh pengguna HP lain?',
    a: 'Ya! Teks yang dihasilkan menggunakan karakter standar internasional Unicode yang didukung secara universal oleh Android, iPhone, Windows, macOS, serta aplikasi media sosial.',
  },
  {
    q: 'Apakah saya perlu menginstal aplikasi atau font tambahan?',
    a: 'Tidak perlu. Semua proses berjalan secara instan langsung di browser web Anda tanpa aplikasi tambahan atau registrasi akun.',
  },
  {
    q: 'Bisakah font sparkly digunakan untuk nickname game seperti Roblox atau MLBB?',
    a: 'Sangat bisa. Kombinasi simbol bintang kilau (⋆｡°✩), pita renda (୨୧), dan sayap malaikat (˚ʚ♡ɞ˚) sangat populer untuk membuat nickname gaming aesthetic dan unik.',
  },
  {
    q: 'Apakah layanan generator font sparkly ini berbayar?',
    a: 'Layanan ini 100% gratis selamanya tanpa batasan jumlah teks yang ingin Anda konversi.',
  },
  {
    q: 'Mengapa font sparkly bisa disalin padahal bukan font TTF/OTF?',
    a: 'Karena generator ini tidak menggunakan berkas font desain visual, melainkan memetakan setiap huruf ke karakter simbol Unicode khusus (Mathematical Alphanumeric Symbols & Miscellaneous Symbols) yang diperlakukan sebagai teks biasa oleh komputer dan HP.',
  },
];

export function SparklyFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { playOpen } = useSound();

  const toggleFAQ = (idx: number) => {
    if (openIndex !== idx) playOpen();
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SPARKLY_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <section className="py-16 bg-white dark:bg-slate-900 relative border-t border-slate-200 dark:border-slate-800">
      {/* FAQ Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-semibold mb-4">
            <HelpCircle className="w-4 h-4" />
            <span>Pertanyaan Umum</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-3 heading-gradient-soft-bright">
            FAQ Sparkly Font Generator
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Pertanyaan dan jawaban seputar penggunaan font sparkly, kompatibilitas teks, dan trik copy-paste ke media sosial.
          </p>
        </div>

        <div className="space-y-3">
          {SPARKLY_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2, delay: idx * 0.03 }}
                className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-md"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-100 dark:hover:bg-slate-100 dark:hover:bg-slate-900/60 transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 pr-2">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-teal-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-4 pb-5 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-200/60 dark:border-slate-800/60">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
