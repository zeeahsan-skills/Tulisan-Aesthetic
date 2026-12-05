import type { Metadata } from 'next';
import FFClientPage from './FFClientPage';

export const metadata: Metadata = {
  title: 'Simbol FF Keren - Copy Paste untuk Nickname Free Fire',
  description:
    'Kumpulan simbol FF keren: mahkota, bingkai ꧁༺ ༻꧂, bintang & senjata untuk nickname Free Fire. Klik simbol untuk menyalin langsung. Gratis!',
  keywords: [
    'simbol ff',
    'simbol ff keren',
    'simbol nickname ff',
    'simbol free fire',
    'simbol guild ff',
    'simbol mahkota ff',
    'simbol ff copy paste',
    'nickname ff bersimbol',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/simbol/ff',
  },
  openGraph: {
    title: 'Simbol FF Keren - Copy Paste untuk Nickname Free Fire',
    description:
      'Kumpulan simbol FF keren: mahkota, bingkai ꧁༺ ༻꧂, bintang & senjata untuk nickname Free Fire. Klik simbol untuk menyalin langsung. Gratis!',
    url: 'https://www.tulisanaesthethic.site/simbol/ff',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Simbol FF Keren - Copy Paste untuk Nickname Free Fire',
    description:
      'Kumpulan simbol FF keren: mahkota, bingkai ꧁༺ ༻꧂, bintang & senjata untuk nickname Free Fire. Klik simbol untuk menyalin langsung. Gratis!',
  },
  robots: 'index, follow',
};

export default function SimbolFFPage() {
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
        name: 'Simbol Keren Hub',
        item: 'https://www.tulisanaesthethic.site/simbol',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Simbol FF (Free Fire)',
        item: 'https://www.tulisanaesthethic.site/simbol/ff',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <FFClientPage />
    </>
  );
}
