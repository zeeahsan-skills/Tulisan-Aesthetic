import type { Metadata } from 'next';
import { LandingContent } from '@/components/landing/LandingContent';
import WhatsAppClientPage from '@/app/platform/whatsapp/WhatsAppClientPage';

export const metadata: Metadata = {
  title: 'Font WhatsApp: Tulisan Tebal Miring Keren Copy Paste Gratis',
  description:
    'Buat font WhatsApp jadi tebal, miring, coret, dan monospace untuk chat, status, dan nama kontak. Ketik teks, pilih gaya, lalu copy paste gratis tanpa aplikasi.',
  keywords: [
    'font whatsapp',
    'font wa',
    'tulisan whatsapp keren',
    'huruf tebal whatsapp',
    'font whatsapp copy paste',
    'nama wa aesthetic',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font-whatsapp',
  },
  openGraph: {
    title: 'Font WhatsApp: Tulisan Tebal Miring Keren Copy Paste Gratis',
    description:
      'Buat font WhatsApp jadi tebal, miring, coret, dan monospace untuk chat, status, dan nama kontak. Ketik teks, pilih gaya, lalu copy paste gratis tanpa aplikasi.',
    url: 'https://www.tulisanaesthethic.site/font-whatsapp',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font WhatsApp: Tulisan Tebal Miring Keren Copy Paste Gratis',
    description:
      'Buat font WhatsApp jadi tebal, miring, coret, dan monospace untuk chat, status, dan nama kontak. Ketik teks, pilih gaya, lalu copy paste gratis tanpa aplikasi.',
  },
  robots: 'index, follow',
};

export default function FontWhatsAppLandingPage() {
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
        item: 'https://www.tulisanaesthethic.site/font-whatsapp',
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
        heroTitle="Font WhatsApp Tebal, Miring & Coret"
        heroSubtitle="Buat font WhatsApp jadi tebal, miring, coret, dan monospace untuk chat, status, dan nama kontak. Copy paste gratis."
        heroDefaultText="Teks Tebal WhatsApp"
      >
        <LandingContent
          heading="Tebal, Miring, Coret: Format yang Paling Sering Dipakai"
          intro={["Empat format yang paling berguna di WhatsApp adalah tebal untuk penekanan, miring untuk kutipan atau istilah, coret untuk harga lama atau candaan, dan monospace untuk kode atau nomor. Halaman ini fokus pada empat kebutuhan itu agar pesan Anda jelas strukturnya.", "Kunci pemakaian yang baik adalah hemat: tebalkan hanya kata yang memang penting. Pesan yang seluruhnya tebal justru sulit dibaca dan terasa berteriak. Ketik pesan di generator, pilih gaya formatnya, salin, lalu tempel ke chat atau status."]}
          useCases={[
            { title: "Pengumuman Grup", desc: "Judul tebal dan isi biasa membuat pengumuman mudah dipindai anggota grup." },
            { title: "Harga & Promo", desc: "Coret harga lama, tebalkan harga baru — struktur promo langsung terbaca." },
            { title: "Kode & Nomor", desc: "Monospace membuat kode OTP, nomor rekening, atau resi mudah disalin ulang dengan benar." },
          ]}
          faqs={[
            { q: "Bagaimana cara membuat tulisan tebal di WhatsApp tanpa generator?", a: "WhatsApp mendukung tanda bintang di awal dan akhir kata untuk tebal. Generator ini berguna bila Anda ingin gaya tebal Unicode yang tampil juga di status dan nama." },
            { q: "Apakah teks coret bisa dipakai di status?", a: "Bisa. Hasil salinan berupa karakter Unicode, jadi bisa ditempel ke status, chat, maupun info bio." },
            { q: "Apakah format ini aman untuk pesan bisnis?", a: "Aman selama dipakai hemat dan tetap sopan. Penekanan yang berlebihan bisa terasa memaksa bagi penerima." },
          ]}
          related={[
            { href: "/platform/whatsapp", label: "Generator WhatsApp Lengkap", desc: "Semua gaya font untuk chat, status, dan nama kontak." },
            { href: "/whatsapp", label: "Font WhatsApp Keren", desc: "Fokus pemakaian chat dan status sehari-hari." },
            { href: "/font/tebal", label: "Generator Tulisan Tebal", desc: "Semua variasi bold Unicode dalam satu halaman." },
            { href: "/teks-kosong", label: "Teks Kosong WhatsApp", desc: "Kirim pesan kosong atau buat nama kosong." },
          ]}
        />
      </WhatsAppClientPage>
    </>
  );
}
