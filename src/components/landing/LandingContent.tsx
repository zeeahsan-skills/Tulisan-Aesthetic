import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface LandingUseCase { title: string; desc: string }
export interface LandingFaq { q: string; a: string }
export interface LandingRelated { href: string; label: string; desc: string }

interface LandingContentProps {
  heading: string;
  intro: string[];
  useCases: LandingUseCase[];
  faqs?: LandingFaq[];
  related: LandingRelated[];
}

/**
 * Unique intent-focused content block for landing pages that reuse a parent
 * generator component. Keeps each landing meaningfully distinct (own angle,
 * use cases, related links) without duplicating the generator itself.
 * FAQPage JSON-LD is emitted only when visible FAQs are passed.
 */
export function LandingContent({ heading, intro, useCases, faqs, related }: LandingContentProps) {
  const faqSchema = faqs && faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;

  return (
    <section className="py-16 sm:py-20 bg-white dark:bg-slate-950 relative border-t border-slate-200 dark:border-slate-800">
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
          {heading}
        </h2>
        {intro.map((p, i) => (
          <p key={i} className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{p}</p>
        ))}

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {useCases.map((u) => (
            <div key={u.title} className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-6">
              <h3 className="font-bold text-slate-900 dark:text-white font-poppins">{u.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{u.desc}</p>
            </div>
          ))}
        </div>

        {faqs && faqs.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
              Pertanyaan yang Sering Diajukan
            </h2>
            <div className="mt-6 space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-5">
                  <h3 className="font-bold text-slate-900 dark:text-white">{f.q}</h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
            Halaman Terkait
          </h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((r) => (
              <Link key={r.href} href={r.href} className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 p-5 hover:border-purple-400/60 transition-all block">
                <span className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                  {r.label}
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-500 group-hover:translate-x-1 transition-all" />
                </span>
                <span className="mt-1 block text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{r.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
