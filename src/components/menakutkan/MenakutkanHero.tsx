'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface MenakutkanHeroProps {
  onCopy: (msg: string) => void;
}

export function MenakutkanHero({ onCopy }: MenakutkanHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="Scary & Horror Font Generator"
        subtitle="Ubah teks biasa menjadi gaya font horor murni: tengkorak 💀, ornamen iblis, gothic nightmare, dan Zalgo heavy yang pekat — 50 gaya font Unicode siap pakai. Berbeda dari Font Glitch yang distorsinya digital cyber, halaman ini khusus tema seram dan horor."
        defaultText="Demon Horror"
        presetCategory="Gothic"
        isH1={true}
        pageSlug="menakutkan"
        onCopy={onCopy}
      />
    </div>
  );
}
