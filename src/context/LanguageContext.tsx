'use client';

import React, { createContext, useContext, useEffect } from 'react';
import { DICTIONARY, Language } from '@/lib/content';

interface LanguageContextType {
  lang: Language;
  t: typeof DICTIONARY['id'];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// The site is Indonesian-only: the ID/EN toggle was removed, so the UI
// language is permanently 'id'. Any 'en' preference stored by the old
// toggle is reset to 'id' on load so returning visitors also get Indonesian.
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    try {
      localStorage.setItem('ta_lang', 'id');
    } catch {
      // Storage unavailable (e.g. private mode) — the UI is 'id' regardless.
    }
  }, []);

  const t = DICTIONARY['id'];

  return (
    <LanguageContext.Provider value={{ lang: 'id', t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
