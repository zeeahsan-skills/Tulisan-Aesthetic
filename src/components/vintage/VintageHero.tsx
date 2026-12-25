'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface VintageHeroProps {
  onCopy: (msg: string) => void;
  title?: string;
  subtitle?: string;
  defaultText?: string;
}

export function VintageHero({ onCopy, title, subtitle, defaultText }: VintageHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title={title ?? "Font Vintage & Klasik Generator"}
        subtitle={subtitle ?? "Ubah teks biasa menjadi tipografi zaman dulu: serif klasik, huruf Victorian, dan monospace mesin ketik untuk kesan nostalgia yang elegan, secara instan. Berbeda dari Font Garis yang menambahkan coretan pada teks, Vintage mengubah bentuk hurufnya sendiri menjadi gaya klasik."}
        defaultText={defaultText ?? "Vintage Classic"}
        presetCategory="Gothic"
        pageSlug="vintage"
        onCopy={onCopy}
        isH1={true}
      />
    </div>
  );
}
