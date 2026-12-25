'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Type, Sparkles, MessageCircle } from 'lucide-react';

export const CoolNamesRelatedLinks: React.FC = () => {
  const relatedLinks = [
    // SEMANTIC-LINK
    { title: 'Nama Keren Aesthetic', path: '/keren', desc: 'Nickname siap pakai untuk game & media sosial.', icon: <Sparkles className="w-5 h-5 text-purple-400" /> },
    {
      title: 'Apa Itu Unicode?',
      path: '/blog/apa-itu-unicode',
      desc: 'Panduan lengkap standar Unicode dan cara kerja generator font.',
      icon: <BookOpen className="w-5 h-5 text-purple-400" />,
    },
    {
      title: 'Font Aesthetic Bio Instagram',
      path: '/platform/instagram',
      desc: 'Generator font aesthetic khusus bio & caption profil Instagram.',
      icon: <BookOpen className="w-5 h-5 text-pink-400" />,
    },
    {
      title: 'Font Aesthetic TikTok',
      path: '/platform/tiktok',
      desc: 'Ubah teks postingan & bio TikTok agar masuk ke FYP.',
      icon: <BookOpen className="w-5 h-5 text-cyan-400" />,
    },
    {
      title: 'Format Teks WhatsApp',
      path: '/platform/whatsapp',
      desc: 'Trik memformat pesan tebal, miring & font gelembung WA.',
      icon: <MessageCircle className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: 'Generator Nama Keren Utama',
      path: '/font/nama-keren',
      desc: 'Pembuat nickname estetik umum untuk seluruh platform game.',
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
    },
    {
      title: 'Generator Huruf Keren',
      path: '/font/huruf-keren',
      desc: 'Ubah abjad latin biasa menjadi font estetik 50 gaya.',
      icon: <Type className="w-5 h-5 text-indigo-400" />,
    },
  ];

  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 my-12 rounded-3xl p-6 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-xl sm:text-2xl font-extrabold mb-2 text-slate-900 dark:text-slate-100">
          Artikel & Generator Terkait
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-8">
          Baca panduan gaya tulisan estetik dan tutorial media sosial lainnya.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {relatedLinks.map((item, idx) => (
            <motion.div
              key={item.path + idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.2, delay: idx * 0.04 }}
            >
              <Link
                href={item.path}
                className="bg-slate-50/70 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-purple-500/50 rounded-2xl p-4 flex flex-col justify-between group transition-all block h-full hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      {item.icon}
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
