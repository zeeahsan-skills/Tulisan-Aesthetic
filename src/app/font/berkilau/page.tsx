import type { Metadata } from 'next';
import BerkilauClientPage from './BerkilauClientPage';

export const metadata: Metadata = {
  title: 'Font Berkilau - Ornamen Bintang & Kilau Cahaya',
  description:
    'Font berkilau: ornamen bintang & cahaya besar ✨ ★ ♡ yang tegas dan mencolok untuk caption, bio & nickname. Copy paste gratis.',
  keywords: [
    'font berkilau',
    'font bintang aesthetic',
    'tulisan berkilau',
    'simbol bintang berkilau',
    'stardust text',
    'font cahaya unicode',
    'hiasan teks bintang',
    'tulisan bintang copy paste',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font/berkilau',
  },
  openGraph: {
    title: 'Font Berkilau - Ornamen Bintang & Kilau Cahaya',
    description:
      'Font berkilau: ornamen bintang & cahaya besar ✨ ★ ♡ yang tegas dan mencolok untuk caption, bio & nickname. Copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/font/berkilau',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font Berkilau - Ornamen Bintang & Kilau Cahaya',
    description:
      'Font berkilau: ornamen bintang & cahaya besar ✨ ★ ♡ yang tegas dan mencolok untuk caption, bio & nickname. Copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function BerkilauPage() {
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
        name: 'Font Berkilau Bintang Generator',
        item: 'https://www.tulisanaesthethic.site/font/berkilau',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BerkilauClientPage />
    </>
  );
}
