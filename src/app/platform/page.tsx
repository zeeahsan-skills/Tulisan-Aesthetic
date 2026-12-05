import type { Metadata } from 'next';
import PlatformClientPage from './PlatformClientPage';
import { PLATFORM_PILLAR_FAQS } from '@/lib/platform-pillar-faqs';

export const metadata: Metadata = {
  title: 'Generator Font per Platform - IG, TikTok, WA & Discord',
  description:
    'Pilih generator font sesuai platform: Instagram, TikTok, WhatsApp, Facebook, Discord & X. Teks aesthetic siap copy paste.',
  keywords: [
    'font platform media sosial',
    'font bio instagram',
    'font caption tiktok',
    'font status whatsapp',
    'font facebook aesthetic',
    'font discord server role',
    'generator tulisan medsos',
    'unicode font converter',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/platform',
  },
  openGraph: {
    title: 'Generator Font per Platform - IG, TikTok, WA & Discord',
    description:
      'Pilih generator font sesuai platform: Instagram, TikTok, WhatsApp, Facebook, Discord & X. Teks aesthetic siap copy paste.',
    url: 'https://www.tulisanaesthethic.site/platform',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Generator Font per Platform - IG, TikTok, WA & Discord',
    description:
      'Pilih generator font sesuai platform: Instagram, TikTok, WhatsApp, Facebook, Discord & X. Teks aesthetic siap copy paste.',
  },
  robots: 'index, follow',
};

export default function PlatformPage() {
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
        name: 'Platform Font Generators',
        item: 'https://www.tulisanaesthethic.site/platform',
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PLATFORM_PILLAR_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Social Media Platform Font Generators Hub',
    description: 'Central hub for Instagram, TikTok, WhatsApp, Facebook, and Discord font generators.',
    url: 'https://www.tulisanaesthethic.site/platform',
    mainEntity: [
      {
        '@type': 'ItemPage',
        name: 'Instagram Font Generator',
        url: 'https://www.tulisanaesthethic.site/platform/instagram',
      },
      {
        '@type': 'ItemPage',
        name: 'TikTok Font Generator',
        url: 'https://www.tulisanaesthethic.site/platform/tiktok',
      },
      {
        '@type': 'ItemPage',
        name: 'WhatsApp Font Generator',
        url: 'https://www.tulisanaesthethic.site/platform/whatsapp',
      },
      {
        '@type': 'ItemPage',
        name: 'Facebook Font Generator',
        url: 'https://www.tulisanaesthethic.site/platform/facebook',
      },
      {
        '@type': 'ItemPage',
        name: 'Discord Font Generator',
        url: 'https://www.tulisanaesthethic.site/platform/discord',
      },
      {
        '@type': 'ItemPage',
        name: 'Twitter / X Font Generator',
        url: 'https://www.tulisanaesthethic.site/platform/twitter-x',
      },
    ],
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <PlatformClientPage />
    </>
  );
}
