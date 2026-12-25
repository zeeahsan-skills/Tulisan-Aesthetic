'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Type, Camera, MessageCircle, Video } from 'lucide-react';

export const TikTokRelatedLinks: React.FC = () => {
  const relatedLinks = [
    // SEMANTIC-LINK
    { title: 'Font TikTok Keren', path: '/tiktok', desc: 'Generator bio & caption TikTok siap copy paste.', icon: <Video className="w-5 h-5 text-cyan-400" /> },
    { title: 'Font TikTok Nama Profil', path: '/font-tiktok', desc: 'Nama tampilan unik yang tetap mudah dicari.', icon: <Type className="w-5 h-5 text-pink-400" /> },
    {
      title: 'Font Instagram Guide',
      path: '/blog/font-instagram',
      desc: 'Panduan lengkap tulisan aesthetic untuk bio, caption, dan Story Instagram.',
      icon: <Camera className="w-5 h-5 text-pink-400" />,
    },
    {
      title: 'Font WhatsApp Guide',
      path: '/blog/font-whatsapp',
      desc: 'Trik memformat teks miring, tebal & font unik di obrolan WhatsApp.',
      icon: <MessageCircle className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: 'Apa Itu Unicode?',
      path: '/blog/apa-itu-unicode',
      desc: 'Penjelasan teknis standar Unicode dan rahasia generator font aesthetic.',
      icon: <BookOpen className="w-5 h-5 text-purple-400" />,
    },
    {
      title: 'Generator Font TikTok',
      path: '/platform/tiktok',
      desc: 'Alat konversi teks instan khusus profil, bio & caption TikTok.',
      icon: <Video className="w-5 h-5 text-cyan-400" />,
    },
    {
      title: 'Generator Huruf Keren',
      path: '/font/huruf-keren',
      desc: 'Ubah abjad latin biasa menjadi font estetik 50 gaya unik.',
      icon: <Type className="w-5 h-5 text-indigo-400" />,
    },
  ];

  return (
    <section className="py-12 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 my-12 rounded-3xl p-6 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-xl sm:text-2xl font-extrabold mb-2 text-slate-900 dark:text-slate-100">
          Artikel &amp; Alat Terkait
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-8">
          Jelajahi panduan gaya tulisan estetis dan alat pembuat font media sosial lainnya.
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
                className="bg-slate-50/70 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 rounded-2xl p-4 flex flex-col justify-between group transition-all block h-full hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      {item.icon}
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-cyan-300 transition-colors mb-1">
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
