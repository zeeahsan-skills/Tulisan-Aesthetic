'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useSound } from '@/lib/sound/SoundContext';

export function CopasFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { playOpen } = useSound();

  const faqs = [
    {
      q: 'Apa itu copas font online?',
      a: 'Copas font online adalah cara membuat font keren dengan metode copy paste: Anda mengetik teks di generator ini, memilih gaya font aesthetic yang disukai, menyalin hasilnya, lalu menempelkannya ke aplikasi lain seperti Instagram, TikTok, WhatsApp, atau game. Disebut "online" karena semua prosesnya berjalan di browser tanpa instal aplikasi.',
    },
    {
      q: 'Bagaimana cara copas font ke bio Instagram?',
      a: 'Ketik nama atau kalimat Anda pada generator di halaman ini, klik tombol salin pada gaya font yang dipilih, lalu buka Instagram > Edit Profil > Bio. Tekan dan tahan kolom bio, pilih "Tempel", dan simpan. Font aesthetic langsung tampil di profil Anda.',
    },
    {
      q: 'Apakah copas font aman untuk nickname game seperti FF dan MLBB?',
      a: 'Aman. Semua gaya dihasilkan dari karakter Unicode resmi yang didukung mesin game modern. Nickname hasil copas tidak memerlukan aplikasi pihak ketiga, script, atau modifikasi game, sehingga tidak melanggar ketentuan layanan.',
    },
    {
      q: 'Kenapa hasil copas kadang tampil sebagai kotak-kotak?',
      a: 'Kotak-kotak (tofu) muncul jika perangkat yang melihat teks belum mendukung karakter Unicode tertentu, umumnya HP Android versi sangat lama. Gaya populer seperti Tebal, Small Caps, dan Bubble didukung hampir semua perangkat modern, jadi pilih gaya tersebut jika ingin paling aman.',
    },
    {
      q: 'Berapa banyak gaya font yang bisa dicopas di sini?',
      a: 'Ada 50 gaya font Unicode yang bisa Anda copas, termasuk Tebal (Bold), Miring & Kursif, Small Caps, Gothic Fraktur, Bubble, Monospace, Glitch Zalgo, dan gaya dekoratif berkilau. Semua gaya diperbarui otomatis saat Anda mengetik.',
    },
    {
      q: 'Apakah copas font online ini berbayar?',
      a: 'Tidak. Generator copas font ini 100% gratis tanpa pendaftaran akun, tanpa watermark, dan tanpa batasan jumlah teks yang dikonversi setiap harinya.',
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
      id="faq-copas-font"
      className="py-16 sm:py-24 bg-slate-50/50 dark:bg-slate-950/50 relative"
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
            FAQ Copas Font Online
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Pertanyaan yang paling sering muncul seputar copy paste font aesthetic.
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
                className="rounded-2xl border border-slate-200/80 dark:border-purple-900/30 overflow-hidden bg-white dark:bg-slate-800/60 transition-all duration-200"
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
