import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import InstagramClientPage from '@/app/platform/instagram/InstagramClientPage';

export const metadata: Metadata = {
  title: 'Bio IG Aesthetic - Font Keren untuk Bio Instagram',
  description:
    'Buat bio IG aesthetic dengan font keren yang rapi dan mudah dibaca. Generator tulisan untuk bio Instagram siap copy paste, gratis tanpa aplikasi tambahan.',
  keywords: [
    'bio ig aesthetic',
    'font bio ig',
    'bio instagram aesthetic',
    'tulisan bio ig',
    'font instagram bio',
    'bio ig keren copy paste',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/bio-ig',
  },
  openGraph: {
    title: 'Bio IG Aesthetic - Font Keren untuk Bio Instagram',
    description:
      'Buat bio IG aesthetic dengan font keren yang rapi dan mudah dibaca. Generator tulisan untuk bio Instagram siap copy paste, gratis tanpa aplikasi tambahan.',
    url: 'https://www.tulisanaesthethic.site/bio-ig',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bio IG Aesthetic - Font Keren untuk Bio Instagram',
    description:
      'Buat bio IG aesthetic dengan font keren yang rapi dan mudah dibaca. Generator tulisan untuk bio Instagram siap copy paste, gratis tanpa aplikasi tambahan.',
  },
  robots: 'index, follow',
};

export default function BioIgPage() {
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
        name: 'Bio IG Aesthetic',
        item: 'https://www.tulisanaesthethic.site/bio-ig',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <InstagramClientPage
        heroTitle="Font Bio IG Aesthetic"
        heroSubtitle="Buat bio IG aesthetic dengan font keren yang rapi dan mudah dibaca. Siap copy paste, gratis tanpa aplikasi tambahan."
        heroDefaultText="Bio IG Aesthetic"
      >
        <LandingContent
          heading="Bio IG yang Rapi: Sedikit Font, Banyak Kesan"
          intro={["Bio Instagram hanya punya ruang singkat, jadi setiap baris harus bekerja. Font aesthetic membantu membedakan baris identitas — nama, peran, atau kata kunci — dari baris keterangan biasa. Kesalahan paling umum adalah menghias semua baris sampai tidak ada yang menonjol.", "Halaman ini fokus khusus bio: pilih satu gaya untuk baris utama, biarkan baris lain polos atau memakai simbol pemisah sederhana. Hasilnya profil terlihat terkurasi dan pengunjung langsung paham siapa Anda dalam sekali lihat."]}
          useCases={[
            { title: "Baris Identitas", desc: "Nama atau peran dengan font berbeda menjadi titik fokus pertama di profil." },
            { title: "Kata Kunci Niche", desc: "Tebalkan topik utama akun agar pengunjung baru langsung tahu isi konten Anda." },
            { title: "Pemisah Antar Baris", desc: "Simbol kecil sebagai pemisah membuat bio bertingkat terlihat rapi tanpa font berlebihan." },
          ]}
          faqs={[
            { q: "Berapa baris bio yang sebaiknya memakai font aesthetic?", a: "Satu sampai dua baris saja. Bila semua baris dihias, tidak ada yang menonjol dan bio terasa ramai." },
            { q: "Apakah font bio IG tampil di semua ponsel?", a: "Sebagian besar gaya umum tampil baik. Gaya yang sangat berornamen berisiko jadi kotak di perangkat lama, jadi uji dengan gaya yang sederhana dulu." },
            { q: "Apakah mengganti font bio memengaruhi pencarian akun?", a: "Nama tampilan yang terlalu diubah bisa lebih sulit dicari. Jaga nama utama tetap terbaca dan gunakan font terutama di baris bio." },
          ]}
          related={[
            { href: "/platform/instagram", label: "Generator Font Instagram", desc: "Panduan lengkap bio, caption, dan story Instagram." },
            { href: "/font-kecil", label: "Font Kecil untuk Bio", desc: "Small caps rapi untuk bio minimalis." },
            { href: "/simbol", label: "Koleksi Simbol Aesthetic", desc: "Simbol pemisah dan ornamen untuk bio." },
            { href: "/blog/font-instagram", label: "Panduan Font Instagram", desc: "Artikel lengkap tulisan aesthetic untuk Instagram." },
          ]}
        />
      </InstagramClientPage>
    </>
  );
}
