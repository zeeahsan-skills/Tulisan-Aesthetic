'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface NamaKerenHeroProps {
  onCopy: (msg: string) => void;
}

export function NamaKerenHero({ onCopy }: NamaKerenHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="Generator Nama Keren & Stylish Name"
        subtitle="Buat nickname dan nama display yang langsung jadi untuk game dan media sosial: 50 gaya font Unicode dengan bingkai sayap ꧁༺ ༻꧂, mahkota, dan ornamen elegan khas nama pro player. Berbeda dari Font Random yang mencampur gaya secara acak, di sini fokusnya satu: nama yang siap pakai."
        defaultText="Aesthetic Name"
        presetCategory="Cute"
        isH1={true}
        pageSlug="nama-keren"
        onCopy={onCopy}
      />
    </div>
  );
}
