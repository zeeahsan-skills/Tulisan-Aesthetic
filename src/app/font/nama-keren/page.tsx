import type { Metadata } from 'next';
import NamaKerenClientPage from './NamaKerenClientPage';

export const metadata: Metadata = {
  title: 'Generator Nama Keren - Nickname & Nama Display Aesthetic',
  description:
    'Generator nama keren: rangkai nickname & nama display jadi dengan bingkai sayap ꧁༺ ༻꧂, mahkota, dan ornamen font aesthetic untuk game & sosmed.',
  keywords: [
    'generator nama keren',
    'stylish name generator',
    'nama aesthetic ig',
    'nama profil tiktok keren',
    'username aesthetic',
    'display name keren',
    'stylish username',
    'nama bio aesthetic',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font/nama-keren',
  },
  openGraph: {
    title: 'Generator Nama Keren - Nickname & Nama Display Aesthetic',
    description:
      'Generator nama keren: rangkai nickname & nama display jadi dengan bingkai sayap ꧁༺ ༻꧂, mahkota, dan ornamen font aesthetic untuk game & sosmed.',
    url: 'https://www.tulisanaesthethic.site/font/nama-keren',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Generator Nama Keren - Nickname & Nama Display Aesthetic',
    description:
      'Generator nama keren: rangkai nickname & nama display jadi dengan bingkai sayap ꧁༺ ༻꧂, mahkota, dan ornamen font aesthetic untuk game & sosmed.',
  },
  robots: 'index, follow',
};

export default function NamaKerenPage() {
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
        name: 'Generator Nama Keren & Stylish Name',
        item: 'https://www.tulisanaesthethic.site/font/nama-keren',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <NamaKerenClientPage />
    </>
  );
}
