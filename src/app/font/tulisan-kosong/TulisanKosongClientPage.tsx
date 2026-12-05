'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toast } from '@/components/Toast';
import { KosongHero } from '@/components/kosong/KosongHero';
import {
  KosongAbout,
  KosongUses,
  KosongTutorial,
  KosongRelated,
} from '@/components/kosong/KosongContent';
import { KosongFAQ } from '@/components/kosong/KosongFAQ';
import { KosongCTA } from '@/components/kosong/KosongCTA';

export default function TulisanKosongClientPage() {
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
        {/* Section: Hero & Generator Tulisan Kosong */}
        <KosongHero onCopy={showToast} />

        {/* Section: Apa Itu Tulisan Kosong? */}
        <KosongAbout />

        {/* Section: Kegunaan Tulisan Kosong */}
        <KosongUses />

        {/* Section: Cara Menggunakan Tulisan Kosong */}
        <KosongTutorial />

        {/* Section: Halaman Terkait */}
        <KosongRelated />

        {/* Section: FAQ Tulisan Kosong */}
        <KosongFAQ />

        {/* Section: Call to Action */}
        <KosongCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
