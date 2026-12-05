'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useSound } from '@/lib/sound/SoundContext';

export function ArabFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { playOpen } = useSound();

  const faqs = [
    {
      q: 'Apa itu tulisan Arab aesthetic?',
      a: 'Tulisan Arab aesthetic adalah frasa Arab populer — seperti Bismillah, Alhamdulillah, Masya Allah, dan shalawat — yang ditulis memakai karakter Arab Unicode asli dan ditampilkan dalam varian polos, berharakat lengkap, atau berdekorasi ornamen kaligrafi. Karena berbentuk teks asli (bukan gambar), tulisan ini bisa disalin dan ditempel ke bio, status, dan nickname.',
    },
    {
      q: 'Bagaimana cara menyalin tulisan Arab ke bio Instagram?',
      a: 'Klik varian frasa yang Anda inginkan pada koleksi di halaman ini hingga muncul pemberitahuan berhasil disalin. Lalu buka Instagram > Edit Profil > Bio, tekan dan tahan kolom bio, dan pilih "Tempel". Tulisan Arab akan tampil otomatis dari kanan ke kiri mengikuti arah baca bahasa Arab.',
    },
    {
      q: 'Apa perbedaan varian Biasa, Berharakat, dan Dekorasi?',
      a: 'Varian Biasa adalah teks Arab polos tanpa tanda baca — tampil bersih dan minimalis. Varian Berharakat dilengkapi fathah, kasrah, dhammah, dan syaddah sehingga mirip tulisan mushaf Al-Qur\u2019an dan membantu pengucapan yang benar. Varian Dekorasi menambahkan ornamen kaligrafi seperti kurung bunga \uFD3E \uFD3F agar frasa tampak seperti kutipan poster dakwah.',
    },
    {
      q: 'Apakah tulisan Arab ini bisa dipakai untuk nickname game?',
      a: 'Bisa. Frasa pendek seperti Bismillah atau ligatur \uFDFD banyak dipakai pada nickname Free Fire, Mobile Legends, dan PUBG. Perlu diingat sebagian game membatasi jumlah karakter dan ada yang tidak mendukung seluruh harakat, jadi gunakan varian Biasa untuk nickname agar paling aman terbaca di dalam game.',
    },
    {
      q: 'Mengapa tulisan Arab kadang tampil terputus-putus di HP saya?',
      a: 'Huruf Arab seharusnya menyambung satu sama lain. Jika tampil terputus atau urutannya kacau, biasanya penyebabnya adalah aplikasi atau versi Android lama yang belum mendukung rendering teks kanan-ke-kiri (RTL) dengan baik. Coba tempel di aplikasi lain (misalnya WhatsApp) untuk memastikan — di aplikasi modern tulisan Arab tampil menyambung dengan benar.',
    },
    {
      q: 'Apakah kumpulan tulisan Arab ini gratis digunakan?',
      a: 'Ya, seluruh frasa di halaman ini gratis disalin tanpa batas, tanpa pendaftaran, dan tanpa aplikasi tambahan. Anda boleh memakainya untuk keperluan pribadi di media sosial, bio, status, maupun nickname game.',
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
      id="faq-tulisan-arab"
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
            FAQ Tulisan Arab Aesthetic
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Hal yang paling sering ditanyakan tentang menyalin dan memakai teks Arab Unicode.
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
