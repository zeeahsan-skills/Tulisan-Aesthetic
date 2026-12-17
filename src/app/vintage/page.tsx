import type { Metadata } from 'next';
import VintageClientPage from '@/app/font/vintage/VintageClientPage';

export const metadata: Metadata = {
  title: 'Tulisan Vintage - Font Klasik Zaman Dulu Copy Paste',
  description:
    'Generator tulisan vintage dengan gaya huruf klasik zaman dulu untuk bio, kutipan, dan caption bernuansa nostalgia. Ketik teks, pilih gaya, lalu copy paste gratis.',
  keywords: [
    'tulisan vintage',
    'font vintage',
    'huruf vintage',
    'font klasik',
    'tulisan jadul aesthetic',
    'font vintage copy paste',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/vintage',
  },
  openGraph: {
    title: 'Tulisan Vintage - Font Klasik Zaman Dulu Copy Paste',
    description:
      'Generator tulisan vintage dengan gaya huruf klasik zaman dulu untuk bio, kutipan, dan caption bernuansa nostalgia. Ketik teks, pilih gaya, lalu copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/vintage',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tulisan Vintage - Font Klasik Zaman Dulu Copy Paste',
    description:
      'Generator tulisan vintage dengan gaya huruf klasik zaman dulu untuk bio, kutipan, dan caption bernuansa nostalgia. Ketik teks, pilih gaya, lalu copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function VintageLandingPage() {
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
        name: 'Font Vintage',
        item: 'https://www.tulisanaesthethic.site/vintage',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <VintageClientPage />
    </>
  );
}
