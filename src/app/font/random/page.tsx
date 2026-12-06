import type { Metadata } from 'next';
import RandomClientPage from './RandomClientPage';

export const metadata: Metadata = {
  title: 'Font Random - Acak & Campur Semua Gaya Font',
  description:
    'Font random: acak & campur semua gaya font Unicode + simbol dalam satu tempat. Untuk eksplorasi teks bebas sampai ketemu kombinasi paling unik.',
  keywords: [
    'font random',
    'generator font acak',
    'tulisan random aesthetic',
    'random text generator',
    'mix font generator',
    'font acak copy paste',
    'generator tulisan unik',
    'font random free fire',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font/random',
  },
  openGraph: {
    title: 'Font Random - Acak & Campur Semua Gaya Font',
    description:
      'Font random: acak & campur semua gaya font Unicode + simbol dalam satu tempat. Untuk eksplorasi teks bebas sampai ketemu kombinasi paling unik.',
    url: 'https://www.tulisanaesthethic.site/font/random',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font Random - Acak & Campur Semua Gaya Font',
    description:
      'Font random: acak & campur semua gaya font Unicode + simbol dalam satu tempat. Untuk eksplorasi teks bebas sampai ketemu kombinasi paling unik.',
  },
  robots: 'index, follow',
};

export default function RandomPage() {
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
        name: 'Font Random & Acak Generator',
        item: 'https://www.tulisanaesthethic.site/font/random',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <RandomClientPage />
    </>
  );
}
