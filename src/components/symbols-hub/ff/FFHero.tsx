'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

export function FFHero() {
  return (
    <section id="hero" className="relative pt-10 pb-12 md:pt-14 bg-slate-50 dark:bg-slate-950 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-orange-600/15 via-red-500/10 to-transparent bg-gradient-to-b rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/25 text-xs sm:text-sm font-bold text-orange-700 dark:text-orange-300"
          >
            <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
            <span>SIMBOL NICKNAME FREE FIRE</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-poppins leading-tight heading-gradient-flow-bright"
          >
            Simbol FF Keren untuk Nickname Free Fire
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed"
          >
            Kumpulan simbol FF paling dicari — mahkota sultan, bingkai sayap ꧁༺ ༻꧂, bintang,
            senjata, dan simbol guild — dikelompokkan rapi dan siap klik untuk menyalin. Tempel
            langsung ke nickname Free Fire Anda dan tampil beda di lobby.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
