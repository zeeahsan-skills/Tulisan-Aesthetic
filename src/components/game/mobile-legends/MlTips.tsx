'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, AlignLeft, Users, Lightbulb, Swords, Share2 } from 'lucide-react';

export const MlTips: React.FC = () => {
  const tips = [
    {
      title: 'Batas Karakter Nickname MLBB (Max 20 Karakter)',
      icon: <AlignLeft className="w-5 h-5 text-indigo-400" />,
      desc: 'Mobile Legends menetapkan batas panjang nickname maksimal 20 karakter. Perhatikan bahwa beberapa simbol Unicode berukuran ganda dapat memakan 2 slot karakter.',
    },
    {
      title: 'Kompatibilitas Unicode & Moonton Engine',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      desc: 'Seluruh simbol dan gaya font pada generator kami menggunakan karakter Unicode standar agar tampil baik di Android & iOS dan mengurangi risiko kotak putih (?) di papan skor atau layar Draft Pick.',
    },
    {
      title: 'Gaya Teks Yang Mudah Dibaca (Legibility)',
      icon: <CheckCircle2 className="w-5 h-5 text-cyan-400" />,
      desc: 'Pilih kombinasi font Unicode seperti Small Caps atau Bold Script yang tetap jelas terbaca saat mencetak Kill Notification (Kill Feed) di dalam pertandingan.',
    },
    {
      title: 'Ide Naming Squad & Clan Esports (MPL Style)',
      icon: <Users className="w-5 h-5 text-purple-400" />,
      desc: 'Gunakan pemisah khusus seperti titik tengah (•) atau spasi transparan untuk memisahkan Tag Squad (misalnya RRQ • NAMA) agar terlihat seperti pro player turnamen.',
    },
    {
      title: 'Tips Membuat Nama Unik Tanpa Kembar',
      icon: <Lightbulb className="w-5 h-5 text-amber-400" />,
      desc: 'Jika nama favorit Anda sudah dipakai pemain lain, tambahkan kanji Jepang (乂, 帝) atau mahkota kecil di awal/akhir nama agar akun Anda tetap unik.',
    },
    {
      title: 'Sesuaikan Gaya dengan Role Hero Andalan',
      icon: <Swords className="w-5 h-5 text-rose-400" />,
      desc: 'User tank dan fighter sering memakai gaya Bold atau Gothic yang terasa kokoh, sedangkan assassin dan marksman cocok dengan gaya Small Caps yang gesit dan clean. Menyelaraskan gaya huruf dengan role andalan membuat nickname Anda bercerita sebelum pertandingan dimulai — lawan langsung tahu gaya bermain yang akan mereka hadapi.',
    },
    {
      title: 'Satu Nama untuk Game & Media Sosial',
      icon: <Share2 className="w-5 h-5 text-sky-400" />,
      desc: 'Banyak pemain MLBB juga membuat konten di TikTok dan Instagram. Memakai nickname yang sama persis dengan nama akun media sosial memudahkan penonton menemukan dan mengikuti Anda setelah menonton pertandingan atau highlight. Konsistensi nama di semua platform adalah langkah sederhana membangun identitas sebagai pemain atau kreator.',
    },
  ];

  return (
    <section className="py-16 bg-white dark:bg-slate-900 relative border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-3 heading-gradient-soft-bright">
            Tips Membuat Nickname Mobile Legends Keren
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Panduan lengkap agar nickname MLBB Anda terlihat profesional, unik, tidak mudah ditiru, dan memenuhi standar game Moonton.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip, idx) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="bg-slate-50/70 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-lg flex flex-col justify-between hover:border-indigo-500/40 transition-all"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    {tip.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{tip.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {tip.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
