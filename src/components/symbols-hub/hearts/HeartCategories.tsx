'use client';

import React from 'react';
import { HEART_CATEGORIES_LIST } from '@/lib/heart-symbols';

interface HeartCategoriesProps {
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
}

export const HeartCategories: React.FC<HeartCategoriesProps> = ({
  activeCategory,
  setActiveCategory,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mb-8 px-4">
      {HEART_CATEGORIES_LIST.map((cat) => {
        const isActive = activeCategory === cat;

        return (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`py-2 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              isActive
                ? 'bg-pink-600 text-white shadow-md shadow-pink-600/20 font-bold'
                : 'bg-slate-100 dark:bg-slate-900/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};
