import type { Metadata } from 'next';
import TikTokClientPage from '@/app/platform/tiktok/TikTokClientPage';

export const metadata: Metadata = {
  title: 'Font TikTok: Tulisan Aesthetic Bio & Caption Copy Paste Gratis',
  description:
    'Buat font TikTok aesthetic untuk bio, caption, dan nama profil agar terlihat keren dan mudah dibaca. Ketik teks, pilih gaya, lalu copy paste gratis tanpa aplikasi.',
  keywords: [
    'font tiktok',
    'tulisan tiktok aesthetic',
    'font bio tiktok',
    'huruf tiktok keren',
    'font tiktok copy paste',
    'caption tiktok aesthetic',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font-tiktok',
  },
  openGraph: {
    title: 'Font TikTok: Tulisan Aesthetic Bio & Caption Copy Paste Gratis',
    description:
      'Buat font TikTok aesthetic untuk bio, caption, dan nama profil agar terlihat keren dan mudah dibaca. Ketik teks, pilih gaya, lalu copy paste gratis tanpa aplikasi.',
    url: 'https://www.tulisanaesthethic.site/font-tiktok',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font TikTok: Tulisan Aesthetic Bio & Caption Copy Paste Gratis',
    description:
      'Buat font TikTok aesthetic untuk bio, caption, dan nama profil agar terlihat keren dan mudah dibaca. Ketik teks, pilih gaya, lalu copy paste gratis tanpa aplikasi.',
  },
  robots: 'index, follow',
};

export default function FontTikTokLandingPage() {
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
        name: 'Font TikTok',
        item: 'https://www.tulisanaesthethic.site/font-tiktok',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TikTokClientPage />
    </>
  );
}
