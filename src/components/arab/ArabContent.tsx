'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  BookOpen,
  Camera,
  MessageCircle,
  Gamepad2,
  Heart,
  MousePointerClick,
  ClipboardPaste,
  Search,
  ArrowRight,
} from 'lucide-react';

export function ArabAbout() {
  return (
    <section
      id="tentang-tulisan-arab"
      className="py-16 sm:py-24 bg-slate-50/50 dark:bg-slate-950/50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400">
              Penjelasan Utama
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins leading-tight heading-gradient-soft">
              Tentang Tulisan Arab Aesthetic
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Tulisan Arab aesthetic</strong> adalah frasa dan ucapan berbahasa Arab —
              seperti Bismillah, Alhamdulillah, dan shalawat — yang ditulis dengan karakter Arab
              Unicode asli dan disajikan dalam beberapa varian tampilan: polos, lengkap dengan{' '}
              <strong>harakat</strong> (tanda baca fathah, kasrah, dhammah), hingga dihias ornamen
              kaligrafi seperti kurung ﴿ ﴾ dan ligatur khusus ﷽.
            </p>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Berbeda dengan gambar kaligrafi, teks di halaman ini adalah karakter digital
              sungguhan dari blok Unicode Arabic. Artinya, teks bisa disalin, ditempel, dan tetap
              terbaca sebagai teks di Instagram, WhatsApp, TikTok, dan game — sekaligus tampil
              indah seperti kaligrafi karena harakat dan ornamennya ikut tersalin.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                'Teks Arab Unicode asli — bukan gambar, bisa disalin & ditempel di mana saja.',
                'Tiga varian per frasa: biasa, berharakat lengkap, dan dekorasi kaligrafi.',
                'Dilengkapi arti bahasa Indonesia agar Anda tahu makna yang dibagikan.',
                'Gratis tanpa aplikasi tambahan, tanpa daftar, tanpa batas pemakaian.',
              ].map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-slate-700 dark:text-slate-200 text-sm sm:text-base"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-purple-900/40 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-pink-400">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-poppins">
                  Kenapa Harakat Membuatnya Indah?
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Rahasia tampilan kaligrafi pada teks digital.
                </p>
              </div>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                <strong className="text-slate-900 dark:text-white">Harakat</strong> adalah tanda
                kecil di atas dan di bawah huruf Arab ( ً ُ ِ ّ ْ ). Selain membantu membaca
                dengan benar, susunan harakat membuat teks terlihat rapat, berirama, dan mirip
                tulisan mushaf — inilah yang memberi kesan aesthetic.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">Ornamen kaligrafi</strong>{' '}
                seperti ﴿ ﴾ (kurung bunga) dan ۞ dipakai untuk membingkai frasa pendek agar
                tampak seperti kutipan ayat atau hadis pada poster dakwah.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">Ligatur khusus</strong>{' '}
                seperti ﷽ adalah satu karakter Unicode yang merangkum seluruh kalimat Basmalah —
                bentuknya sangat ikonik dan langsung dikenali di bio maupun status.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ArabUses() {
  const uses = [
    {
      icon: Camera,
      title: 'Bio Instagram & TikTok',
      desc: 'Tempel Bismillah atau shalawat di baris pertama bio agar profil terlihat religius dan estetik. Varian berharakat paling menonjol di antara teks Latin biasa.',
    },
    {
      icon: MessageCircle,
      title: 'Status & Chat WhatsApp',
      desc: 'Kirim ucapan Assalamualaikum, ucapan Jumat berkah, atau pengingat Astaghfirullah di status dan grup keluarga dengan tampilan Arab yang rapi tanpa mengetik manual.',
    },
    {
      icon: Gamepad2,
      title: 'Nickname Game Bernuansa Islami',
      desc: 'Banyak pemain FF, MLBB, dan PUBG memakai frasa Arab pendek atau ornamen ﷽ pada nickname agar terlihat unik dan membawa identitas Muslim yang kuat.',
    },
    {
      icon: Heart,
      title: 'Caption & Ucapan Hari Raya',
      desc: 'Gunakan Jazakallah Khairan untuk berterima kasih, Barakallah untuk mendoakan, dan Inna Lillahi untuk ucapan belasungkawa — semua siap salin beserta artinya.',
    },
  ];

  return (
    <section id="kegunaan-tulisan-arab" className="py-16 sm:py-24 bg-white dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400">
            Kegunaan Populer
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
            Kegunaan Tulisan Arab untuk Bio & Nickname
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Frasa Arab yang tepat membuat profil dan pesan Anda terasa lebih bermakna sekaligus
            indah dipandang.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {uses.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-slate-50 dark:bg-slate-800/60 rounded-3xl p-6 border border-slate-200/80 dark:border-purple-900/30 hover:shadow-lg transition-shadow"
              >
                <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-pink-400 w-fit">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white font-poppins">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ArabTutorial() {
  const steps = [
    {
      icon: Search,
      step: '01',
      title: 'Cari Frasa yang Dibutuhkan',
      desc: 'Gulir koleksi di bagian atas halaman ini dan temukan frasa yang Anda cari — setiap kartu dilengkapi nama Latin dan artinya dalam bahasa Indonesia.',
    },
    {
      icon: MousePointerClick,
      step: '02',
      title: 'Klik Varian untuk Menyalin',
      desc: 'Klik varian yang Anda sukai: Biasa untuk tampilan bersih, Berharakat untuk nuansa kaligrafi mushaf, atau Dekorasi untuk frasa berbingkai ornamen. Teks langsung tersalin.',
    },
    {
      icon: ClipboardPaste,
      step: '03',
      title: 'Tempel di Aplikasi Tujuan',
      desc: 'Buka bio Instagram, status WhatsApp, atau kolom nickname game, tekan dan tahan, lalu pilih "Tempel". Tulisan Arab tampil utuh dari kanan ke kiri secara otomatis.',
    },
  ];

  return (
    <section
      id="cara-pakai-tulisan-arab"
      className="py-16 sm:py-24 bg-slate-50/50 dark:bg-slate-950/50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400">
            Panduan Penggunaan
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
            Cara Memakai Tulisan Arab Aesthetic
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Tidak perlu keyboard Arab dan tidak perlu menghafal letak harakat — cukup klik dan
            tempel.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/80 dark:border-purple-900/30 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="absolute top-6 right-7 text-4xl font-extrabold text-purple-500/15 font-poppins">
                  {item.step}
                </span>
                <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-pink-400 w-fit">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white font-poppins">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ArabRelated() {
  const pages = [
    {
      title: 'Huruf Keren',
      url: '/font/huruf-keren',
      desc: 'Generator tulisan aesthetic & font keren stylish 50 gaya.',
      preview: 'ʜᴜʀᴜғ ᴋᴇʀᴇɴ',
    },
    {
      title: 'Tulisan Kosong',
      url: '/font/tulisan-kosong',
      desc: 'Generator teks kosong untuk pesan WA & nickname game.',
      preview: 'Blank Text',
    },
    {
      title: 'Font Tebal',
      url: '/font/tebal',
      desc: 'Generator tulisan tebal bold Unicode untuk bio & caption.',
      preview: '𝗧𝗲𝗸𝘀 𝗧𝗲𝗯𝗮𝗹 𝗕𝗼𝗹𝗱',
    },
    {
      title: 'Generator Nama Keren',
      url: '/font/nama-keren',
      desc: 'Kumpulan gaya nama stylish untuk game & sosial media.',
      preview: '꧁༺ 𝒫𝓇𝑜 𝒢𝒶𝓂𝑒𝓇 ༻꧂',
    },
  ];

  return (
    <section id="halaman-terkait" className="py-16 sm:py-24 bg-white dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400">
            Jelajahi Juga
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
            Alat & Font Terkait
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Padukan tulisan Arab dengan gaya font Latin aesthetic lainnya.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pages.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link
                href={item.url}
                className="block h-full bg-slate-50 dark:bg-slate-800/60 rounded-3xl p-6 border border-slate-200/80 dark:border-purple-900/30 hover:border-purple-400/60 hover:shadow-lg transition-all group"
              >
                <p className="text-lg text-slate-800 dark:text-slate-100 break-words">
                  {item.preview}
                </p>
                <h3 className="mt-3 font-bold text-slate-900 dark:text-white font-poppins flex items-center gap-1.5">
                  {item.title}
                  <ArrowRight className="w-4 h-4 text-purple-600 dark:text-pink-400 group-hover:translate-x-1 transition-transform" />
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{item.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
