import type { Metadata } from 'next';
import VintageClientPage from '@/app/font/vintage/VintageClientPage';

export const metadata: Metadata = {
  title: 'Tulisan Classic - Font Klasik Elegan Copy Paste',
  description:
    'Generator tulisan classic dengan font klasik elegan untuk nama, bio, dan caption. Gaya huruf serif lama yang rapi dan mudah dibaca, siap copy paste gratis.',
  keywords: [
    'tulisan classic',
    'tulisan klasik',
    'font classic',
    'font klasik elegan',
    'huruf klasik',
    'tulisan classic aesthetic',
    'font serif klasik',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/classic',
  },
  openGraph: {
    title: 'Tulisan Classic - Font Klasik Elegan Copy Paste',
    description:
      'Generator tulisan classic dengan font klasik elegan untuk nama, bio, dan caption. Gaya huruf serif lama yang rapi dan mudah dibaca, siap copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/classic',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tulisan Classic - Font Klasik Elegan Copy Paste',
    description:
      'Generator tulisan classic dengan font klasik elegan untuk nama, bio, dan caption. Gaya huruf serif lama yang rapi dan mudah dibaca, siap copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function ClassicPage() {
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
        name: 'Tulisan Classic',
        item: 'https://www.tulisanaesthethic.site/classic',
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
