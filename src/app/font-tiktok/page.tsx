import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import TikTokClientPage from '@/app/platform/tiktok/TikTokClientPage';

export const metadata: Metadata = {
  title: 'Font TikTok: Tulisan Aesthetic Bio & Caption Copy Paste Gratis',
  description:
    'Buat font TikTok aesthetic untuk bio, caption, dan nama profil agar terlihat keren dan mudah dibaca. Ketik teks, pilih gaya, lalu copy paste gratis tanpa aplikasi.',
  keywords: [
    'font tiktok',
    'tulisan tiktok aesthetic',
    'font bio tiktok',
    'huruf tiktok keren',
    'font tiktok copy paste',
    'caption tiktok aesthetic',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font-tiktok',
  },
  openGraph: {
    title: 'Font TikTok: Tulisan Aesthetic Bio & Caption Copy Paste Gratis',
    description:
      'Buat font TikTok aesthetic untuk bio, caption, dan nama profil agar terlihat keren dan mudah dibaca. Ketik teks, pilih gaya, lalu copy paste gratis tanpa aplikasi.',
    url: 'https://www.tulisanaesthethic.site/font-tiktok',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font TikTok: Tulisan Aesthetic Bio & Caption Copy Paste Gratis',
    description:
      'Buat font TikTok aesthetic untuk bio, caption, dan nama profil agar terlihat keren dan mudah dibaca. Ketik teks, pilih gaya, lalu copy paste gratis tanpa aplikasi.',
  },
  robots: 'index, follow',
};

export default function FontTikTokLandingPage() {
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
        name: 'Font TikTok',
        item: 'https://www.tulisanaesthethic.site/font-tiktok',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TikTokClientPage
        heroTitle="Font TikTok untuk Nama Profil"
        heroSubtitle="Buat font TikTok aesthetic untuk nama profil dan bio agar terlihat keren dan mudah dibaca. Copy paste gratis tanpa aplikasi."
        heroDefaultText="Nama TikTok Keren"
      >
        <LandingContent
          heading="Nama Profil TikTok: Unik tapi Tetap Bisa Dicari"
          intro={["Nama tampilan yang dihias font memang terlihat unik, tetapi ada batasnya: penonton harus tetap bisa membaca dan mengingat nama Anda untuk mencarinya lagi. Halaman ini fokus pada keseimbangan itu — gaya yang memberi karakter tanpa mengubah huruf sampai sulit dikenali.", "Pilih gaya dengan bentuk huruf yang masih dekat dengan alfabet biasa, seperti small caps atau serif tipis. Hindari mengganti semua huruf dengan simbol, dan pastikan nama hasil salinan tidak melebihi batas karakter nama tampilan TikTok. Uji dulu di generator, lalu tempel dan periksa tampilannya di profil."]}
          useCases={[
            { title: "Nama Tampilan", desc: "Gaya ringan yang memberi ciri khas tanpa mengorbankan keterbacaan nama." },
            { title: "Baris Pertama Bio", desc: "Kalimat pembuka bio dengan font berbeda langsung menarik mata pengunjung profil." },
            { title: "Nama Seri Konten", desc: "Judul seri video yang konsisten di caption membantu penonton mengenali konten Anda." },
          ]}
          faqs={[
            { q: "Apa beda halaman ini dengan generator TikTok utama?", a: "Generatornya sama, tetapi halaman ini fokus pada nama profil: memilih gaya yang unik namun tetap mudah dibaca dan dicari penonton." },
            { q: "Apakah username juga bisa memakai font ini?", a: "Username TikTok hanya menerima huruf, angka, titik, dan garis bawah, jadi font Unicode dipakai di nama tampilan dan bio, bukan di username." },
            { q: "Berapa panjang nama tampilan yang aman?", a: "Jaga nama tetap singkat. Karakter Unicode tertentu dihitung lebih dari satu unit, jadi nama yang terlalu panjang bisa terpotong saat ditempel." },
          ]}
          related={[
            { href: "/platform/tiktok", label: "Generator TikTok Utama", desc: "Panduan lengkap bio, username, dan caption TikTok." },
            { href: "/tiktok", label: "Font TikTok Keren", desc: "Fokus bio dan caption yang terbaca sekilas." },
            { href: "/font/nama-keren", label: "Generator Nama Keren", desc: "Nickname dengan ornamen untuk game dan media sosial." },
            { href: "/font-kecil", label: "Font Kecil Small Caps", desc: "Huruf kecil rapi untuk bio yang minimalis." },
          ]}
        />
      </TikTokClientPage>
    </>
  );
}
