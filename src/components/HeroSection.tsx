'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';
import { SearchBar } from '@/components/SearchBar';

interface HeroSectionProps {
  onCopy: (text: string) => void;
}

export function HeroSection({ onCopy }: HeroSectionProps) {
  return (
    <div id="hero">
      <FontGenerator
        isH1={true}
        title="Tulisan Aesthetic — Generator Font Aesthetic & Tulisan Keren"
        subtitle="Generator teks aesthetic gratis Indonesia. Ubah font aesthetic dari ketikan biasa menjadi tulisan font keren Unicode dalam 50 gaya — siap copy paste untuk bio Instagram, TikTok, WhatsApp, dan nickname game."
        quickPresets={[
          { label: 'Edit Nama Aesthetic', value: 'Nayla Aesthetic ✧' },
          { label: 'Buat Nama Estetik', value: 'Raka Pratama' },
          { label: 'Bio IG Estetik', value: 'Slow living & coffee' },
          { label: 'Nickname Game', value: 'ShadowX Pro' },
        ]}
        onCopy={onCopy}
        headerSlot={<SearchBar />}
      />
    </div>
  );
}
