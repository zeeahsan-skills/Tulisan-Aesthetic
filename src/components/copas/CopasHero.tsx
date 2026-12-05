'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface CopasHeroProps {
  onCopy: (msg: string) => void;
}

export function CopasHero({ onCopy }: CopasHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="Copas Font Online — Copy Paste Font Aesthetic"
        subtitle="Ketik teks Anda, pilih dari 50 gaya font aesthetic, lalu copas (copy paste) hasilnya ke bio Instagram, caption TikTok, status WhatsApp, dan nickname game. Tanpa aplikasi, tanpa daftar, langsung jadi."
        defaultText="Copas Font Online"
        presetCategory="All"
        isH1={true}
        onCopy={onCopy}
      />
    </div>
  );
}
