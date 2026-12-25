'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface InstagramHeroProps {
  onCopy: (msg: string) => void;
  title?: string;
  subtitle?: string;
  defaultText?: string;
}

export function InstagramHero({ onCopy, title, subtitle, defaultText }: InstagramHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title={title ?? "Instagram Font Generator - Teks Bio & Caption IG"}
        subtitle={subtitle ?? "Ubah teks biasa menjadi font aesthetic untuk Bio Instagram, Username, Caption, dan Story dengan 50 gaya font Unicode unik."}
        defaultText={defaultText ?? "Bio Instagram Aesthetic"}
        presetCategory="Popular"
        isH1={true}
        onCopy={onCopy}
      />
    </div>
  );
}
