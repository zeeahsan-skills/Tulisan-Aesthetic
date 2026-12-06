'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useSound } from '@/lib/sound/SoundContext';

export function FFFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { playOpen } = useSound();

  const faqs = [
    {
      q: 'Apa itu simbol FF?',
      a: 'Simbol FF adalah karakter Unicode khusus — seperti mahkota ♛, bingkai ꧁༺ ༻꧂, bintang ★, dan pedang ⚔ — yang ditempelkan pada nickname Free Fire agar nama terlihat keren, unik, dan mudah dikenali. Simbol ini bukan gambar, melainkan teks asli yang didukung sistem Free Fire.',
    },
    {
      q: 'Bagaimana cara memakai simbol FF di nickname Free Fire?',
      a: 'Klik simbol yang Anda inginkan pada koleksi di halaman ini untuk menyalinnya. Susun nickname Anda (misalnya bingkai + nama + mahkota), lalu buka Free Fire > Profil > ikon pensil pada nama dan tempel susunannya. Jika nama lama sudah aktif, Anda memerlukan kartu ganti nama (rename card) dari Free Fire.',
    },
    {
      q: 'Apakah simbol FF aman dan tidak menyebabkan banned?',
      a: 'Umumnya aman. Semua simbol di halaman ini adalah karakter Unicode standar yang dapat dimasukkan pada kolom nickname Free Fire. Memakainya tidak membutuhkan aplikasi pihak ketiga, script, atau modifikasi game. Meski begitu, tetap patuhi ketentuan layanan dan aturan nama Garena.',
    },
    {
      q: 'Kenapa ada simbol yang tampil sebagai kotak di dalam game?',
      a: 'Sebagian simbol Unicode yang sangat baru atau langka belum didukung font bawaan game atau HP tertentu sehingga tampil sebagai kotak. Simbol populer di halaman ini — mahkota, bingkai ꧁༺ ༻꧂, bintang, dan kartu — adalah yang paling luas dukungannya. Jika satu simbol tampil kotak, ganti dengan simbol lain dari kategori yang sama.',
    },
    {
      q: 'Berapa panjang maksimal nickname FF bersimbol?',
      a: 'Free Fire membatasi nickname sekitar 12 karakter yang terlihat, dan setiap simbol Unicode umumnya dihitung sebagai satu karakter. Susun nickname sepadat mungkin: satu bingkai kiri, nama singkat, satu bingkai kanan, dan maksimal satu simbol aksen agar tidak terpotong.',
    },
    {
      q: 'Apakah koleksi simbol FF ini gratis?',
      a: 'Ya, semua simbol dan contoh nickname di halaman ini gratis disalin tanpa batas, tanpa pendaftaran akun, dan tanpa aplikasi tambahan.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <section className="py-16 bg-slate-50/50 dark:bg-slate-950/50 relative border-t border-slate-200 dark:border-slate-800">
      {/* FAQ Schema Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-xs font-semibold mb-4">
            <HelpCircle className="w-4 h-4" />
            Pertanyaan Umum
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-3 font-poppins heading-gradient-soft">FAQ Simbol FF</h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Jawaban seputar simbol nickname Free Fire dan cara memakainya dengan aman.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.03 }}
                className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-md"
              >
                <button
                  onClick={() => { if (!isOpen) playOpen(); setOpenIndex(isOpen ? null : idx); }}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-100 dark:hover:bg-slate-900/60 transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 pr-2">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-orange-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="px-4 pb-5 sm:px-5 sm:pb-5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-200 dark:border-slate-800 pt-4"
                    >
                      {item.a}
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
