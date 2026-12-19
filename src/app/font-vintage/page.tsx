import type { Metadata } from 'next';
import VintageClientPage from '@/app/font/vintage/VintageClientPage';

export const metadata: Metadata = {
  title: 'Font Vintage: Huruf Klasik Mesin Ketik Copy Paste Gratis',
  description:
    'Generator font vintage dengan huruf klasik ala mesin ketik dan zaman dulu untuk bio, kutipan, dan caption nostalgia. Ketik teks, pilih gaya, lalu copy paste gratis.',
  keywords: [
    'font vintage',
    'tulisan vintage',
    'huruf vintage',
    'font mesin ketik',
    'font jadul aesthetic',
    'font vintage copy paste',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font-vintage',
  },
  openGraph: {
    title: 'Font Vintage: Huruf Klasik Mesin Ketik Copy Paste Gratis',
    description:
      'Generator font vintage dengan huruf klasik ala mesin ketik dan zaman dulu untuk bio, kutipan, dan caption nostalgia. Ketik teks, pilih gaya, lalu copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/font-vintage',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font Vintage: Huruf Klasik Mesin Ketik Copy Paste Gratis',
    description:
      'Generator font vintage dengan huruf klasik ala mesin ketik dan zaman dulu untuk bio, kutipan, dan caption nostalgia. Ketik teks, pilih gaya, lalu copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function FontVintageLandingPage() {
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
        item: 'https://www.tulisanaesthethic.site/font-vintage',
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
