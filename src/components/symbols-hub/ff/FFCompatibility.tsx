import React from 'react';
import Link from 'next/link';

const notes = [
  {
    title: 'Batas Panjang Nickname',
    desc: 'Free Fire membatasi panjang nickname, dan simbol bingkai seperti ꧁༺ ༻꧂ memakan beberapa karakter sekaligus. Susun nama inti yang pendek dulu, tambahkan satu bingkai, lalu periksa apakah masih muat sebelum memakai kartu ganti nama.',
  },
  {
    title: 'Simbol yang Ditolak Game',
    desc: 'Sebagian simbol Unicode langka bisa ditolak atau tampil sebagai kotak di perangkat tertentu. Bila nama ditolak, ganti simbol paling rumit dengan mahkota, bintang, atau bingkai yang umum dipakai pemain lain, lalu coba lagi.',
  },
  {
    title: 'Nama Guild & Squad',
    desc: 'Untuk guild, sepakati satu pola simbol yang sama untuk semua anggota, misalnya bingkai yang sama dengan nama berbeda di tengah. Pola yang konsisten membuat squad mudah dikenali di lobi dan hasil pertandingan.',
  },
  {
    title: 'Keterbacaan di Layar Kecil',
    desc: 'Nickname tampil kecil di daftar pemain dan kill feed. Nama dengan terlalu banyak simbol sulit dibaca teman satu tim. Uji susunan Anda dengan memperkecil tampilan: bila nama intinya masih terbaca, susunannya aman.',
  },
];

export function FFCompatibility() {
  return (
    <section className="py-16 bg-white dark:bg-slate-950 relative border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
          Tips Kompatibilitas Simbol FF
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Simbol yang bagus bukan yang paling rumit, melainkan yang diterima game, tampil benar di
          perangkat teman, dan tetap terbaca saat nickname muncul kecil di layar. Empat hal berikut
          paling sering menentukan berhasil atau tidaknya nickname bersimbol.
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {notes.map((n) => (
            <div key={n.title} className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-6">
              <h3 className="font-bold text-slate-900 dark:text-white font-poppins">{n.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{n.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Butuh nama lengkapnya sekalian? Buat nickname dengan{' '}
          <Link href="/free-fire" className="font-semibold text-purple-600 dark:text-pink-400 hover:underline">
            generator nama Free Fire
          </Link>{' '}
          lalu tambahkan simbol dari halaman ini, atau jelajahi kategori lain di{' '}
          <Link href="/simbol" className="font-semibold text-purple-600 dark:text-pink-400 hover:underline">
            katalog simbol aesthetic
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
