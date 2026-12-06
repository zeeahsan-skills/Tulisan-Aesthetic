'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface PubgHeroProps {
  onCopy: (msg: string) => void;
}

export function PubgHero({ onCopy }: PubgHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="PUBG Mobile Font Generator - IGN & Clan Tag"
        subtitle="Buat Nickname PUBG Mobile Conqueror, Nama Clan, dan Bio game dengan 50 gaya font Unicode dan simbol taktis."
        defaultText="PUBG Conqueror"
        presetCategory="Gaming"
        isH1={true}
        onCopy={onCopy}
      />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-14 -mt-2">
        <p className="text-center text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          PUBG Mobile dikenal dengan gaya bermain taktis dan komunitas clan yang kuat, sehingga nickname bukan sekadar nama — ia adalah identitas squad Anda di setiap pertandingan. Nama yang baik mudah dipanggil lewat voice chat, terbaca jelas di kill feed, dan konsisten dengan tag clan yang dipakai seluruh anggota tim. Di halaman ini Anda dapat mengubah nama biasa menjadi nickname PUBG Mobile bergaya pro player: gunakan generator di atas, padukan huruf Small Caps atau Bold dengan simbol Jepang dan mahkota, lalu salin hasilnya ke profil Anda melalui Rename Card. Semua gaya dipilih agar tetap rapi saat tampil di lobi, hasil pertandingan, dan papan peringkat.
        </p>
      </section>
    </div>
  );
}
