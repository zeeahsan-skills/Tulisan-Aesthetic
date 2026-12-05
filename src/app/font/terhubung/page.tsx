import type { Metadata } from 'next';
import TerhubungClientPage from './TerhubungClientPage';

export const metadata: Metadata = {
  title: 'Font Terhubung Generator - Converter Tulisan Sambung Cursive',
  description:
    'Font sambung cursive generator: tulisan tangan aesthetic elegan untuk bio & caption berkelas.',
  keywords: [
    'font terhubung generator',
    'tulisan sambung unicode',
    'connected script font',
    'font tulisan tangan bio instagram',
    'cursive font tiktok',
    'font undangan nikah online',
    'handwriting generator',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font/terhubung',
  },
  openGraph: {
    title: 'Font Terhubung Generator - Converter Tulisan Sambung Cursive',
    description:
      'Font sambung cursive generator: tulisan tangan aesthetic elegan untuk bio & caption berkelas.',
    url: 'https://www.tulisanaesthethic.site/font/terhubung',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font Terhubung Generator - Converter Tulisan Sambung Cursive',
    description:
      'Font sambung cursive generator: tulisan tangan aesthetic elegan untuk bio & caption berkelas.',
  },
  robots: 'index, follow',
};

export default function TerhubungPage() {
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
        name: 'Font Terhubung Generator',
        item: 'https://www.tulisanaesthethic.site/font/terhubung',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TerhubungClientPage />
    </>
  );
}
