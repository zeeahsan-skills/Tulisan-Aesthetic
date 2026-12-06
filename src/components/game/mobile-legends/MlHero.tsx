'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface MlHeroProps {
  onCopy: (msg: string) => void;
}

export function MlHero({ onCopy }: MlHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="Mobile Legends (MLBB) Font Generator"
        subtitle="Buat Nickname MLBB Mythic Glory, Nama Squad, dan Bio ML dengan 50 gaya font Unicode unik dan simbol gaming."
        defaultText="MLBB Mythic"
        presetCategory="Gaming"
        isH1={true}
        onCopy={onCopy}
      />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-14 -mt-2">
        <p className="text-center text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          Mobile Legends: Bang Bang adalah game MOBA yang sangat populer di Indonesia, dan nickname yang kuat membuat Anda mudah dikenali — oleh rekan satu tim, lawan, maupun penonton saat pertandingan disiarkan. Nama yang terlalu biasa akan tenggelam di antara jutaan pemain, sedangkan nama dengan gaya Unicode yang tepat terasa seperti nama pemain profesional di panggung MPL. Gunakan generator di halaman ini untuk mengubah nama Anda menjadi nickname MLBB estetik: pilih gaya Small Caps, Gothic, atau Bold, tambahkan tag squad dan simbol favorit, lalu salin dan tempelkan saat mengganti nama di profil. Hasilnya tetap terbaca jelas di draft pick, papan skor, dan layar MVP.
        </p>
      </section>
    </div>
  );
}
