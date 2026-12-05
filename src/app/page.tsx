import type { Metadata } from 'next';
import HomeClientPage from './HomeClientPage';
import { HomeContentSection } from '@/components/HomeContentSection';

export const metadata: Metadata = {
  title: 'Tulisan Aesthetic — Generator Font Aesthetic & Teks Keren',
  description:
    'Generator teks aesthetic gratis: ubah font aesthetic jadi tulisan keren Unicode untuk bio Instagram, TikTok, WhatsApp & nickname game. Copy paste!',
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
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site',
  },
  openGraph: {
    title: 'Tulisan Aesthetic — Generator Font Aesthetic & Teks Keren',
    description:
      'Generator teks aesthetic gratis: ubah font aesthetic jadi tulisan keren Unicode untuk bio Instagram, TikTok, WhatsApp & nickname game. Copy paste!',
    url: 'https://www.tulisanaesthethic.site',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tulisan Aesthetic — Generator Font Aesthetic & Teks Keren',
    description:
      'Generator teks aesthetic gratis: ubah font aesthetic jadi tulisan keren Unicode untuk bio Instagram, TikTok, WhatsApp & nickname game. Copy paste!',
  },
  robots: 'index, follow',
};

export default function Home() {
  return <HomeClientPage seoContent={<HomeContentSection />} />;
}
