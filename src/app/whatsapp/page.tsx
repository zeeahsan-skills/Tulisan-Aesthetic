import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import WhatsAppClientPage from '@/app/platform/whatsapp/WhatsAppClientPage';

export const metadata: Metadata = {
  title: 'Font WhatsApp Keren - Tulisan Tebal Miring Copy Paste',
  description:
    'Buat tulisan WhatsApp jadi tebal, miring, coret, dan monospace untuk chat dan status. Langsung copy paste tanpa aplikasi, gratis untuk semua pengguna.',
  keywords: [
    'font whatsapp',
    'tulisan whatsapp',
    'font wa keren',
    'huruf tebal whatsapp',
    'font whatsapp copy paste',
    'tulisan miring whatsapp',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/whatsapp',
  },
  openGraph: {
    title: 'Font WhatsApp Keren - Tulisan Tebal Miring Copy Paste',
    description:
      'Buat tulisan WhatsApp jadi tebal, miring, coret, dan monospace untuk chat dan status. Langsung copy paste tanpa aplikasi, gratis untuk semua pengguna.',
    url: 'https://www.tulisanaesthethic.site/whatsapp',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font WhatsApp Keren - Tulisan Tebal Miring Copy Paste',
    description:
      'Buat tulisan WhatsApp jadi tebal, miring, coret, dan monospace untuk chat dan status. Langsung copy paste tanpa aplikasi, gratis untuk semua pengguna.',
  },
  robots: 'index, follow',
};

export default function WhatsAppLandingPage() {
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
        name: 'Font WhatsApp',
        item: 'https://www.tulisanaesthethic.site/whatsapp',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <WhatsAppClientPage
        heroTitle="Font WhatsApp Keren untuk Chat & Status"
        heroSubtitle="Buat tulisan WhatsApp jadi tebal, miring, coret, dan monospace untuk chat dan status. Langsung copy paste, gratis."
        heroDefaultText="Status WhatsApp Keren"
      >
        <LandingContent
          heading="Font WhatsApp untuk Chat dan Status Sehari-hari"
          intro={["WhatsApp sebenarnya punya format bawaan — tebal dengan tanda bintang, miring dengan garis bawah — tetapi gaya Unicode dari generator ini memberi pilihan yang tidak tersedia bawaan: huruf kecil, serif klasik, gelembung, dan banyak lagi untuk status dan nama kontak.", "Halaman ini untuk pemakaian sehari-hari: status yang ingin terlihat beda, nama kontak yang rapi, dan pesan penting yang perlu penekanan. Karena hasil salinan adalah teks biasa, penerima tidak perlu memasang apa pun untuk membacanya."]}
          useCases={[
            { title: "Status WhatsApp", desc: "Satu baris status dengan font aesthetic lebih menarik daripada teks polos." },
            { title: "Nama Kontak & Info Bio", desc: "Nama tampilan dengan gaya rapi membuat profil terlihat terurus." },
            { title: "Pesan Penting", desc: "Tebalkan kata kunci agar pengumuman di grup tidak tenggelam di antara chat lain." },
          ]}
          faqs={[
            { q: "Apakah penerima perlu aplikasi untuk membaca font ini?", a: "Tidak. Hasilnya karakter Unicode yang tampil sebagai teks biasa di WhatsApp penerima, tanpa aplikasi tambahan." },
            { q: "Apa bedanya dengan format tebal bawaan WhatsApp?", a: "Format bawaan hanya tebal, miring, coret, dan monospace. Generator ini menambah puluhan gaya huruf Unicode lain untuk status dan nama." },
            { q: "Kenapa font tidak tampil di WhatsApp lama?", a: "Perangkat atau versi WhatsApp yang sangat lama mungkin belum mendukung sebagian karakter. Pilih gaya umum seperti huruf tebal atau small caps bila itu terjadi." },
          ]}
          related={[
            { href: "/platform/whatsapp", label: "Generator WhatsApp Utama", desc: "Panduan lengkap format teks, status, dan nama WhatsApp." },
            { href: "/font-whatsapp", label: "Font WhatsApp Tebal Miring", desc: "Fokus format tebal, miring, coret, dan monospace." },
            { href: "/huruf-tebal", label: "Huruf Tebal Copy Paste", desc: "Penekanan kata dengan huruf bold Unicode." },
            { href: "/blog/font-whatsapp", label: "Panduan Font WhatsApp", desc: "Artikel cara memformat teks WhatsApp tanpa aplikasi." },
          ]}
        />
      </WhatsAppClientPage>
    </>
  );
}
