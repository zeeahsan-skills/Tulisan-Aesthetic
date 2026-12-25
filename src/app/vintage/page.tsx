import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import VintageClientPage from '@/app/font/vintage/VintageClientPage';

export const metadata: Metadata = {
  title: 'Tulisan Vintage - Font Klasik Zaman Dulu Copy Paste',
  description:
    'Generator tulisan vintage dengan gaya huruf klasik zaman dulu untuk bio, kutipan, dan caption bernuansa nostalgia. Ketik teks, pilih gaya, lalu copy paste gratis.',
  keywords: [
    'tulisan vintage',
    'font vintage',
    'huruf vintage',
    'font klasik',
    'tulisan jadul aesthetic',
    'font vintage copy paste',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/vintage',
  },
  openGraph: {
    title: 'Tulisan Vintage - Font Klasik Zaman Dulu Copy Paste',
    description:
      'Generator tulisan vintage dengan gaya huruf klasik zaman dulu untuk bio, kutipan, dan caption bernuansa nostalgia. Ketik teks, pilih gaya, lalu copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/vintage',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tulisan Vintage - Font Klasik Zaman Dulu Copy Paste',
    description:
      'Generator tulisan vintage dengan gaya huruf klasik zaman dulu untuk bio, kutipan, dan caption bernuansa nostalgia. Ketik teks, pilih gaya, lalu copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function VintageLandingPage() {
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
        name: 'Font Vintage',
        item: 'https://www.tulisanaesthethic.site/vintage',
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
        heroTitle="Tulisan Vintage Zaman Dulu"
        heroSubtitle="Buat tulisan vintage bernuansa nostalgia untuk kutipan, undangan, dan bio — gaya huruf klasik zaman dulu yang siap copy paste."
        heroDefaultText="Tulisan Vintage"
      >
        <LandingContent
          heading="Kenapa Tulisan Vintage Terasa Nostalgia?"
          intro={["Tulisan vintage memakai bentuk huruf dari era sebelum komputer: serif berlekuk, huruf Victorian, dan gaya cetak lama. Hasilnya bukan sekadar dekorasi — teks langsung terasa seperti kutipan dari buku lama atau papan nama toko zaman dulu, cocok untuk konten bertema kenangan, sejarah, dan retro.", "Halaman ini fokus pada nuansa nostalgia: kutipan bijak, undangan bertema jadul, caption foto lama, dan bio yang ingin terlihat berkelas tanpa ornamen berlebihan. Ketik teks di generator di atas, bandingkan gaya serif dan Victorian-nya, lalu salin yang paling mudah dibaca di ukuran kecil."]}
          useCases={[
            { title: "Kutipan & Kata Bijak", desc: "Gaya serif lama membuat kutipan terasa abadi. Pakai untuk status, poster kutipan, dan caption foto bertema kenangan." },
            { title: "Undangan & Acara Retro", desc: "Tema vintage populer untuk undangan pernikahan dan acara bertema jadul. Huruf klasik memberi kesan resmi sekaligus hangat." },
            { title: "Bio Bernuansa Klasik", desc: "Satu baris tulisan vintage di bio cukup untuk memberi karakter tanpa membuat profil terlihat ramai." },
          ]}
          related={[
            { href: "/font/vintage", label: "Generator Font Vintage Lengkap", desc: "Semua gaya vintage dan klasik dalam satu direktori font." },
            { href: "/classic", label: "Tulisan Classic Elegan", desc: "Versi klasik yang lebih rapi dan formal untuk nama dan bio." },
            { href: "/font-classic", label: "Font Classic Copy Paste", desc: "Huruf klasik berkelas untuk caption dan nama tampilan." },
            { href: "/font", label: "Direktori Semua Font", desc: "Jelajahi 20 kategori font aesthetic lainnya." },
          ]}
        />
      </VintageClientPage>
    </>
  );
}
