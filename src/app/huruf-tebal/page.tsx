import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import FontTebalClientPage from '@/app/font/tebal/FontTebalClientPage';

export const metadata: Metadata = {
  title: 'Huruf Tebal - Generator Tulisan Bold Copy Paste',
  description:
    'Ubah teks biasa jadi huruf tebal (bold) untuk bio, caption, dan chat. Generator tulisan tebal Unicode siap copy paste, gratis dan tanpa aplikasi.',
  keywords: [
    'huruf tebal',
    'tulisan tebal',
    'font tebal',
    'huruf bold',
    'tulisan bold copy paste',
    'font huruf tebal',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/huruf-tebal',
  },
  openGraph: {
    title: 'Huruf Tebal - Generator Tulisan Bold Copy Paste',
    description:
      'Ubah teks biasa jadi huruf tebal (bold) untuk bio, caption, dan chat. Generator tulisan tebal Unicode siap copy paste, gratis dan tanpa aplikasi.',
    url: 'https://www.tulisanaesthethic.site/huruf-tebal',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Huruf Tebal - Generator Tulisan Bold Copy Paste',
    description:
      'Ubah teks biasa jadi huruf tebal (bold) untuk bio, caption, dan chat. Generator tulisan tebal Unicode siap copy paste, gratis dan tanpa aplikasi.',
  },
  robots: 'index, follow',
};

export default function HurufTebalPage() {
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
        name: 'Huruf Tebal',
        item: 'https://www.tulisanaesthethic.site/huruf-tebal',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <FontTebalClientPage
        heroTitle="Huruf Tebal Bold Copy Paste"
        heroSubtitle="Ubah teks biasa jadi huruf tebal untuk bio, caption, dan chat. Generator tulisan tebal Unicode siap copy paste, gratis."
        heroDefaultText="Huruf Tebal"
      >
        <LandingContent
          heading="Huruf Tebal untuk Penekanan yang Tepat"
          intro={["Huruf tebal adalah alat penekanan paling sederhana: kata yang ditebalkan langsung tertangkap mata sebelum kalimat lain dibaca. Halaman ini fokus pada pemakaian praktisnya — judul kecil, kata kunci, dan nama — bukan menghias seluruh teks.", "Ada beberapa keluarga bold Unicode: sans tebal yang modern, serif tebal yang formal, dan tebal miring untuk penekanan ganda. Pilih satu keluarga dan pakai konsisten agar teks terlihat disengaja, bukan acak."]}
          useCases={[
            { title: "Judul & Kata Kunci", desc: "Satu frasa tebal di awal teks membantu pembaca memindai isi dengan cepat." },
            { title: "Nama Tampilan", desc: "Nama dengan huruf tebal terlihat tegas di daftar kontak dan komentar." },
            { title: "Harga & Info Penting", desc: "Angka dan info kunci yang ditebalkan mengurangi salah baca." },
          ]}
          related={[
            { href: "/font/tebal", label: "Generator Tulisan Tebal", desc: "Semua variasi bold Unicode dan cara pakainya." },
            { href: "/font-whatsapp", label: "Font WhatsApp Tebal Miring", desc: "Format chat dan status WhatsApp yang rapi." },
            { href: "/font/huruf-keren", label: "Huruf Keren Aesthetic", desc: "Gaya huruf lain untuk bio dan caption." },
            { href: "/font/miring-kursif", label: "Font Miring & Kursif", desc: "Pasangan klasik untuk penekanan yang elegan." },
          ]}
        />
      </FontTebalClientPage>
    </>
  );
}
