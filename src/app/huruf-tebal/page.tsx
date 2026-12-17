import type { Metadata } from 'next';
import FontTebalClientPage from '@/app/font/tebal/FontTebalClientPage';

export const metadata: Metadata = {
  title: 'Huruf Tebal - Generator Tulisan Bold Copy Paste',
  description:
    'Ubah teks biasa jadi huruf tebal (bold) untuk bio, caption, dan chat. Generator tulisan tebal Unicode siap copy paste, gratis dan tanpa aplikasi.',
  keywords: [
    'huruf tebal',
    'tulisan tebal',
    'font tebal',
    'huruf bold',
    'tulisan bold copy paste',
    'font huruf tebal',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/huruf-tebal',
  },
  openGraph: {
    title: 'Huruf Tebal - Generator Tulisan Bold Copy Paste',
    description:
      'Ubah teks biasa jadi huruf tebal (bold) untuk bio, caption, dan chat. Generator tulisan tebal Unicode siap copy paste, gratis dan tanpa aplikasi.',
    url: 'https://www.tulisanaesthethic.site/huruf-tebal',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Huruf Tebal - Generator Tulisan Bold Copy Paste',
    description:
      'Ubah teks biasa jadi huruf tebal (bold) untuk bio, caption, dan chat. Generator tulisan tebal Unicode siap copy paste, gratis dan tanpa aplikasi.',
  },
  robots: 'index, follow',
};

export default function HurufTebalPage() {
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
        name: 'Huruf Tebal',
        item: 'https://www.tulisanaesthethic.site/huruf-tebal',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <FontTebalClientPage />
    </>
  );
}
