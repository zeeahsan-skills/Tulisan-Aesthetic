import type { Metadata } from 'next';
import ArabClientPage from './ArabClientPage';

export const metadata: Metadata = {
  title: 'Tulisan Arab Aesthetic - Copy Paste Kaligrafi Keren',
  description:
    'Kumpulan tulisan Arab aesthetic: Bismillah, Alhamdulillah, Masya Allah & shalawat. Klik untuk menyalin, cocok untuk bio IG, WA & nickname.',
  keywords: [
    'tulisan arab aesthetic',
    'tulisan arab keren',
    'teks arab copy paste',
    'bismillah aesthetic',
    'kaligrafi arab online',
    'tulisan arab untuk bio',
    'font arab aesthetic',
    'ucapan arab copy paste',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font/arab-aesthetic',
  },
  openGraph: {
    title: 'Tulisan Arab Aesthetic - Copy Paste Kaligrafi Keren',
    description:
      'Kumpulan tulisan Arab aesthetic: Bismillah, Alhamdulillah, Masya Allah & shalawat. Klik untuk menyalin, cocok untuk bio IG, WA & nickname.',
    url: 'https://www.tulisanaesthethic.site/font/arab-aesthetic',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tulisan Arab Aesthetic - Copy Paste Kaligrafi Keren',
    description:
      'Kumpulan tulisan Arab aesthetic: Bismillah, Alhamdulillah, Masya Allah & shalawat. Klik untuk menyalin, cocok untuk bio IG, WA & nickname.',
  },
  robots: 'index, follow',
};

export default function ArabAestheticPage() {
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
        name: 'Tulisan Arab Aesthetic',
        item: 'https://www.tulisanaesthethic.site/font/arab-aesthetic',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ArabClientPage />
    </>
  );
}
