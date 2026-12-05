'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Copy, Check, ArrowRight, MousePointerClick, ClipboardPaste, IdCard } from 'lucide-react';

export function FFUses() {
  const steps = [
    {
      icon: MousePointerClick,
      step: '01',
      title: 'Klik Simbol untuk Menyalin',
      desc: 'Pilih simbol dari koleksi di atas — mahkota, bingkai, bintang, atau senjata — lalu klik. Simbol langsung tersalin ke clipboard tanpa perlu diblok manual.',
    },
    {
      icon: ClipboardPaste,
      step: '02',
      title: 'Susun Nickname Anda',
      desc: 'Gabungkan simbol dengan nama dan font aesthetic: bingkai di kiri-kanan nama, mahkota di depan, bintang sebagai pemisah. Contoh susunan jadi ada di bagian berikutnya.',
    },
    {
      icon: IdCard,
      step: '03',
      title: 'Tempel di Profil Free Fire',
      desc: 'Buka Free Fire > Profil > ikon pensil di nama, lalu tempel susunan nickname Anda. Gunakan kartu ganti nama (rename card) jika nama sebelumnya sudah terdaftar.',
    },
  ];

  return (
    <section className="py-16 bg-slate-50/50 dark:bg-slate-950/50 relative border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-xs font-semibold mb-4">
            Panduan Penggunaan
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-3 font-poppins heading-gradient-soft-bright">
            Cara Pakai Simbol FF di Free Fire
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Tiga langkah cepat dari memilih simbol sampai nickname baru tampil di profil Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-3xl p-7"
              >
                <span className="absolute top-5 right-6 text-4xl font-extrabold text-orange-500/15 font-poppins">
                  {item.step}
                </span>
                <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-400 w-fit">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold font-poppins">{item.title}</h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 max-w-3xl mx-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <strong className="text-slate-900 dark:text-white">Kenapa simbol FF terasa wajib?</strong> Di lobby dan
          hasil pertandingan, nickname polos tenggelam di antara ratusan nama lain. Simbol
          mahkota, bingkai sayap ꧁༺ ༻꧂, dan penanda guild membuat nama Anda langsung dikenali
          sebagai pemain berpengalaman — bahkan sebelum pertandingan dimulai. Free Fire mendukung
          karakter Unicode ini secara resmi, jadi simbol akan tampil utuh di profil, kill feed,
          dan daftar teman.
        </div>
      </div>
    </section>
  );
}

interface FFExamplesProps {
  onCopy: (msg: string) => void;
}

const NICKNAME_EXAMPLES = [
  '꧁༺SULTAN༻꧂',
  '亗『ＢＯＳＳ』亗',
  '꧁☆ＫＩＮＧ☆꧂',
  '༄ᶦᶰᵈ᭄•Dewa•࿐',
  '꧁༒☬PEMBURU☬༒꧂',
  '★彡[ᴅᴇᴀᴅ ᴋɪʟʟᴇʀ]彡★',
  '乂ＢＡＤＢＯＹ乂',
  '꧁𖤍ＲＡＪＡ𖤍꧂',
];

export function FFExamples({ onCopy }: FFExamplesProps) {
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const handleCopy = (name: string) => {
    navigator.clipboard.writeText(name);
    setCopiedName(name);
    onCopy(`Nickname "${name}" berhasil disalin!`);
    setTimeout(() => setCopiedName(null), 1500);
  };

  return (
    <section className="py-16 bg-slate-50/50 dark:bg-slate-950/50 relative border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-xs font-semibold mb-4">
            Inspirasi Siap Pakai
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-3 font-poppins heading-gradient-soft-bright">
            Contoh Nickname FF Bersimbol
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Klik salah satu contoh untuk menyalinnya utuh, lalu ganti bagian namanya dengan nama
            Anda sendiri di dalam game.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {NICKNAME_EXAMPLES.map((name, idx) => {
            const isCopied = copiedName === name;
            return (
              <motion.button
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 4) * 0.05 }}
                onClick={() => handleCopy(name)}
                className={`rounded-2xl border px-5 py-4 flex items-center justify-between gap-3 transition-all ${
                  isCopied
                    ? 'bg-emerald-500/15 border-emerald-400/60'
                    : 'bg-white dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 hover:border-orange-500/60'
                }`}
              >
                <span className="font-bold text-base sm:text-lg break-all text-left">{name}</span>
                {isCopied ? (
                  <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <Copy className="w-5 h-5 text-slate-500 shrink-0" />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FFRelated() {
  const links = [
    {
      title: 'Simbol Keren Hub',
      path: '/simbol',
      desc: 'Direktori semua kategori simbol aesthetic dalam satu tempat.',
      sample: '★ ♡ ✿ ➜',
    },
    {
      title: 'Simbol Mahkota (Crown)',
      path: '/simbol/mahkota',
      desc: 'Koleksi mahkota raja & ratu lengkap untuk nickname pro player.',
      sample: '亗 👑 ♛ ♕',
    },
    {
      title: 'Simbol Bintang (Star)',
      path: '/simbol/bintang',
      desc: 'Simbol bintang estetik untuk bio dan nickname game.',
      sample: '★ ✦ ✧ ✪',
    },
    {
      title: 'Simbol Panah (Arrow)',
      path: '/simbol/panah',
      desc: '200+ simbol panah untuk caption, bio, dan nickname.',
      sample: '➜ ➤ ➔ ➸',
    },
    {
      title: 'Generator Nama Keren',
      path: '/font/nama-keren',
      desc: 'Buat nama stylish lengkap untuk FF, MLBB, dan PUBG.',
      sample: '꧁༺ 𝒩𝒶𝓂𝒶 ༻꧂',
    },
    {
      title: 'Huruf Keren',
      path: '/font/huruf-keren',
      desc: '50 gaya font aesthetic untuk dipadukan dengan simbol FF.',
      sample: 'ʜᴜʀᴜғ ᴋᴇʀᴇɴ',
    },
  ];

  return (
    <section className="py-16 bg-slate-50/50 dark:bg-slate-950/50 relative border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-3 font-poppins heading-gradient-soft-bright">
            Halaman Simbol Terkait
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Lengkapi nickname Anda dengan kategori simbol dan generator font lainnya.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {links.map((item, idx) => (
            <motion.div
              key={item.path + idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link
                href={item.path}
                className="block h-full bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-orange-500/50 rounded-3xl p-6 transition-all group"
              >
                <p className="text-xl text-slate-900 dark:text-slate-100">{item.sample}</p>
                <h3 className="mt-3 font-bold font-poppins flex items-center gap-1.5">
                  {item.title}
                  <ArrowRight className="w-4 h-4 text-orange-400 group-hover:translate-x-1 transition-transform" />
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
