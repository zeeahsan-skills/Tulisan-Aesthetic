'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface BerkilauHeroProps {
  onCopy: (msg: string) => void;
}

export function BerkilauHero({ onCopy }: BerkilauHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="Font Berkilau Bintang Generator"
        subtitle="Hiasi teks biasa Anda dengan ornamen bintang besar ✨, kilau cahaya ★, hati ♡, dan simbol Unicode bercahaya yang tegas dan mencolok — bisa langsung disalin dan ditempel (copy-paste) untuk Bio Instagram, TikTok, WhatsApp, dan profil media sosial. Berbeda dari Sparkly yang glitternya halus, Berkilau memakai ornamen besar yang langsung terlihat."
        defaultText="Teks Berkilau Bintang"
        presetCategory="Sparkly"
        isH1={true}
        pageSlug="berkilau"
        onCopy={onCopy}
      />
    </div>
  );
}
