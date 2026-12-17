import type { Metadata } from 'next';
import WhatsAppClientPage from '@/app/platform/whatsapp/WhatsAppClientPage';

export const metadata: Metadata = {
  title: 'Font WhatsApp Keren - Tulisan Tebal Miring Copy Paste',
  description:
    'Buat tulisan WhatsApp jadi tebal, miring, coret, dan monospace untuk chat dan status. Langsung copy paste tanpa aplikasi, gratis untuk semua pengguna.',
  keywords: [
    'font whatsapp',
    'tulisan whatsapp',
    'font wa keren',
    'huruf tebal whatsapp',
    'font whatsapp copy paste',
    'tulisan miring whatsapp',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/whatsapp',
  },
  openGraph: {
    title: 'Font WhatsApp Keren - Tulisan Tebal Miring Copy Paste',
    description:
      'Buat tulisan WhatsApp jadi tebal, miring, coret, dan monospace untuk chat dan status. Langsung copy paste tanpa aplikasi, gratis untuk semua pengguna.',
    url: 'https://www.tulisanaesthethic.site/whatsapp',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font WhatsApp Keren - Tulisan Tebal Miring Copy Paste',
    description:
      'Buat tulisan WhatsApp jadi tebal, miring, coret, dan monospace untuk chat dan status. Langsung copy paste tanpa aplikasi, gratis untuk semua pengguna.',
  },
  robots: 'index, follow',
};

export default function WhatsAppLandingPage() {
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
        item: 'https://www.tulisanaesthethic.site/whatsapp',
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
