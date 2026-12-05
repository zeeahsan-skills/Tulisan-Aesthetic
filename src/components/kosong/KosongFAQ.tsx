'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useSound } from '@/lib/sound/SoundContext';

export function KosongFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { playOpen } = useSound();

  const faqs = [
    {
      q: 'Apa itu tulisan kosong?',
      a: 'Tulisan kosong adalah teks yang tampak kosong di layar tetapi sebenarnya berisi karakter Unicode tak terlihat, seperti Braille Blank (U+2800), Hangul Filler (U+3164), atau Zero-Width Space (U+200B). Karena berisi karakter asli, teks ini bisa dikirim sebagai pesan, komentar, atau nickname di aplikasi yang menolak kolom benar-benar kosong.',
    },
    {
      q: 'Bagaimana cara mengirim pesan kosong di WhatsApp?',
      a: 'Buka halaman ini, pilih karakter Braille Blank, atur jumlah karakter (misalnya 100), lalu klik "Salin Tulisan Kosong". Setelah itu buka chat WhatsApp, tekan dan tahan kolom pesan, pilih "Tempel", lalu kirim. Pesan akan tampil kosong di layar penerima.',
    },
    {
      q: 'Apakah tulisan kosong aman untuk nickname Free Fire?',
      a: 'Ya, aman. Karakter kosong yang disediakan adalah karakter Unicode resmi yang dikenali sistem Free Fire, Mobile Legends, dan PUBG. Nickname Anda akan tampak kosong tanpa melanggar aturan game karena tidak memakai aplikasi pihak ketiga atau modifikasi.',
    },
    {
      q: 'Mengapa tulisan kosong kadang tidak bisa ditempel atau terkirim?',
      a: 'Beberapa aplikasi membersihkan karakter tertentu sebelum mengirim. Jika Zero-Width Space gagal terkirim, ganti ke Braille Blank (U+2800) yang paling kompatibel. Pastikan juga Anda menempel dari hasil salinan generator, bukan mengetik spasi biasa, karena spasi normal selalu dihapus aplikasi.',
    },
    {
      q: 'Berapa jumlah karakter kosong yang bisa dibuat sekaligus?',
      a: 'Generator ini bisa membuat 1 sampai 1.000 karakter kosong dalam sekali salin. Untuk pesan kosong biasa cukup 1–100 karakter, sedangkan untuk efek "dinding kosong" yang panjang di WhatsApp Anda bisa memakai 500–1.000 karakter.',
    },
    {
      q: 'Apakah generator tulisan kosong ini gratis?',
      a: 'Ya, 100% gratis tanpa pendaftaran akun, tanpa batas jumlah penggunaan, dan tanpa perlu mengunduh aplikasi tambahan. Semua proses pembuatan karakter kosong terjadi langsung di browser Anda.',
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
      id="faq-tulisan-kosong"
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
            FAQ Tulisan Kosong
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Jawaban atas pertanyaan yang paling sering diajukan tentang teks kosong dan cara
            memakainya.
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
