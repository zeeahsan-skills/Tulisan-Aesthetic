'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface CodHeroProps {
  onCopy: (msg: string) => void;
}

export function CodHero({ onCopy }: CodHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="COD Mobile Font Generator - Call of Duty Nickname"
        subtitle="Buat Nickname COD Mobile Legendary, Tag Clan, dan Bio profile dengan 50 gaya font Unicode gahar."
        defaultText="CODM Legendary"
        presetCategory="Gaming"
        isH1={true}
        onCopy={onCopy}
      />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-14 -mt-2">
        <p className="text-center text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          Call of Duty: Mobile memadukan mode Multiplayer dan Battle Royale dalam satu profil, sehingga satu nickname yang baik akan mewakili Anda di kedua mode sekaligus. Nama bergaya militer dengan tag clan yang rapi membuat squad Anda terlihat kompak dan profesional, baik di lobi, kill feed, maupun papan skor akhir pertandingan. Di halaman ini Anda dapat membuat nickname CODM bertema tactical: gunakan generator di atas untuk mengubah nama biasa menjadi gaya Small Caps, Bold, atau berornamen simbol militer, lalu salin hasilnya dan tempelkan saat memakai Rename Card di profil. Pilih gaya yang singkat dan tegas agar mudah dipanggil rekan satu tim di tengah pertandingan.
        </p>
      </section>
    </div>
  );
}
