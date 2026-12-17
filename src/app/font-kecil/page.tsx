import type { Metadata } from 'next';
import TinyTextClientPage from '@/app/font/tiny/TinyTextClientPage';

export const metadata: Metadata = {
  title: 'Font Kecil - Generator Huruf Kecil Tiny Text',
  description:
    'Ubah teks jadi font kecil (tiny text) dan small caps untuk bio dan caption yang rapi. Generator huruf kecil Unicode siap copy paste, gratis tanpa aplikasi.',
  keywords: [
    'font kecil',
    'huruf kecil',
    'tiny text',
    'font huruf kecil',
    'tulisan kecil aesthetic',
    'small caps generator',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font-kecil',
  },
  openGraph: {
    title: 'Font Kecil - Generator Huruf Kecil Tiny Text',
    description:
      'Ubah teks jadi font kecil (tiny text) dan small caps untuk bio dan caption yang rapi. Generator huruf kecil Unicode siap copy paste, gratis tanpa aplikasi.',
    url: 'https://www.tulisanaesthethic.site/font-kecil',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font Kecil - Generator Huruf Kecil Tiny Text',
    description:
      'Ubah teks jadi font kecil (tiny text) dan small caps untuk bio dan caption yang rapi. Generator huruf kecil Unicode siap copy paste, gratis tanpa aplikasi.',
  },
  robots: 'index, follow',
};

export default function FontKecilPage() {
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
        name: 'Font Kecil',
        item: 'https://www.tulisanaesthethic.site/font-kecil',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TinyTextClientPage />
    </>
  );
}
