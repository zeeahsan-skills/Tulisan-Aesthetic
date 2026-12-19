import type { Metadata } from 'next';
import VintageClientPage from '@/app/font/vintage/VintageClientPage';

export const metadata: Metadata = {
  title: 'Font Classic: Tulisan Klasik Elegan Copy Paste Gratis',
  description:
    'Generator font classic dengan tulisan klasik elegan untuk bio, nama, dan caption yang rapi dan berkelas. Ketik teks, pilih gaya klasik, lalu copy paste gratis.',
  keywords: [
    'font classic',
    'tulisan classic',
    'font klasik',
    'huruf klasik elegan',
    'tulisan klasik aesthetic',
    'font classic copy paste',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font-classic',
  },
  openGraph: {
    title: 'Font Classic: Tulisan Klasik Elegan Copy Paste Gratis',
    description:
      'Generator font classic dengan tulisan klasik elegan untuk bio, nama, dan caption yang rapi dan berkelas. Ketik teks, pilih gaya klasik, lalu copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/font-classic',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font Classic: Tulisan Klasik Elegan Copy Paste Gratis',
    description:
      'Generator font classic dengan tulisan klasik elegan untuk bio, nama, dan caption yang rapi dan berkelas. Ketik teks, pilih gaya klasik, lalu copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function FontClassicLandingPage() {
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
        name: 'Font Classic',
        item: 'https://www.tulisanaesthethic.site/font-classic',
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
