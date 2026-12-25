import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import TulisanKosongClientPage from '@/app/font/tulisan-kosong/TulisanKosongClientPage';

export const metadata: Metadata = {
  title: 'Teks Kosong - Buat Pesan & Nama Kosong Copy Paste',
  description:
    'Generator teks kosong untuk kirim pesan kosong di WhatsApp, nama kosong, dan komentar kosong. Pilih jumlah karakter, lalu salin dan tempel. Gratis tanpa aplikasi.',
  keywords: [
    'teks kosong',
    'txt kosong',
    'pesan kosong',
    'nama kosong',
    'teks kosong copy paste',
    'karakter kosong',
    'spasi kosong copy paste',
    'blank text generator',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/teks-kosong',
  },
  openGraph: {
    title: 'Teks Kosong - Buat Pesan & Nama Kosong Copy Paste',
    description:
      'Generator teks kosong untuk kirim pesan kosong di WhatsApp, nama kosong, dan komentar kosong. Pilih jumlah karakter, lalu salin dan tempel. Gratis tanpa aplikasi.',
    url: 'https://www.tulisanaesthethic.site/teks-kosong',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Teks Kosong - Buat Pesan & Nama Kosong Copy Paste',
    description:
      'Generator teks kosong untuk kirim pesan kosong di WhatsApp, nama kosong, dan komentar kosong. Pilih jumlah karakter, lalu salin dan tempel. Gratis tanpa aplikasi.',
  },
  robots: 'index, follow',
};

export default function TeksKosongPage() {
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
        name: 'Teks Kosong',
        item: 'https://www.tulisanaesthethic.site/teks-kosong',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TulisanKosongClientPage
        heroTitle="Teks Kosong Copy Paste"
        heroSubtitle="Generator teks kosong untuk pesan kosong WhatsApp, nama kosong, dan komentar kosong. Pilih jumlah karakter, salin, tempel."
        heroDefaultText=""
      >
        <LandingContent
          heading="Teks Kosong: Cara Kerja dan Batasnya"
          intro={["Teks kosong bukan spasi biasa. Ia memakai karakter Unicode yang terlihat kosong tetapi dihitung sebagai karakter oleh aplikasi, sehingga pesan yang tampak kosong tetap bisa terkirim dan nama yang tampak kosong tetap diterima formulir.", "Halaman ini fokus pada pemakaian yang paling sering dicari: pesan kosong, nama kosong, dan komentar kosong. Perlu diingat tiap aplikasi berbeda — sebagian menyaring karakter tertentu. Bila satu jenis karakter ditolak, coba jenis lain di generator di atas, dan gunakan secukupnya agar tidak dianggap spam."]}
          useCases={[
            { title: "Pesan Kosong", desc: "Kirim pesan yang tampak kosong untuk candaan atau penanda di chat." },
            { title: "Nama Kosong", desc: "Nickname tanpa huruf yang terlihat untuk game dan profil, bila aplikasi mengizinkannya." },
            { title: "Komentar Kosong", desc: "Komentar tanpa teks yang terlihat, dipakai hemat agar tidak mengganggu." },
          ]}
          related={[
            { href: "/font/tulisan-kosong", label: "Generator Tulisan Kosong", desc: "Panduan lengkap jenis karakter kosong dan kompatibilitasnya." },
            { href: "/whatsapp", label: "Font WhatsApp Keren", desc: "Gaya tulisan lain untuk chat dan status." },
            { href: "/free-fire", label: "Nama Free Fire Keren", desc: "Nickname FF dengan font dan simbol." },
            { href: "/simbol/ff", label: "Simbol FF Keren", desc: "Mahkota dan bingkai untuk nickname Free Fire." },
          ]}
        />
      </TulisanKosongClientPage>
    </>
  );
}
