import type { Metadata } from 'next';
import TulisanKosongClientPage from './TulisanKosongClientPage';

export const metadata: Metadata = {
  title: 'Tulisan Kosong - Generator Teks Kosong Copy Paste',
  description:
    'Buat tulisan kosong (blank text) untuk pesan kosong WhatsApp, nickname FF, dan komentar TikTok. Atur jumlah karakter lalu salin 1 klik. Gratis!',
  keywords: [
    'tulisan kosong',
    'teks kosong',
    'blank text',
    'font kosong',
    'pesan kosong whatsapp',
    'tulisan kosong copy paste',
    'nickname kosong ff',
    'spasi kosong',
    'teks kosong salin',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font/tulisan-kosong',
  },
  openGraph: {
    title: 'Tulisan Kosong - Generator Teks Kosong Copy Paste',
    description:
      'Buat tulisan kosong (blank text) untuk pesan kosong WhatsApp, nickname FF, dan komentar TikTok. Atur jumlah karakter lalu salin 1 klik. Gratis!',
    url: 'https://www.tulisanaesthethic.site/font/tulisan-kosong',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tulisan Kosong - Generator Teks Kosong Copy Paste',
    description:
      'Buat tulisan kosong (blank text) untuk pesan kosong WhatsApp, nickname FF, dan komentar TikTok. Atur jumlah karakter lalu salin 1 klik. Gratis!',
  },
  robots: 'index, follow',
};

export default function TulisanKosongPage() {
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
        name: 'Tulisan Kosong Generator',
        item: 'https://www.tulisanaesthethic.site/font/tulisan-kosong',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TulisanKosongClientPage />
    </>
  );
}
