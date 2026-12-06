'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface GlitchHeroProps {
  onCopy: (msg: string) => void;
}

export function GlitchHero({ onCopy }: GlitchHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="Font Glitch & Zalgo Generator"
        subtitle="Ubah teks biasa menjadi tulisan distorsi digital: efek matrix, kode biner, terminal, dan noise sinyal ░▒▓ khas dunia cyber — plus sentuhan Zalgo ringan — dalam 50 gaya font Unicode secara instan. Berbeda dari Font Menakutkan yang bertema horor, Glitch di sini murni distorsi digital cyber."
        defaultText="Zalgo Cyber"
        presetCategory="Gaming"
        pageSlug="glitch"
        onCopy={onCopy}
        isH1={true}
      />
    </div>
  );
}
