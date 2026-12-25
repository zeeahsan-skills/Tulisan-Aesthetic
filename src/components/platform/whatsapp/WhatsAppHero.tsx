'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface WhatsAppHeroProps {
  onCopy: (msg: string) => void;
  title?: string;
  subtitle?: string;
  defaultText?: string;
}

export function WhatsAppHero({ onCopy, title, subtitle, defaultText }: WhatsAppHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title={title ?? "WhatsApp Font Generator - Tulisan Unik WA"}
        subtitle={subtitle ?? "Ubah tulisan pesan WA, Nama Kontak, Status, dan Info Bio WhatsApp dengan 50 gaya font Unicode unik dan mudah terbaca."}
        defaultText={defaultText ?? "Status WhatsApp Keren"}
        presetCategory="Popular"
        isH1={true}
        onCopy={onCopy}
      />
    </div>
  );
}
