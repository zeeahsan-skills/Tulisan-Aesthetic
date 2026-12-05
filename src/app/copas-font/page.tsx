import type { Metadata } from 'next';
import CopasClientPage from './CopasClientPage';

export const metadata: Metadata = {
  title: 'Copas Font Online - Copy Paste Font Aesthetic Gratis',
  description:
    'Copas font online: ketik teks, pilih gaya font aesthetic, lalu copy paste ke bio Instagram, TikTok, WhatsApp & nickname game. 50 gaya, gratis.',
  keywords: [
    'copas font online',
    'copas font',
    'copy paste font',
    'font copas',
    'salin tempel font',
    'font online copy paste',
    'copas tulisan aesthetic',
    'generator font copas',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/copas-font',
  },
  openGraph: {
    title: 'Copas Font Online - Copy Paste Font Aesthetic Gratis',
    description:
      'Copas font online: ketik teks, pilih gaya font aesthetic, lalu copy paste ke bio Instagram, TikTok, WhatsApp & nickname game. 50 gaya, gratis.',
    url: 'https://www.tulisanaesthethic.site/copas-font',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Copas Font Online - Copy Paste Font Aesthetic Gratis',
    description:
      'Copas font online: ketik teks, pilih gaya font aesthetic, lalu copy paste ke bio Instagram, TikTok, WhatsApp & nickname game. 50 gaya, gratis.',
  },
  robots: 'index, follow',
};

export default function CopasFontPage() {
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
        name: 'Copas Font Online',
        item: 'https://www.tulisanaesthethic.site/copas-font',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CopasClientPage />
    </>
  );
}
