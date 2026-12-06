'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface WhatsAppHeroProps {
  onCopy: (msg: string) => void;
}

export function WhatsAppHero({ onCopy }: WhatsAppHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="WhatsApp Font Generator - Tulisan Unik WA"
        subtitle="Ubah tulisan pesan WA, Nama Kontak, Status, dan Info Bio WhatsApp dengan 50 gaya font Unicode unik dan mudah terbaca."
        defaultText="Status WhatsApp Keren"
        presetCategory="Popular"
        isH1={true}
        onCopy={onCopy}
      />
    </div>
  );
}
