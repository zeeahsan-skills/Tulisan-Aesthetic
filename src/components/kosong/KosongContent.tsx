'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  MessageCircleOff,
  Gamepad2,
  MessageSquare,
  Smartphone,
  Copy,
  MousePointerClick,
  SlidersHorizontal,
  Type,
  Ghost,
  User,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export function KosongAbout() {
  return (
    <section
      id="apa-itu-tulisan-kosong"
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
              Apa Itu Tulisan Kosong?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Tulisan kosong</strong> (bahasa Inggris: <em>blank text</em> atau{' '}
              <em>empty text</em>) adalah teks yang terlihat kosong di layar, padahal sebenarnya
              berisi karakter Unicode khusus yang tidak menampilkan bentuk huruf apa pun.
              Karakter yang paling sering dipakai adalah <strong>Braille Blank (U+2800)</strong>,{' '}
              <strong>Hangul Filler (U+3164)</strong>, dan{' '}
              <strong>Zero-Width Space (U+200B)</strong>.
            </p>
            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Karena aplikasi seperti WhatsApp, TikTok, dan Free Fire menolak pesan atau nama yang
              benar-benar kosong, karakter tak terlihat inilah yang dipakai sebagai jalan keluar:
              aplikasi membaca adanya karakter, tetapi mata manusia hanya melihat ruang kosong.
              Hasilnya, Anda bisa mengirim pesan kosong, memakai nickname tanpa huruf, atau
              menulis komentar kosong yang membingungkan teman.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                'Bukan spasi biasa — spasi normal akan dihapus otomatis oleh kebanyakan aplikasi.',
                'Terbaca sebagai teks asli oleh WhatsApp, TikTok, Instagram, dan game online.',
                'Bisa diatur jumlahnya dari 1 sampai 1.000 karakter dalam sekali salin.',
                '100% gratis tanpa aplikasi tambahan dan tanpa pendaftaran akun.',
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
                <Ghost className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-poppins">
                  Perbedaan 3 Karakter Kosong
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Pilih karakter yang paling cocok dengan kebutuhan Anda.
                </p>
              </div>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                <strong className="text-slate-900 dark:text-white">Braille Blank (U+2800)</strong>{' '}
                adalah karakter kosong selebar satu huruf dari blok Braille. Inilah yang paling
                stabil untuk pesan kosong WhatsApp dan komentar TikTok karena hampir semua
                platform mengakuinya sebagai teks.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">Hangul Filler (U+3164)</strong>{' '}
                berasal dari aksara Korea dan lebar tampilannya mirip huruf sungguhan, sehingga
                populer untuk nickname kosong di Free Fire dan Mobile Legends.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">
                  Zero-Width Space (U+200B)
                </strong>{' '}
                benar-benar berlebar nol. Ia tidak terlihat sama sekali dan sering dipakai untuk
                memberi jeda tersembunyi di tengah kata atau membuat bio tampak rapi.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function KosongUses() {
  const uses = [
    {
      icon: MessageCircleOff,
      title: 'Pesan Kosong WhatsApp',
      desc: 'Kirim chat kosong ke teman atau grup untuk bercanda dan membuat penasaran. WhatsApp tidak mengizinkan pesan benar-benar kosong, tetapi karakter Braille Blank selalu lolos terkirim.',
    },
    {
      icon: Gamepad2,
      title: 'Nickname FF Tanpa Nama',
      desc: 'Buat nickname Free Fire, Mobile Legends, atau PUBG yang tampak kosong dan misterius. Gunakan Hangul Filler agar nama tetap terbaca sistem game tetapi tidak terlihat pemain lain.',
    },
    {
      icon: MessageSquare,
      title: 'Komentar Kosong TikTok & IG',
      desc: 'Tulis komentar yang tampak kosong di TikTok dan Instagram. Komentar jenis ini selalu menarik perhatian karena terlihat mustahil dilakukan.',
    },
    {
      icon: User,
      title: 'Nama Profil & Bio Minimalis',
      desc: 'Isi nama tampilan atau bio dengan teks kosong untuk tampilan profil yang bersih, misterius, dan berbeda dari pengguna lain.',
    },
    {
      icon: Type,
      title: 'Spasi untuk Format Teks',
      desc: 'Sisipkan karakter kosong di antara kata atau di awal baris untuk merapikan caption, membuat indentasi, dan memisahkan bagian teks di bio Instagram.',
    },
    {
      icon: Sparkles,
      title: 'Status & Nama Grup Unik',
      desc: 'Jadikan status WhatsApp atau nama grup tampak kosong agar terlihat unik dan membuat anggota grup bertanya-tanya bagaimana cara membuatnya.',
    },
  ];

  return (
    <section id="kegunaan-tulisan-kosong" className="py-16 sm:py-24 bg-white dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400">
            Kegunaan Populer
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
            Untuk Apa Tulisan Kosong Dipakai?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Teks kosong bukan sekadar lelucon — ada banyak kegunaan praktisnya di media sosial dan
            game online.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

export function KosongTutorial() {
  const steps = [
    {
      icon: SlidersHorizontal,
      step: '01',
      title: 'Pilih Karakter & Jumlah',
      desc: 'Pada generator di bagian atas halaman ini, pilih jenis karakter kosong (Braille Blank disarankan untuk WhatsApp) lalu atur jumlah karakter dengan slider atau tombol cepat.',
    },
    {
      icon: MousePointerClick,
      step: '02',
      title: 'Klik Tombol Salin',
      desc: 'Tekan tombol "Salin Tulisan Kosong". Seluruh karakter kosong langsung tersimpan di clipboard HP atau komputer Anda, ditandai dengan pemberitahuan berhasil disalin.',
    },
    {
      icon: Copy,
      step: '03',
      title: 'Tempel di Aplikasi Tujuan',
      desc: 'Buka WhatsApp, TikTok, Instagram, atau game Anda, tekan dan tahan pada kolom teks, lalu pilih "Tempel" (Paste). Tulisan kosong siap dikirim atau disimpan.',
    },
  ];

  return (
    <section
      id="cara-menggunakan-tulisan-kosong"
      className="py-16 sm:py-24 bg-slate-50/50 dark:bg-slate-950/50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400">
            Panduan Penggunaan
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
            Cara Menggunakan Tulisan Kosong
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Hanya butuh 3 langkah dan kurang dari 10 detik — tanpa aplikasi tambahan apa pun.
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

        <div className="mt-10 max-w-3xl mx-auto flex items-start gap-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5">
          <Smartphone className="w-5 h-5 text-purple-600 dark:text-pink-400 shrink-0 mt-0.5" />
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong className="text-slate-900 dark:text-white">Tips:</strong> untuk pesan kosong
            WhatsApp yang panjang seperti &quot;dinding kosong&quot;, gunakan 500–1.000 karakter
            Braille Blank. Untuk nickname game, cukup 1–3 karakter Hangul Filler agar tidak
            melebihi batas nama di dalam game.
          </p>
        </div>
      </div>
    </section>
  );
}

export function KosongRelated() {
  const pages = [
    // SEMANTIC-LINK
    { title: 'Teks Kosong Copy Paste', url: '/teks-kosong', desc: 'Pesan kosong, nama kosong & komentar kosong siap salin.', preview: '(kosong)' },
    {
      title: 'Huruf Keren',
      url: '/font/huruf-keren',
      desc: 'Generator tulisan aesthetic & font keren stylish 50 gaya.',
      preview: 'ʜᴜʀᴜғ ᴋᴇʀᴇɴ',
    },
    {
      title: 'Tulisan Arab Aesthetic',
      url: '/font/arab-aesthetic',
      desc: 'Kumpulan teks Arab indah: Bismillah, Alhamdulillah & shalawat.',
      preview: 'بِسْمِ اللَّهِ',
    },
    {
      title: 'Font Tiny / Kecil',
      url: '/font/tiny',
      desc: 'Huruf kecil mini di atas (superscript) dan di bawah.',
      preview: 'ᵀᵘˡⁱˢᵃⁿ ᴷᵉᶜⁱˡ',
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
            Kombinasikan tulisan kosong dengan gaya font dan alat gratis lainnya.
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
                <p className="text-lg text-slate-800 dark:text-slate-100 break-words">{item.preview}</p>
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
