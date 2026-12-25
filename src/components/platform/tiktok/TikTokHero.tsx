'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface TikTokHeroProps {
  onCopy: (msg: string) => void;
  title?: string;
  subtitle?: string;
  defaultText?: string;
}

export function TikTokHero({ onCopy, title, subtitle, defaultText }: TikTokHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title={title ?? "TikTok Font Generator - Tulisan Bio & Username"}
        subtitle={subtitle ?? "Buat tulisan keren untuk Bio TikTok, Username, komentar, dan video dengan 50 variasi gaya font Unicode aesthetic."}
        defaultText={defaultText ?? "TikTok Bio Aesthetic"}
        presetCategory="Popular"
        isH1={true}
        onCopy={onCopy}
      />
    </div>
  );
}
