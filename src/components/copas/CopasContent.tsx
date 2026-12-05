'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ClipboardCopy,
  Keyboard,
  MousePointerClick,
  ClipboardPaste,
  Camera,
  Music2,
  MessageCircle,
  Globe,
  MessagesSquare,
  Gamepad2,
  ArrowRight,
} from 'lucide-react';

export function CopasAbout() {
  return (
    <section
      id="apa-itu-copas-font"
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
              Apa Itu Copas Font Online?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Copas</strong> adalah singkatan gaul dari <em>copy paste</em> (salin tempel).{' '}
              <strong>Copas font online</strong> berarti cara mendapatkan font keren hanya dengan
              menyalin teks yang sudah diubah gayanya dari sebuah generator di browser, lalu
              menempelkannya ke aplikasi lain — tanpa menginstal berkas font, tanpa aplikasi
              keyboard, dan tanpa ribet.
            </p>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Rahasianya ada pada <strong>Unicode</strong>: setiap huruf biasa dipetakan ke
              karakter Unicode yang bentuknya berbeda (tebal, miring, small caps, gothic, bubble,
              dan puluhan gaya lain). Karena yang disalin adalah teks asli, hasilnya bisa ditempel
              di hampir semua kolom teks — dari bio media sosial sampai nickname game — dan tetap
              tampil bergaya di perangkat orang lain.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                'Tidak perlu instal font atau aplikasi keyboard tambahan di HP.',
                'Hasil copas tampil sama di HP teman karena berbentuk teks Unicode.',
                '50 gaya font dalam satu tempat: tebal, kursif, gothic, bubble, glitch, dan lainnya.',
                'Gratis tanpa batas — copas sebanyak yang Anda mau, kapan saja.',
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
                <ClipboardCopy className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-poppins">
                  Bedanya dengan Font Biasa?
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Kenapa copas font selalu berhasil ditempel.
                </p>
              </div>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                <strong className="text-slate-900 dark:text-white">Font biasa (.ttf/.otf)</strong>{' '}
                harus diinstal di setiap perangkat. Jika HP teman tidak punya font tersebut, teks
                Anda tampil sebagai huruf standar atau bahkan kotak-kotak.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">Copas font Unicode</strong>{' '}
                membawa gayanya di dalam karakternya sendiri. Sekali disalin, bentuk huruf ikut
                berpindah — penerima tidak perlu menginstal apa pun untuk melihatnya.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">Hasilnya fleksibel:</strong>{' '}
                teks copas bisa diedit lagi huruf per huruf, digabung dengan simbol, dan dipakai
                ulang di platform yang berbeda-beda.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function CopasTutorial() {
  const steps = [
    {
      icon: Keyboard,
      step: '01',
      title: 'Ketik Teks Anda',
      desc: 'Tulis nama, kata, atau kalimat pada kolom generator di bagian atas halaman ini. Hasil konversi ke 50 gaya font muncul secara real-time di bawahnya.',
    },
    {
      icon: MousePointerClick,
      step: '02',
      title: 'Klik Gaya untuk Copas',
      desc: 'Telusuri daftar gaya — tebal, miring, small caps, gothic, bubble, dan lainnya — lalu klik tombol salin pada gaya yang paling Anda sukai. Teks otomatis tersimpan di clipboard.',
    },
    {
      icon: ClipboardPaste,
      step: '03',
      title: 'Tempel di Mana Saja',
      desc: 'Buka aplikasi tujuan, tekan dan tahan kolom teksnya, lalu pilih "Tempel". Di komputer, cukup tekan Ctrl + V (Windows) atau Cmd + V (Mac). Selesai!',
    },
  ];

  return (
    <section id="cara-copas-font" className="py-16 sm:py-24 bg-white dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400">
            Panduan Penggunaan
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
            Cara Copas Font dalam 3 Langkah
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Dari teks biasa menjadi font aesthetic siap pakai — prosesnya kurang dari 10 detik.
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
                className="relative bg-slate-50 dark:bg-slate-800/60 rounded-3xl p-8 border border-slate-200/80 dark:border-purple-900/30 shadow-sm hover:shadow-md transition-shadow"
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

export function CopasPlatforms() {
  const platforms = [
    {
      icon: Camera,
      title: 'Instagram',
      desc: 'Bio, nama profil, caption, dan komentar. Font copas membuat profil menonjol di antara akun lain yang memakai huruf standar.',
    },
    {
      icon: Music2,
      title: 'TikTok',
      desc: 'Nama tampilan, bio, dan komentar video. Gaya small caps dan bubble sangat populer di kalangan kreator TikTok Indonesia.',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      desc: 'Info profil, status, dan pesan chat. Tempel font tebal atau kursif Unicode tanpa perlu kode bintang (*) atau garis bawah.',
    },
    {
      icon: Globe,
      title: 'Facebook',
      desc: 'Nama profil, postingan, dan komentar grup. Font copas membantu status dan jualan online Anda terlihat lebih menarik.',
    },
    {
      icon: MessagesSquare,
      title: 'Discord & Telegram',
      desc: 'Display name, nama role, dan nama channel server. Gaya gothic dan monospace cocok untuk komunitas gaming dan teknologi.',
    },
    {
      icon: Gamepad2,
      title: 'Game Online',
      desc: 'Nickname Free Fire, Mobile Legends, PUBG, dan Roblox. Gabungkan font copas dengan simbol mahkota dan bingkai ꧁༺ ༻꧂ untuk nama paling mencolok di lobby.',
    },
  ];

  return (
    <section
      id="copas-font-untuk-platform"
      className="py-16 sm:py-24 bg-slate-50/50 dark:bg-slate-950/50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400">
            Kompatibilitas
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
            Copas Font untuk Platform Apa Saja?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Selama platformnya menerima teks Unicode, hasil copas dari generator ini bisa
            ditempel dan tampil dengan gaya yang sama.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platforms.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-purple-900/30 hover:shadow-lg transition-shadow"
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

export function CopasRelated() {
  const pages = [
    {
      title: 'Huruf Keren',
      url: '/font/huruf-keren',
      desc: 'Generator tulisan aesthetic & font keren stylish 50 gaya.',
      preview: 'ʜᴜʀᴜғ ᴋᴇʀᴇɴ',
    },
    {
      title: 'Font Tebal',
      url: '/font/tebal',
      desc: 'Generator tulisan tebal bold Unicode untuk bio & caption.',
      preview: '𝗧𝗲𝗸𝘀 𝗧𝗲𝗯𝗮𝗹 𝗕𝗼𝗹𝗱',
    },
    {
      title: 'Tulisan Arab Aesthetic',
      url: '/font/arab-aesthetic',
      desc: 'Kumpulan teks Arab indah: Bismillah, Alhamdulillah & shalawat.',
      preview: 'بِسْمِ اللَّهِ',
    },
    {
      title: 'Tulisan Kosong',
      url: '/font/tulisan-kosong',
      desc: 'Generator teks kosong untuk pesan WA & nickname game.',
      preview: 'Blank Text',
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
            Butuh gaya yang lebih spesifik? Kunjungi halaman font khusus berikut.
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
