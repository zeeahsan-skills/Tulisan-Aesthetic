import type { Metadata } from 'next';
import TikTokClientPage from './TikTokClientPage';
import { TIKTOK_FAQS } from '@/lib/tiktok-faqs';

export const metadata: Metadata = {
  title: 'Font TikTok Aesthetic: Bio & Caption Keren Copy Paste',
  description:
    'Buat bio, nama tampilan & caption TikTok lebih menarik dengan font aesthetic Unicode siap copy paste. Gratis, tanpa aplikasi tambahan.',
  keywords: [
    'tiktok font generator',
    'font bio tiktok aesthetic',
    'tulisan keren tiktok',
    'font caption tiktok',
    'font nama tiktok',
    'tulisan aesthetic bio tiktok',
    'font unicode tiktok',
    'tulisan sambung bio tiktok',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/platform/tiktok',
  },
  openGraph: {
    title: 'Font TikTok Aesthetic: Bio & Caption Keren Copy Paste',
    description:
      'Buat bio, nama tampilan & caption TikTok lebih menarik dengan font aesthetic Unicode siap copy paste. Gratis, tanpa aplikasi tambahan.',
    url: 'https://www.tulisanaesthethic.site/platform/tiktok',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font TikTok Aesthetic: Bio & Caption Keren Copy Paste',
    description:
      'Buat bio, nama tampilan & caption TikTok lebih menarik dengan font aesthetic Unicode siap copy paste. Gratis, tanpa aplikasi tambahan.',
  },
  robots: 'index, follow',
};

export default function TikTokPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.tulisanaesthethic.site',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Platform Media Sosial',
        item: 'https://www.tulisanaesthethic.site/platform',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'TikTok Font Generator',
        item: 'https://www.tulisanaesthethic.site/platform/tiktok',
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: TIKTOK_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <TikTokClientPage />
    </>
  );
}
