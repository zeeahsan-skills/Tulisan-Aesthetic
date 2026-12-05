'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useSound } from '@/lib/sound/SoundContext';

export function PenghitungFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { playOpen } = useSound();

  const faqs = [
    {
      q: 'Bagaimana cara menghitung jumlah kata secara online?',
      a: 'Cukup ketik atau tempel teks Anda pada kolom di halaman ini. Jumlah kata, karakter, karakter tanpa spasi, kalimat, dan paragraf langsung terhitung otomatis setiap Anda mengetik — tanpa tombol hitung dan tanpa perlu mengunggah dokumen.',
    },
    {
      q: 'Apa perbedaan jumlah karakter dan karakter tanpa spasi?',
      a: 'Jumlah karakter menghitung semua huruf, angka, tanda baca, DAN spasi. Karakter tanpa spasi mengabaikan seluruh spasi dan baris baru. Sebagian formulir dan tugas meminta hitungan tanpa spasi, jadi keduanya ditampilkan terpisah di alat ini.',
    },
    {
      q: 'Berapa batas karakter bio Instagram?',
      a: 'Bio Instagram dibatasi 150 karakter termasuk spasi dan emoji. Penghitung ini dilengkapi meteran bio Instagram yang menunjukkan sisa karakter secara real-time, berubah warna menjadi kuning saat mendekati batas dan merah jika sudah kelebihan.',
    },
    {
      q: 'Bagaimana kalimat dan paragraf dihitung?',
      a: 'Kalimat dihitung dari tanda akhir kalimat: titik (.), tanda seru (!), dan tanda tanya (?). Paragraf dihitung dari blok teks yang dipisahkan oleh baris kosong (Enter dua kali). Singkatan yang mengandung titik, misalnya "dll.", dapat membuat hitungan kalimat sedikit lebih besar.',
    },
    {
      q: 'Apakah teks yang saya ketik disimpan atau dikirim ke server?',
      a: 'Tidak. Seluruh perhitungan berjalan langsung di browser perangkat Anda (client-side). Teks tidak diunggah, tidak disimpan, dan hilang begitu Anda menutup atau memuat ulang halaman — aman untuk teks tugas, draf pribadi, maupun dokumen pekerjaan.',
    },
    {
      q: 'Apakah penghitung kata ini gratis?',
      a: 'Ya, 100% gratis tanpa pendaftaran, tanpa batas panjang teks, dan bisa dipakai berulang kali di HP maupun komputer.',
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
    <section
      id="faq-penghitung-kata"
      className="py-16 sm:py-24 bg-white dark:bg-slate-900 relative"
    >
      {/* FAQ Schema Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400">
            Pertanyaan Umum
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
            FAQ Penghitung Kata
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Penjelasan tentang cara kerja hitungan kata, karakter, kalimat, dan paragraf.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.03 }}
                className="rounded-2xl border border-slate-200/80 dark:border-purple-900/30 overflow-hidden bg-slate-50 dark:bg-slate-800/60 transition-all duration-200"
              >
                <button
                  onClick={() => { if (!isOpen) playOpen(); setOpenIndex(isOpen ? null : idx); }}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 dark:text-white hover:text-purple-600 dark:hover:text-pink-400 transition-colors"
                >
                  <span className="text-base sm:text-lg font-poppins flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-purple-600 dark:text-pink-400 shrink-0" />
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-slate-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-purple-600 dark:text-pink-400' : ''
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
                      className="px-5 pb-6 sm:px-6 sm:pb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/40 dark:border-slate-700/40 pt-4"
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
