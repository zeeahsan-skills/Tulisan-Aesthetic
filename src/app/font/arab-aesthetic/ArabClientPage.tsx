'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toast } from '@/components/Toast';
import { ArabHero } from '@/components/arab/ArabHero';
import {
  ArabAbout,
  ArabUses,
  ArabTutorial,
  ArabRelated,
} from '@/components/arab/ArabContent';
import { ArabFAQ } from '@/components/arab/ArabFAQ';
import { ArabCTA } from '@/components/arab/ArabCTA';

export default function ArabClientPage() {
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

      {/* Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* Section: Hero & Koleksi Tulisan Arab (Klik untuk Menyalin) */}
        <ArabHero onCopy={showToast} />

        {/* Section: Tentang Tulisan Arab Aesthetic */}
        <ArabAbout />

        {/* Section: Kegunaan Tulisan Arab */}
        <ArabUses />

        {/* Section: Cara Memakai Tulisan Arab */}
        <ArabTutorial />

        {/* Section: Halaman Terkait */}
        <ArabRelated />

        {/* Section: FAQ Tulisan Arab */}
        <ArabFAQ />

        {/* Section: Call to Action */}
        <ArabCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
