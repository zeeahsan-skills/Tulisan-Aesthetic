import type { Metadata } from 'next';
import SparklyClientPage from './SparklyClientPage';

export const metadata: Metadata = {
  title: 'Sparkly Font Generator - Glitter & Stardust Aesthetic',
  description:
    'Sparkly font generator dengan glitter halus & stardust ✧･ﾟ:* ala fairy dust untuk bio IG & TikTok. Copy paste gratis.',
  keywords: [
    'sparkly font',
    'font sparkly',
    'tulisan berkilau',
    'glitter text generator',
    'sparkling font aesthetic',
    'font glitter',
    'stardust text',
    'font bintang aesthetic',
    'tulisan glitter copy paste',
    'aesthetic sparkly text',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font/sparkly',
  },
  openGraph: {
    title: 'Sparkly Font Generator - Glitter & Stardust Aesthetic',
    description:
      'Sparkly font generator dengan glitter halus & stardust ✧･ﾟ:* ala fairy dust untuk bio IG & TikTok. Copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/font/sparkly',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sparkly Font Generator - Glitter & Stardust Aesthetic',
    description:
      'Sparkly font generator dengan glitter halus & stardust ✧･ﾟ:* ala fairy dust untuk bio IG & TikTok. Copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function SparklyPage() {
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
        name: 'Direktori Font',
        item: 'https://www.tulisanaesthethic.site/font',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Sparkly Font Generator',
        item: 'https://www.tulisanaesthethic.site/font/sparkly',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SparklyClientPage />
    </>
  );
}
