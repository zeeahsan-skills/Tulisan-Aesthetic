import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import TinyTextClientPage from '@/app/font/tiny/TinyTextClientPage';

export const metadata: Metadata = {
  title: 'Font Kecil - Generator Huruf Kecil Tiny Text',
  description:
    'Ubah teks jadi font kecil (tiny text) dan small caps untuk bio dan caption yang rapi. Generator huruf kecil Unicode siap copy paste, gratis tanpa aplikasi.',
  keywords: [
    'font kecil',
    'huruf kecil',
    'tiny text',
    'font huruf kecil',
    'tulisan kecil aesthetic',
    'small caps generator',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font-kecil',
  },
  openGraph: {
    title: 'Font Kecil - Generator Huruf Kecil Tiny Text',
    description:
      'Ubah teks jadi font kecil (tiny text) dan small caps untuk bio dan caption yang rapi. Generator huruf kecil Unicode siap copy paste, gratis tanpa aplikasi.',
    url: 'https://www.tulisanaesthethic.site/font-kecil',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font Kecil - Generator Huruf Kecil Tiny Text',
    description:
      'Ubah teks jadi font kecil (tiny text) dan small caps untuk bio dan caption yang rapi. Generator huruf kecil Unicode siap copy paste, gratis tanpa aplikasi.',
  },
  robots: 'index, follow',
};

export default function FontKecilPage() {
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
        name: 'Font Kecil',
        item: 'https://www.tulisanaesthethic.site/font-kecil',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TinyTextClientPage
        heroTitle="Font Kecil & Small Caps"
        heroSubtitle="Ubah teks jadi font kecil dan small caps untuk bio dan caption yang rapi. Generator huruf kecil Unicode siap copy paste."
        heroDefaultText="Font Kecil Rapi"
      >
        <LandingContent
          heading="Font Kecil untuk Bio yang Minimalis"
          intro={["Font kecil — small caps, superscript, dan subscript — memberi kesan rapi dan minimalis yang sulit dicapai huruf biasa. Gaya ini populer untuk bio karena terlihat seperti label kecil yang terkurasi, bukan teks yang berteriak minta perhatian.", "Halaman ini fokus pada pemakaian bio dan caption singkat. Small caps paling aman untuk keterbacaan, superscript cocok untuk satuan atau catatan kecil, dan subscript untuk variasi nama. Ketik teks di generator dan bandingkan ketiganya sebelum menyalin."]}
          useCases={[
            { title: "Bio Minimalis", desc: "Small caps membuat bio terlihat seperti label merek yang bersih." },
            { title: "Caption Singkat", desc: "Satu baris font kecil di bawah caption utama memberi hierarki visual." },
            { title: "Nama Tampilan", desc: "Huruf kecil memberi karakter lembut untuk nama profil dan nickname." },
          ]}
          related={[
            { href: "/font/tiny", label: "Tiny Text Generator", desc: "Halaman utama huruf kecil, superscript, dan subscript." },
            { href: "/bio-ig", label: "Font Bio IG Aesthetic", desc: "Susun bio Instagram yang rapi dengan font pilihan." },
            { href: "/font/huruf-keren", label: "Huruf Keren Aesthetic", desc: "50 gaya huruf untuk semua kebutuhan." },
            { href: "/copas-font", label: "Copas Font Online", desc: "Copy paste font aesthetic serbaguna." },
          ]}
        />
      </TinyTextClientPage>
    </>
  );
}
