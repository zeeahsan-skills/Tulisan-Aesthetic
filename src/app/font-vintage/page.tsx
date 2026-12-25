import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import VintageClientPage from '@/app/font/vintage/VintageClientPage';

export const metadata: Metadata = {
  title: 'Font Vintage: Huruf Klasik Mesin Ketik Copy Paste Gratis',
  description:
    'Generator font vintage dengan huruf klasik ala mesin ketik dan zaman dulu untuk bio, kutipan, dan caption nostalgia. Ketik teks, pilih gaya, lalu copy paste gratis.',
  keywords: [
    'font vintage',
    'tulisan vintage',
    'huruf vintage',
    'font mesin ketik',
    'font jadul aesthetic',
    'font vintage copy paste',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font-vintage',
  },
  openGraph: {
    title: 'Font Vintage: Huruf Klasik Mesin Ketik Copy Paste Gratis',
    description:
      'Generator font vintage dengan huruf klasik ala mesin ketik dan zaman dulu untuk bio, kutipan, dan caption nostalgia. Ketik teks, pilih gaya, lalu copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/font-vintage',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font Vintage: Huruf Klasik Mesin Ketik Copy Paste Gratis',
    description:
      'Generator font vintage dengan huruf klasik ala mesin ketik dan zaman dulu untuk bio, kutipan, dan caption nostalgia. Ketik teks, pilih gaya, lalu copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function FontVintageLandingPage() {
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
        item: 'https://www.tulisanaesthethic.site/font-vintage',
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
        heroTitle="Font Vintage Mesin Ketik"
        heroSubtitle="Ubah teks jadi font vintage ala mesin ketik dan huruf klasik untuk bio, kutipan, dan caption nostalgia. Copy paste gratis."
        heroDefaultText="Mesin Ketik Vintage"
      >
        <LandingContent
          heading="Font Vintage Ala Mesin Ketik: Kapan Dipakai?"
          intro={["Ciri khas font vintage yang paling dicari adalah gaya mesin ketik: huruf monospace dengan lebar sama, seperti hasil ketikan surat lama. Gaya ini terbaca jelas, punya karakter kuat, dan langsung memberi kesan retro pada teks pendek seperti nama, judul, dan satu baris bio.", "Di halaman ini fokusnya adalah memilih gaya yang tetap terbaca. Huruf Victorian yang terlalu berlekuk indah untuk judul besar, tetapi untuk bio dan caption pilih serif klasik atau monospace yang bersih. Generator di atas menampilkan semua variasi sekaligus sehingga Anda bisa membandingkan keterbacaannya sebelum menyalin."]}
          useCases={[
            { title: "Judul & Nama Tampilan", desc: "Monospace mesin ketik membuat nama terlihat seperti label arsip lama — unik dan mudah diingat." },
            { title: "Caption Foto Retro", desc: "Pasangkan dengan foto film atau filter jadul agar caption dan gambar terasa satu tema." },
            { title: "Kutipan Singkat", desc: "Satu-dua baris kutipan dengan huruf klasik terbaca seperti potongan naskah lama." },
          ]}
          related={[
            { href: "/vintage", label: "Tulisan Vintage Zaman Dulu", desc: "Nuansa nostalgia untuk kutipan dan undangan bertema jadul." },
            { href: "/font/vintage", label: "Direktori Font Vintage", desc: "Halaman utama kategori vintage dengan semua gaya klasik." },
            { href: "/classic", label: "Tulisan Classic", desc: "Klasik elegan yang rapi untuk keperluan formal." },
            { href: "/font/gothic-fraktur", label: "Font Gothic Fraktur", desc: "Blackletter dramatis untuk judul dan nama game." },
          ]}
        />
      </VintageClientPage>
    </>
  );
}
