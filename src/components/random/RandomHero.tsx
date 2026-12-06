'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface RandomHeroProps {
  onCopy: (msg: string) => void;
}

export function RandomHero({ onCopy }: RandomHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="Font Random & Acak Generator"
        subtitle="Acak dan campur semua gaya font Unicode beserta ornamennya secara otomatis (Mix & Match Styles) untuk teks apa saja. Berbeda dari Generator Nama Keren yang khusus merangkai nickname jadi, halaman ini tempat bereksperimen sampai menemukan kombinasi paling unik dan aesthetic."
        defaultText="Random Mix"
        presetCategory="All"
        pageSlug="random"
        onCopy={onCopy}
        isH1={true}
      />
    </div>
  );
}
