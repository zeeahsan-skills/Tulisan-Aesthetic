'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface GarisHeroProps {
  onCopy: (msg: string) => void;
}

export function GarisHero({ onCopy }: GarisHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="Font Strikethrough & Garis Coret Generator"
        subtitle="Buat teks bergaris: garis coret tengah (strikethrough), garis bawah (underline), tilde, dan slash — huruf aslimu tetap sama, yang berubah hanya garis yang melintasi atau menggarisbawahinya, dalam 50 gaya font Unicode. Berbeda dari Font Vintage yang mengganti bentuk huruf jadi klasik, Garis fokus pada coretan di atas teks."
        defaultText="Garis Coret"
        presetCategory="Simple"
        isH1={true}
        pageSlug="garis"
        onCopy={onCopy}
      />
    </div>
  );
}
