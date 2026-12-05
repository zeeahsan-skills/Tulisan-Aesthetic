'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Camera,
  FileText,
  GraduationCap,
  Briefcase,
  MousePointerClick,
  ChartColumn,
  Wrench,
  ArrowRight,
} from 'lucide-react';

export function PenghitungUses() {
  const uses = [
    {
      icon: Camera,
      title: 'Mengecek Batas Bio & Caption',
      desc: 'Bio Instagram hanya menerima 150 karakter dan nama profil 30 karakter. Hitung dulu di sini agar bio aesthetic Anda tidak terpotong saat ditempel. Meteran bio di alat ini menunjukkan sisa karakter secara langsung.',
    },
    {
      icon: FileText,
      title: 'Caption TikTok & Media Sosial',
      desc: 'Setiap platform punya batas berbeda: caption TikTok, postingan X (Twitter) 280 karakter, dan status WhatsApp 700 karakter. Dengan penghitung karakter, Anda bisa menyusun teks yang pas tanpa menebak-nebak.',
    },
    {
      icon: GraduationCap,
      title: 'Tugas Sekolah & Esai Kuliah',
      desc: 'Guru dan dosen sering memberi syarat jumlah kata minimum atau maksimum untuk esai, makalah, dan abstrak skripsi (biasanya 150–250 kata). Penghitung kata memastikan tugas Anda memenuhi syarat sebelum dikumpulkan.',
    },
    {
      icon: Briefcase,
      title: 'Pekerjaan & Penulisan Profesional',
      desc: 'Penulis artikel, copywriter, dan admin media sosial memakai hitungan kata untuk memenuhi brief klien, menyusun meta description SEO (maksimal ±155 karakter), dan menjaga panjang konten tetap konsisten.',
    },
  ];

  return (
    <section
      id="kegunaan-penghitung-kata"
      className="py-16 sm:py-24 bg-slate-50/50 dark:bg-slate-950/50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400">
            Kegunaan Populer
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
            Kegunaan Penghitung Kata & Karakter
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Dari bio media sosial sampai skripsi — banyak hal ternyata punya batas kata dan
            karakter yang harus dipatuhi.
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

export function PenghitungTutorial() {
  const steps = [
    {
      icon: MousePointerClick,
      step: '01',
      title: 'Ketik atau Tempel Teks',
      desc: 'Tulis langsung pada kolom teks di bagian atas halaman ini, atau tempel (paste) teks dari dokumen, catatan, atau aplikasi lain. Tidak ada batas panjang teks yang bisa dihitung.',
    },
    {
      icon: ChartColumn,
      step: '02',
      title: 'Lihat Hasil Secara Real-Time',
      desc: 'Enam kartu statistik di atas kolom berubah mengikuti setiap ketikan: jumlah kata, karakter, karakter tanpa spasi, kalimat, paragraf, dan estimasi waktu baca. Perhatikan juga meteran batas bio Instagram di bawah kolom.',
    },
    {
      icon: Wrench,
      step: '03',
      title: 'Sesuaikan lalu Salin',
      desc: 'Jika teks melebihi batas tujuan Anda, potong langsung di kolom ini sampai angkanya pas. Setelah sesuai, tekan tombol "Salin Teks" dan tempel hasilnya ke aplikasi tujuan.',
    },
  ];

  return (
    <section
      id="cara-menggunakan-penghitung-kata"
      className="py-16 sm:py-24 bg-white dark:bg-slate-900 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400">
            Panduan Penggunaan
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
            Cara Menggunakan Penghitung Kata
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Tanpa instal, tanpa daftar — buka halaman ini dan hasil hitungan langsung bekerja
            mengikuti ketikan Anda.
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

        <div className="mt-10 max-w-3xl mx-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          <strong className="text-slate-900 dark:text-white">Cara menghitung:</strong> kata
          dihitung dari rangkaian huruf yang dipisahkan spasi atau baris baru; kalimat dihitung
          dari tanda titik, tanda seru, dan tanda tanya; paragraf dihitung dari blok teks yang
          dipisahkan baris kosong. Semua perhitungan terjadi di browser Anda — teks tidak dikirim
          atau disimpan di server mana pun.
        </div>
      </div>
    </section>
  );
}

export function PenghitungRelated() {
  const pages = [
    {
      title: 'Copas Font Online',
      url: '/copas-font',
      desc: 'Copy paste font aesthetic 50 gaya untuk bio & nickname.',
      preview: '𝐶𝑜𝑝𝑎𝑠 𝐹𝑜𝑛𝑡',
    },
    {
      title: 'Tulisan Kosong',
      url: '/font/tulisan-kosong',
      desc: 'Generator teks kosong untuk pesan WA & nickname game.',
      preview: 'Blank Text',
    },
    {
      title: 'Huruf Keren',
      url: '/font/huruf-keren',
      desc: 'Generator tulisan aesthetic & font keren stylish 50 gaya.',
      preview: 'ʜᴜʀᴜғ ᴋᴇʀᴇɴ',
    },
    {
      title: 'Font Tiny / Kecil',
      url: '/font/tiny',
      desc: 'Huruf kecil mini untuk bio yang ringkas dan rapi.',
      preview: 'ᵀᵘˡⁱˢᵃⁿ ᴷᵉᶜⁱˡ',
    },
  ];

  return (
    <section id="halaman-terkait" className="py-16 sm:py-24 bg-slate-50/50 dark:bg-slate-950/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400">
            Jelajahi Juga
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
            Alat & Font Terkait
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Setelah jumlah katanya pas, percantik teksnya dengan alat gratis lainnya.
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
                className="block h-full bg-white dark:bg-slate-800/60 rounded-3xl p-6 border border-slate-200/80 dark:border-purple-900/30 hover:border-purple-400/60 hover:shadow-lg transition-all group"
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
