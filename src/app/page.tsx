import type { Metadata } from 'next';
import HomeClientPage from './HomeClientPage';
import { HomeContentSection } from '@/components/HomeContentSection';

export const metadata: Metadata = {
  title: 'Tulisan Aesthetic: Generator Font Keren Copy Paste Gratis',
  description:
    'Ubah teks jadi tulisan aesthetic dengan 50 gaya font Unicode untuk bio Instagram, TikTok, WhatsApp & nickname game. Ketik, pilih gaya, lalu copy paste — gratis, tanpa aplikasi.',
  keywords: [
    'tulisan aesthetic',
    'font aesthetic',
    'ubah font aesthetic',
    'tulisan font keren',
    'generator teks aesthetic',
    'tulisan keren',
    'edit nama aesthetic',
    'aesthetic text generator',
    'font unik unicode',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site',
  },
  openGraph: {
    title: 'Tulisan Aesthetic: Generator Font Keren Copy Paste Gratis',
    description:
      'Ubah teks jadi tulisan aesthetic dengan 50 gaya font Unicode untuk bio Instagram, TikTok, WhatsApp & nickname game. Ketik, pilih gaya, lalu copy paste — gratis, tanpa aplikasi.',
    url: 'https://www.tulisanaesthethic.site',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tulisan Aesthetic: Generator Font Keren Copy Paste Gratis',
    description:
      'Ubah teks jadi tulisan aesthetic dengan 50 gaya font Unicode untuk bio Instagram, TikTok, WhatsApp & nickname game. Ketik, pilih gaya, lalu copy paste — gratis, tanpa aplikasi.',
  },
  robots: 'index, follow',
};

export default function Home() {
  return <HomeClientPage seoContent={<HomeContentSection />} />;
}
