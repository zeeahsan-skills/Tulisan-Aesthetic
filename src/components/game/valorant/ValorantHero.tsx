'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface ValorantHeroProps {
  onCopy: (msg: string) => void;
}

export function ValorantHero({ onCopy }: ValorantHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="Valorant Nickname Generator - Riot ID & IGN Keren"
        subtitle="Buat nama in-game (IGN) Valorant keren ala pro player VCT & rank Radiant. Konversi nama biasa menjadi gaya clean minimalis, spasi teratur, simbol crosshair ╳, petir ⚡, dan aksen Jepang yang siap disalin."
        defaultText="Radiant Jett"
        presetCategory="Gaming"
        isH1={true}
        onCopy={onCopy}
      />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-14 -mt-2">
        <p className="text-center text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          Valorant adalah game FPS taktis dari Riot Games, dan identitas Anda di dalamnya adalah Riot ID — gabungan Game Name dan Tagline yang muncul di scoreboard, killfeed, dan daftar teman. Karena Riot ID hanya dapat diganti secara berkala, memilih nama yang tepat sejak awal itu penting: singkat, mudah dicari teman, dan enak dibaca saat pertandingan berlangsung. Halaman ini membantu Anda meracik Riot ID bergaya clean ala pemain profesional VCT: ketik nama Anda pada generator, pilih gaya huruf minimalis atau aksen katakana dan simbol taktis, lalu salin dan simpan melalui halaman akun Riot Games.
        </p>
      </section>
    </div>
  );
}
