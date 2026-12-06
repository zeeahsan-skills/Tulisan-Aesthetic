'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useSound } from '@/lib/sound/SoundContext';

export function ContactFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { playOpen } = useSound();

  const faqs = [
    {
      q: 'Apakah teks yang saya ketik di generator disimpan oleh situs ini?',
      a: 'Tidak. Seluruh proses konversi di Tulisan Aesthetic berjalan 100% lokal di browser perangkat Anda. Teks yang Anda ketik tidak diunggah, dikirim, atau disimpan di server mana pun, sehingga Anda bisa memakainya dengan tenang.',
    },
    {
      q: 'Apakah Tulisan Aesthetic gratis digunakan?',
      a: 'Ya, semua generator font, koleksi simbol, dan artikel panduan di situs ini gratis. Anda tidak perlu mendaftar akun, berlangganan, atau memasang aplikasi tambahan — cukup buka halamannya, ketik teks Anda, lalu salin hasilnya.',
    },
    {
      q: 'Bisakah saya meminta gaya font atau simbol baru?',
      a: 'Bisa. Kirimkan usulan Anda melalui email di halaman ini dan sebutkan contoh gaya yang Anda maksud bila ada. Setiap gaya baru akan saya uji dulu dengan teks contoh untuk memastikan tidak ada karakter yang rusak sebelum diterbitkan.',
    },
    {
      q: 'Mengapa gaya tertentu tampil sebagai kotak atau karakter rusak di perangkat saya?',
      a: 'Beberapa karakter Unicode yang jarang digunakan memang belum didukung oleh semua perangkat dan aplikasi, terutama versi lama. Coba perbarui aplikasi Anda, atau pilih gaya yang lebih umum seperti Tebal, Bubble, atau Small Caps yang dukungannya lebih luas. Jika masalahnya muncul di banyak gaya, laporkan ke saya lewat email beserta nama perangkat dan aplikasinya.',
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
    <div>
      {/* FAQ Schema Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
        Pertanyaan yang Sering Diajukan
      </h2>
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-3">
        Sebelum mengirim email, periksa dulu daftar ini — mungkin pertanyaan Anda sudah terjawab di
        sini.
      </p>

      <div className="mt-6 space-y-4">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.03 }}
              className="rounded-2xl border border-slate-200/80 dark:border-purple-900/30 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-all duration-200"
            >
              <button
                onClick={() => { if (!isOpen) playOpen(); setOpenIndex(isOpen ? null : idx); }}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 dark:text-white hover:text-purple-600 dark:hover:text-pink-400 transition-colors"
              >
                <span className="text-sm sm:text-base font-poppins flex items-center gap-3">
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
                    className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/40 dark:border-slate-700/40 pt-4"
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
  );
}
