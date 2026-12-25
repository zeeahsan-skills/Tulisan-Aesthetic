import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import VintageClientPage from '@/app/font/vintage/VintageClientPage';

export const metadata: Metadata = {
  title: 'Tulisan Classic: Font Klasik Elegan Copy Paste Gratis',
  description:
    'Ubah nama, bio & caption jadi tulisan classic dengan font klasik elegan gaya serif lama yang rapi dan mudah dibaca. Siap copy paste gratis, tanpa aplikasi.',
  keywords: [
    'tulisan classic',
    'tulisan klasik',
    'font classic',
    'font klasik elegan',
    'huruf klasik',
    'tulisan classic aesthetic',
    'font serif klasik',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/classic',
  },
  openGraph: {
    title: 'Tulisan Classic: Font Klasik Elegan Copy Paste Gratis',
    description:
      'Ubah nama, bio & caption jadi tulisan classic dengan font klasik elegan gaya serif lama yang rapi dan mudah dibaca. Siap copy paste gratis, tanpa aplikasi.',
    url: 'https://www.tulisanaesthethic.site/classic',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tulisan Classic: Font Klasik Elegan Copy Paste Gratis',
    description:
      'Ubah nama, bio & caption jadi tulisan classic dengan font klasik elegan gaya serif lama yang rapi dan mudah dibaca. Siap copy paste gratis, tanpa aplikasi.',
  },
  robots: 'index, follow',
};

export default function ClassicPage() {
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
        name: 'Tulisan Classic',
        item: 'https://www.tulisanaesthethic.site/classic',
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
        heroTitle="Tulisan Classic Elegan"
        heroSubtitle="Ubah nama, bio, dan caption jadi tulisan classic dengan font klasik elegan yang rapi dan mudah dibaca. Siap copy paste."
        heroDefaultText="Tulisan Classic"
      >
        <LandingContent
          heading="Tulisan Classic: Elegan Tanpa Terlihat Kuno"
          intro={["Berbeda dari vintage yang menonjolkan nuansa zaman dulu, tulisan classic menekankan kerapian: serif bersih, proporsi seimbang, dan kesan formal yang cocok untuk nama, bio profesional, dan caption yang ingin terlihat berkelas. Ini pilihan aman bila teks harus tetap sopan dan mudah dibaca semua orang.", "Gunakan gaya classic untuk nama tampilan, judul undangan digital, dan bio yang ingin terlihat dewasa. Hindari gaya yang terlalu berornamen untuk teks panjang — semakin sederhana bentuk hurufnya, semakin elegan hasilnya di layar ponsel."]}
          useCases={[
            { title: "Nama & Bio Formal", desc: "Serif klasik memberi kesan terpercaya untuk profil yang dilihat banyak orang." },
            { title: "Undangan Digital", desc: "Judul undangan dengan huruf klasik terasa resmi tanpa perlu desain tambahan." },
            { title: "Caption Berkelas", desc: "Caption singkat dengan gaya classic terlihat rapi di antara caption biasa." },
          ]}
          related={[
            { href: "/font-classic", label: "Font Classic Copy Paste", desc: "Varian klasik untuk caption dan nama tampilan." },
            { href: "/font/vintage", label: "Generator Font Vintage", desc: "Gaya mesin ketik dan Victorian untuk nuansa retro." },
            { href: "/vintage", label: "Tulisan Vintage", desc: "Nostalgia zaman dulu untuk kutipan dan undangan jadul." },
            { href: "/font/miring-kursif", label: "Font Miring & Kursif", desc: "Tulisan sambung elegan untuk bio dan caption." },
          ]}
        />
      </VintageClientPage>
    </>
  );
}
