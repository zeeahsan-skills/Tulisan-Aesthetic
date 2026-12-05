import type { Metadata } from 'next';
import PenghitungClientPage from './PenghitungClientPage';

export const metadata: Metadata = {
  title: 'Penghitung Kata Online - Hitung Kata & Karakter',
  description:
    'Penghitung kata & karakter online gratis: hitung jumlah kata, karakter, kalimat & paragraf secara real-time untuk bio IG, caption & tugas.',
  keywords: [
    'penghitung kata',
    'penghitung kata online',
    'hitung kata',
    'penghitung karakter',
    'word counter indonesia',
    'hitung jumlah kata',
    'penghitung kalimat',
    'cek jumlah karakter bio',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/penghitung-kata',
  },
  openGraph: {
    title: 'Penghitung Kata Online - Hitung Kata & Karakter',
    description:
      'Penghitung kata & karakter online gratis: hitung jumlah kata, karakter, kalimat & paragraf secara real-time untuk bio IG, caption & tugas.',
    url: 'https://www.tulisanaesthethic.site/penghitung-kata',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Penghitung Kata Online - Hitung Kata & Karakter',
    description:
      'Penghitung kata & karakter online gratis: hitung jumlah kata, karakter, kalimat & paragraf secara real-time untuk bio IG, caption & tugas.',
  },
  robots: 'index, follow',
};

export default function PenghitungKataPage() {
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
        name: 'Penghitung Kata Online',
        item: 'https://www.tulisanaesthethic.site/penghitung-kata',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PenghitungClientPage />
    </>
  );
}
