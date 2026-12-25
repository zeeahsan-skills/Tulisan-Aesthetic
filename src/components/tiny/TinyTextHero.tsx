'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface TinyTextHeroProps {
  onCopy: (msg: string) => void;
  title?: string;
  subtitle?: string;
  defaultText?: string;
}

export function TinyTextHero({ onCopy, title, subtitle, defaultText }: TinyTextHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title={title ?? "Tiny Text Generator"}
        subtitle={subtitle ?? "Ubah teks biasa Anda menjadi berbagai variasi tulisan kecil (Small Caps), huruf mini atas (Superscript), dan huruf mini bawah (Subscript) yang bisa langsung disalin dan ditempel (copy-paste) untuk Bio Instagram, WhatsApp, TikTok, serta Nickname Game."}
        defaultText={defaultText ?? "Tiny Text Small Caps"}
        presetCategory="Popular"
        isH1={true}
        pageSlug="tiny"
        onCopy={onCopy}
      />
    </div>
  );
}
