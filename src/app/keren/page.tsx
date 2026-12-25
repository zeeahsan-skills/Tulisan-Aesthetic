import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import NamaKerenClientPage from '@/app/font/nama-keren/NamaKerenClientPage';

export const metadata: Metadata = {
  title: 'Nama Keren Aesthetic - Generator Nickname Keren',
  description:
    'Buat nama keren aesthetic untuk game dan media sosial dengan ornamen, mahkota, dan gaya huruf unik. Ketik namamu, pilih gaya favorit, lalu copy paste gratis.',
  keywords: [
    'nama keren',
    'nama keren aesthetic',
    'nickname keren',
    'nama display keren',
    'generator nama keren',
    'nama ff keren',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/keren',
  },
  openGraph: {
    title: 'Nama Keren Aesthetic - Generator Nickname Keren',
    description:
      'Buat nama keren aesthetic untuk game dan media sosial dengan ornamen, mahkota, dan gaya huruf unik. Ketik namamu, pilih gaya favorit, lalu copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/keren',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nama Keren Aesthetic - Generator Nickname Keren',
    description:
      'Buat nama keren aesthetic untuk game dan media sosial dengan ornamen, mahkota, dan gaya huruf unik. Ketik namamu, pilih gaya favorit, lalu copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function KerenPage() {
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
        name: 'Nama Keren',
        item: 'https://www.tulisanaesthethic.site/keren',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <NamaKerenClientPage
        heroTitle="Nama Keren Aesthetic"
        heroSubtitle="Buat nama keren aesthetic untuk game dan media sosial dengan ornamen, mahkota, dan gaya huruf unik. Copy paste gratis."
        heroDefaultText="Nama Keren"
      >
        <LandingContent
          heading="Nama Keren yang Tetap Mudah Diingat"
          intro={["Nama keren yang bagus punya dua sifat: terlihat unik di daftar pemain atau pengikut, dan tetap bisa dibaca serta diingat teman. Ornamen seperti bingkai dan mahkota memberi ciri khas, tetapi nama dasarnya harus tetap jelas.", "Halaman ini fokus pada susunan nama siap pakai untuk game dan media sosial. Mulai dari nama pendek, tambahkan satu ornamen, lalu periksa apakah hasilnya masih terbaca di ukuran kecil. Bila ragu, versi yang lebih sederhana hampir selalu terlihat lebih profesional."]}
          useCases={[
            { title: "Nickname Game", desc: "Bingkai dan mahkota membuat nama menonjol di lobi dan papan peringkat." },
            { title: "Nama Media Sosial", desc: "Gaya huruf unik untuk nama tampilan tanpa mengubah nama asli sampai sulit dicari." },
            { title: "Nama Guild & Squad", desc: "Satu pola ornamen yang sama untuk semua anggota membuat tim terlihat kompak." },
          ]}
          related={[
            { href: "/font/nama-keren", label: "Generator Nama Keren", desc: "Halaman utama nickname dan nama display aesthetic." },
            { href: "/game", label: "Generator Nickname Game", desc: "Nama keren untuk FF, PUBG, ML, dan Valorant." },
            { href: "/simbol/mahkota", label: "Simbol Mahkota", desc: "Koleksi mahkota untuk menghias nama." },
            { href: "/blog/cara-membuat-nama-keren", label: "Cara Membuat Nama Keren", desc: "Panduan menyusun nickname aesthetic langkah demi langkah." },
          ]}
        />
      </NamaKerenClientPage>
    </>
  );
}
