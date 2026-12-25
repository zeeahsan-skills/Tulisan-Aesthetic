import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import TikTokClientPage from '@/app/platform/tiktok/TikTokClientPage';

export const metadata: Metadata = {
  title: 'Font TikTok Keren - Tulisan Aesthetic untuk Bio & Caption',
  description:
    'Ubah tulisan jadi font TikTok aesthetic untuk bio, caption, dan komentar. Banyak gaya huruf Unicode siap copy paste, gratis dan tanpa aplikasi tambahan.',
  keywords: [
    'font tiktok',
    'tulisan tiktok aesthetic',
    'font bio tiktok',
    'caption tiktok aesthetic',
    'huruf keren tiktok',
    'font tiktok copy paste',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/tiktok',
  },
  openGraph: {
    title: 'Font TikTok Keren - Tulisan Aesthetic untuk Bio & Caption',
    description:
      'Ubah tulisan jadi font TikTok aesthetic untuk bio, caption, dan komentar. Banyak gaya huruf Unicode siap copy paste, gratis dan tanpa aplikasi tambahan.',
    url: 'https://www.tulisanaesthethic.site/tiktok',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font TikTok Keren - Tulisan Aesthetic untuk Bio & Caption',
    description:
      'Ubah tulisan jadi font TikTok aesthetic untuk bio, caption, dan komentar. Banyak gaya huruf Unicode siap copy paste, gratis dan tanpa aplikasi tambahan.',
  },
  robots: 'index, follow',
};

export default function TikTokLandingPage() {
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
        item: 'https://www.tulisanaesthethic.site/tiktok',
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
        heroTitle="Font TikTok Keren untuk Bio & Caption"
        heroSubtitle="Ubah tulisan jadi font TikTok aesthetic untuk bio, caption, dan komentar. Banyak gaya Unicode siap copy paste, gratis."
        heroDefaultText="Bio TikTok Aesthetic"
      >
        <LandingContent
          heading="Font TikTok yang Bagus Itu yang Terbaca Sekilas"
          intro={["Di TikTok, bio dan caption dibaca dalam hitungan detik sambil menggulir. Font yang terlalu berornamen justru dilewati. Halaman ini membantu memilih gaya yang menonjol tetapi tetap terbaca sekilas: small caps rapi, serif bersih, atau huruf tebal untuk kata kunci.", "Strategi sederhana: gunakan satu gaya untuk seluruh bio, bukan campuran banyak font. Konsistensi membuat profil terlihat terurus, dan satu kata yang ditebalkan lebih efektif daripada seluruh kalimat yang dihias. Ketik bio Anda di generator dan uji keterbacaannya sebelum menyalin."]}
          useCases={[
            { title: "Bio Profil", desc: "Satu gaya konsisten untuk semua baris bio agar profil terlihat rapi dan profesional." },
            { title: "Caption Video", desc: "Tebalkan kata kunci di awal caption agar penonton langsung menangkap topik video." },
            { title: "Komentar", desc: "Gaya kecil atau miring untuk komentar yang ingin terlihat berbeda tanpa mengganggu." },
          ]}
          faqs={[
            { q: "Apakah font TikTok ini perlu aplikasi tambahan?", a: "Tidak. Hasil generator adalah karakter Unicode biasa, jadi cukup salin lalu tempel ke bio, caption, atau komentar TikTok tanpa memasang aplikasi apa pun." },
            { q: "Kenapa sebagian gaya terlihat kotak di ponsel teman?", a: "Tidak semua perangkat mendukung semua karakter Unicode. Jika muncul kotak, pilih gaya yang lebih umum seperti small caps atau huruf tebal yang dukungannya luas." },
            { q: "Apakah mengganti font bio melanggar aturan TikTok?", a: "Menggunakan karakter Unicode di bio adalah cara yang umum dipakai dan tidak mengubah fungsi akun. Tetap hindari teks yang menyesatkan atau meniru akun resmi." },
          ]}
          related={[
            { href: "/platform/tiktok", label: "Generator Font TikTok Lengkap", desc: "Halaman utama platform TikTok dengan panduan bio dan username." },
            { href: "/font-tiktok", label: "Font TikTok untuk Nama Profil", desc: "Fokus memilih gaya untuk nama tampilan dan username." },
            { href: "/bio-ig", label: "Font Bio IG Aesthetic", desc: "Gaya rapi untuk bio Instagram." },
            { href: "/blog/font-tiktok", label: "Panduan Font TikTok", desc: "Artikel lengkap cara memakai font aesthetic di TikTok." },
          ]}
        />
      </TikTokClientPage>
    </>
  );
}
