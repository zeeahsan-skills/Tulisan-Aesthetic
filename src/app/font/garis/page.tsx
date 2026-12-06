import type { Metadata } from 'next';
import GarisClientPage from './GarisClientPage';

export const metadata: Metadata = {
  title: 'Font Garis Coret - Strikethrough & Underline',
  description:
    'Font garis: tambahkan garis coret (strikethrough), garis bawah, tilde & slash pada teksmu — hurufnya tetap, garisnya yang ditambah. Untuk bio & chat.',
  keywords: [
    'font garis generator',
    'tulisan coret unicode',
    'strikethrough text generator',
    'font coret whatsapp',
    'tulisan garis instagram bio',
    'crossed out font tiktok',
    'slash text generator',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font/garis',
  },
  openGraph: {
    title: 'Font Garis Coret - Strikethrough & Underline',
    description:
      'Font garis: tambahkan garis coret (strikethrough), garis bawah, tilde & slash pada teksmu — hurufnya tetap, garisnya yang ditambah. Untuk bio & chat.',
    url: 'https://www.tulisanaesthethic.site/font/garis',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font Garis Coret - Strikethrough & Underline',
    description:
      'Font garis: tambahkan garis coret (strikethrough), garis bawah, tilde & slash pada teksmu — hurufnya tetap, garisnya yang ditambah. Untuk bio & chat.',
  },
  robots: 'index, follow',
};

export default function GarisPage() {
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
        name: 'Font Garis Generator',
        item: 'https://www.tulisanaesthethic.site/font/garis',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <GarisClientPage />
    </>
  );
}
