'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toast } from '@/components/Toast';
import { FFHero } from '@/components/symbols-hub/ff/FFHero';
import { FFGrid } from '@/components/symbols-hub/ff/FFGrid';
import { FFUses, FFExamples, FFRelated } from '@/components/symbols-hub/ff/FFContent';
import { FFFAQ } from '@/components/symbols-hub/ff/FFFAQ';
import { FFCompatibility } from '@/components/symbols-hub/ff/FFCompatibility';
import { FFCTA } from '@/components/symbols-hub/ff/FFCTA';

export default function FFClientPage() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  return (
    <div className="relative flex flex-col min-h-screen overflow-x-hidden">
      {/* Toast Notification Alert */}
      <Toast message={toastMessage} />

      {/* Sticky Navigation Header */}
      <Navbar />

      <main className="flex-1">
        {/* Section 1: Hero */}
        <FFHero />

        {/* Section 2: Koleksi Simbol FF per Kategori (Klik untuk Menyalin) */}
        <FFGrid onCopy={showToast} />

        {/* Section 3: Cara Pakai Simbol di Free Fire */}
        <FFUses />

        {/* Section 4: Contoh Nickname FF Bersimbol */}
        <FFExamples onCopy={showToast} />

        {/* Section: Tips Kompatibilitas Simbol FF */}
        <FFCompatibility />

        {/* Section 5: Halaman Terkait */}
        <FFRelated />

        {/* Section 6: FAQ Simbol FF dengan JSON-LD */}
        <FFFAQ />

        {/* Section 7: Call to Action */}
        <FFCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
