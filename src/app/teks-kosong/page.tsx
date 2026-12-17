import type { Metadata } from 'next';
import TulisanKosongClientPage from '@/app/font/tulisan-kosong/TulisanKosongClientPage';

export const metadata: Metadata = {
  title: 'Teks Kosong - Buat Pesan & Nama Kosong Copy Paste',
  description:
    'Generator teks kosong untuk kirim pesan kosong di WhatsApp, nama kosong, dan komentar kosong. Pilih jumlah karakter, lalu salin dan tempel. Gratis tanpa aplikasi.',
  keywords: [
    'teks kosong',
    'txt kosong',
    'pesan kosong',
    'nama kosong',
    'teks kosong copy paste',
    'karakter kosong',
    'spasi kosong copy paste',
    'blank text generator',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/teks-kosong',
  },
  openGraph: {
    title: 'Teks Kosong - Buat Pesan & Nama Kosong Copy Paste',
    description:
      'Generator teks kosong untuk kirim pesan kosong di WhatsApp, nama kosong, dan komentar kosong. Pilih jumlah karakter, lalu salin dan tempel. Gratis tanpa aplikasi.',
    url: 'https://www.tulisanaesthethic.site/teks-kosong',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Teks Kosong - Buat Pesan & Nama Kosong Copy Paste',
    description:
      'Generator teks kosong untuk kirim pesan kosong di WhatsApp, nama kosong, dan komentar kosong. Pilih jumlah karakter, lalu salin dan tempel. Gratis tanpa aplikasi.',
  },
  robots: 'index, follow',
};

export default function TeksKosongPage() {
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
        name: 'Teks Kosong',
        item: 'https://www.tulisanaesthethic.site/teks-kosong',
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
