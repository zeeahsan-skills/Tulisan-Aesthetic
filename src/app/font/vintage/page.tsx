import type { Metadata } from 'next';
import VintageClientPage from './VintageClientPage';

export const metadata: Metadata = {
  title: 'Font Vintage Klasik: Huruf Mesin Ketik Copy Paste Gratis',
  description:
    'Ubah teks jadi font vintage klasik gaya serif lama, Victorian & mesin ketik untuk bio, kutipan & caption nostalgia. Ketik, pilih gaya, copy paste gratis.',
  keywords: [
    'font vintage',
    'tulisan vintage',
    'font klasik retro',
    'font mesin tik aesthetic',
    'typewriter text',
    'serif vintage',
    'retro font copy paste',
    'font nostalgia aesthetic',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font/vintage',
  },
  openGraph: {
    title: 'Font Vintage Klasik: Huruf Mesin Ketik Copy Paste Gratis',
    description:
      'Ubah teks jadi font vintage klasik gaya serif lama, Victorian & mesin ketik untuk bio, kutipan & caption nostalgia. Ketik, pilih gaya, copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/font/vintage',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font Vintage Klasik: Huruf Mesin Ketik Copy Paste Gratis',
    description:
      'Ubah teks jadi font vintage klasik gaya serif lama, Victorian & mesin ketik untuk bio, kutipan & caption nostalgia. Ketik, pilih gaya, copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function VintagePage() {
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
        name: 'Font Vintage & Retro Klasik',
        item: 'https://www.tulisanaesthethic.site/font/vintage',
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
