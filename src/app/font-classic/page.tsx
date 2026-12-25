import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import VintageClientPage from '@/app/font/vintage/VintageClientPage';

export const metadata: Metadata = {
  title: 'Font Classic: Tulisan Klasik Elegan Copy Paste Gratis',
  description:
    'Generator font classic dengan tulisan klasik elegan untuk bio, nama, dan caption yang rapi dan berkelas. Ketik teks, pilih gaya klasik, lalu copy paste gratis.',
  keywords: [
    'font classic',
    'tulisan classic',
    'font klasik',
    'huruf klasik elegan',
    'tulisan klasik aesthetic',
    'font classic copy paste',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font-classic',
  },
  openGraph: {
    title: 'Font Classic: Tulisan Klasik Elegan Copy Paste Gratis',
    description:
      'Generator font classic dengan tulisan klasik elegan untuk bio, nama, dan caption yang rapi dan berkelas. Ketik teks, pilih gaya klasik, lalu copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/font-classic',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font Classic: Tulisan Klasik Elegan Copy Paste Gratis',
    description:
      'Generator font classic dengan tulisan klasik elegan untuk bio, nama, dan caption yang rapi dan berkelas. Ketik teks, pilih gaya klasik, lalu copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function FontClassicLandingPage() {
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
        name: 'Font Classic',
        item: 'https://www.tulisanaesthethic.site/font-classic',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <VintageClientPage
        heroTitle="Font Classic Berkelas"
        heroSubtitle="Generator font classic dengan tulisan klasik elegan untuk bio, nama, dan caption yang rapi dan berkelas. Copy paste gratis."
        heroDefaultText="Font Classic"
      >
        <LandingContent
          heading="Memilih Font Classic yang Tepat untuk Caption"
          intro={["Font classic bekerja paling baik pada teks pendek: satu baris caption, nama tampilan, atau judul kecil. Kuncinya ada pada kontras — huruf serif klasik menonjol di antara teks biasa tanpa perlu simbol tambahan, sehingga pesan tetap jadi fokus utama.", "Coba ketik caption Anda di generator, lalu periksa tiga hal: apakah huruf kapitalnya jelas, apakah angka ikut berubah dengan rapi, dan apakah hasilnya tetap terbaca saat diperkecil. Gaya yang lolos tiga pemeriksaan itu adalah yang paling aman disalin ke bio dan caption."]}
          useCases={[
            { title: "Caption Instagram", desc: "Satu baris font classic di awal caption membuat postingan terlihat terkurasi." },
            { title: "Nama Tampilan", desc: "Nama dengan serif klasik terasa dewasa dan tidak ikut-ikutan tren." },
            { title: "Judul Kecil", desc: "Untuk judul catatan atau highlight, gaya klasik memberi struktur yang rapi." },
          ]}
          related={[
            { href: "/classic", label: "Tulisan Classic Elegan", desc: "Fokus kerapian formal untuk nama dan bio." },
            { href: "/vintage", label: "Tulisan Vintage Zaman Dulu", desc: "Nuansa nostalgia untuk kutipan dan acara retro." },
            { href: "/font/vintage", label: "Direktori Font Vintage", desc: "Semua gaya klasik dan mesin ketik dalam satu halaman." },
            { href: "/font/huruf-keren", label: "Huruf Keren Aesthetic", desc: "50 gaya huruf serbaguna untuk semua platform." },
          ]}
        />
      </VintageClientPage>
    </>
  );
}
