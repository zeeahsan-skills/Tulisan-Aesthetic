import type { Metadata } from 'next';
import InstagramClientPage from '@/app/platform/instagram/InstagramClientPage';

export const metadata: Metadata = {
  title: 'Bio IG Aesthetic - Font Keren untuk Bio Instagram',
  description:
    'Buat bio IG aesthetic dengan font keren yang rapi dan mudah dibaca. Generator tulisan untuk bio Instagram siap copy paste, gratis tanpa aplikasi tambahan.',
  keywords: [
    'bio ig aesthetic',
    'font bio ig',
    'bio instagram aesthetic',
    'tulisan bio ig',
    'font instagram bio',
    'bio ig keren copy paste',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/bio-ig',
  },
  openGraph: {
    title: 'Bio IG Aesthetic - Font Keren untuk Bio Instagram',
    description:
      'Buat bio IG aesthetic dengan font keren yang rapi dan mudah dibaca. Generator tulisan untuk bio Instagram siap copy paste, gratis tanpa aplikasi tambahan.',
    url: 'https://www.tulisanaesthethic.site/bio-ig',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bio IG Aesthetic - Font Keren untuk Bio Instagram',
    description:
      'Buat bio IG aesthetic dengan font keren yang rapi dan mudah dibaca. Generator tulisan untuk bio Instagram siap copy paste, gratis tanpa aplikasi tambahan.',
  },
  robots: 'index, follow',
};

export default function BioIgPage() {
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
        name: 'Bio IG Aesthetic',
        item: 'https://www.tulisanaesthethic.site/bio-ig',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <InstagramClientPage />
    </>
  );
}
