'use client';

import React from 'react';
import { FontGenerator } from '@/components/FontGenerator';

interface RobloxHeroProps {
  onCopy: (msg: string) => void;
}

export function RobloxHero({ onCopy }: RobloxHeroProps) {
  return (
    <div id="hero">
      <FontGenerator
        title="Roblox Font Generator - Display Name & Bio"
        subtitle="Ubah Display Name Roblox, Nama Group, dan deskripsi profil dengan 50 gaya font Unicode aesthetic dan gaming."
        defaultText="Roblox Gamer"
        presetCategory="Gaming"
        isH1={true}
        onCopy={onCopy}
      />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-14 -mt-2">
        <p className="text-center text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          Di Roblox, nama yang tampil di atas karakter Anda bukanlah username, melainkan Display Name — dan Display Name dapat diubah secara gratis serta mendukung huruf Unicode estetik. Artinya, Anda bisa tampil beda di setiap pengalaman (experience), dari Blox Fruits sampai Brookhaven RP, tanpa perlu membuat akun baru. Halaman ini membantu Anda menyusun Display Name yang lucu, keren, atau elegan: ketik nama yang Anda inginkan pada generator, pilih gaya huruf dan simbol yang sesuai dengan karakter Anda, lalu salin dan tempelkan di pengaturan akun Roblox. Perlu diingat, font estetik hanya berlaku untuk Display Name, bukan untuk username (@) yang dipakai saat login.
        </p>
      </section>
    </div>
  );
}
