import type { Metadata } from 'next';
import TikTokClientPage from '@/app/platform/tiktok/TikTokClientPage';

export const metadata: Metadata = {
  title: 'Font TikTok Keren - Tulisan Aesthetic untuk Bio & Caption',
  description:
    'Ubah tulisan jadi font TikTok aesthetic untuk bio, caption, dan komentar. Banyak gaya huruf Unicode siap copy paste, gratis dan tanpa aplikasi tambahan.',
  keywords: [
    'font tiktok',
    'tulisan tiktok aesthetic',
    'font bio tiktok',
    'caption tiktok aesthetic',
    'huruf keren tiktok',
    'font tiktok copy paste',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/tiktok',
  },
  openGraph: {
    title: 'Font TikTok Keren - Tulisan Aesthetic untuk Bio & Caption',
    description:
      'Ubah tulisan jadi font TikTok aesthetic untuk bio, caption, dan komentar. Banyak gaya huruf Unicode siap copy paste, gratis dan tanpa aplikasi tambahan.',
    url: 'https://www.tulisanaesthethic.site/tiktok',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font TikTok Keren - Tulisan Aesthetic untuk Bio & Caption',
    description:
      'Ubah tulisan jadi font TikTok aesthetic untuk bio, caption, dan komentar. Banyak gaya huruf Unicode siap copy paste, gratis dan tanpa aplikasi tambahan.',
  },
  robots: 'index, follow',
};

export default function TikTokLandingPage() {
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
        item: 'https://www.tulisanaesthethic.site/tiktok',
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
