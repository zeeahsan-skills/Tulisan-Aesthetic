'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Toast } from '@/components/Toast';
import { CopasHero } from '@/components/copas/CopasHero';
import {
  CopasAbout,
  CopasTutorial,
  CopasPlatforms,
  CopasRelated,
} from '@/components/copas/CopasContent';
import { CopasFAQ } from '@/components/copas/CopasFAQ';
import { CopasCTA } from '@/components/copas/CopasCTA';

export default function CopasClientPage() {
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
        {/* Section: Hero & Generator Copas Font */}
        <CopasHero onCopy={showToast} />

        {/* Section: Apa Itu Copas Font? */}
        <CopasAbout />

        {/* Section: Cara Copas Font */}
        <CopasTutorial />

        {/* Section: Copas Font untuk Platform Apa Saja? */}
        <CopasPlatforms />

        {/* Section: Halaman Terkait */}
        <CopasRelated />

        {/* Section: FAQ Copas Font */}
        <CopasFAQ />

        {/* Section: Call to Action */}
        <CopasCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
