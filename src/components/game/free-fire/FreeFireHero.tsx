'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface FreeFireHeroProps {
  onCopy: (msg: string) => void;
}

export function FreeFireHero({ onCopy }: FreeFireHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="Free Fire (FF) Font Generator - Nickname Keren"
        subtitle="Buat Nickname FF pro player, nama Guild Free Fire, dan bio game dengan 50 gaya font Unicode dan simbol mahkota."
        defaultText="Nick FF Pro"
        presetCategory="Gaming"
        isH1={true}
        onCopy={onCopy}
      />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-14 -mt-2">
        <p className="text-center text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          Free Fire adalah game battle royale dari Garena yang dimainkan jutaan pemain di Indonesia. Di pertandingan yang serba cepat, nickname adalah identitas pertama yang dilihat lawan dan rekan satu tim — di lobi, di kill feed, dan di daftar teman. Halaman ini membantu Anda membuat nickname FF yang singkat, mudah dibaca, dan terlihat profesional: ketik nama Anda pada generator di atas, pilih gaya Unicode yang paling cocok, lalu salin dan tempelkan ke profil Free Fire Anda. Semua gaya di sini disusun untuk kebutuhan pemain FF, mulai dari nama solo, nama guild, nama pasangan (couple), sampai nama untuk akun kedua.
        </p>
      </section>
    </div>
  );
}
