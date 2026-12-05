'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toast } from '@/components/Toast';
import { PenghitungHero } from '@/components/penghitung-kata/PenghitungHero';
import {
  PenghitungUses,
  PenghitungTutorial,
  PenghitungRelated,
} from '@/components/penghitung-kata/PenghitungContent';
import { PenghitungFAQ } from '@/components/penghitung-kata/PenghitungFAQ';
import { PenghitungCTA } from '@/components/penghitung-kata/PenghitungCTA';

export default function PenghitungClientPage() {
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
        {/* Section: Hero & Alat Penghitung Kata */}
        <PenghitungHero onCopy={showToast} />

        {/* Section: Kegunaan Penghitung Kata */}
        <PenghitungUses />

        {/* Section: Cara Menggunakan Penghitung Kata */}
        <PenghitungTutorial />

        {/* Section: Halaman Terkait */}
        <PenghitungRelated />

        {/* Section: FAQ Penghitung Kata */}
        <PenghitungFAQ />

        {/* Section: Call to Action */}
        <PenghitungCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
