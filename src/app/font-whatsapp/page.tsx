import type { Metadata } from 'next';
import WhatsAppClientPage from '@/app/platform/whatsapp/WhatsAppClientPage';

export const metadata: Metadata = {
  title: 'Font WhatsApp: Tulisan Tebal Miring Keren Copy Paste Gratis',
  description:
    'Buat font WhatsApp jadi tebal, miring, coret, dan monospace untuk chat, status, dan nama kontak. Ketik teks, pilih gaya, lalu copy paste gratis tanpa aplikasi.',
  keywords: [
    'font whatsapp',
    'font wa',
    'tulisan whatsapp keren',
    'huruf tebal whatsapp',
    'font whatsapp copy paste',
    'nama wa aesthetic',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font-whatsapp',
  },
  openGraph: {
    title: 'Font WhatsApp: Tulisan Tebal Miring Keren Copy Paste Gratis',
    description:
      'Buat font WhatsApp jadi tebal, miring, coret, dan monospace untuk chat, status, dan nama kontak. Ketik teks, pilih gaya, lalu copy paste gratis tanpa aplikasi.',
    url: 'https://www.tulisanaesthethic.site/font-whatsapp',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font WhatsApp: Tulisan Tebal Miring Keren Copy Paste Gratis',
    description:
      'Buat font WhatsApp jadi tebal, miring, coret, dan monospace untuk chat, status, dan nama kontak. Ketik teks, pilih gaya, lalu copy paste gratis tanpa aplikasi.',
  },
  robots: 'index, follow',
};

export default function FontWhatsAppLandingPage() {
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
        name: 'Font WhatsApp',
        item: 'https://www.tulisanaesthethic.site/font-whatsapp',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <WhatsAppClientPage />
    </>
  );
}
