import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi - Tulisan Aesthetic',
  description:
    'Kebijakan privasi Tulisan Aesthetic: pemrosesan teks 100% lokal di browser, penggunaan cookie, iklan Google AdSense, Google Analytics, dan cara Anda mengontrol privasi.',
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/privacy',
  },
  openGraph: {
    title: 'Kebijakan Privasi - Tulisan Aesthetic',
    description:
      'Kebijakan privasi Tulisan Aesthetic: pemrosesan teks 100% lokal di browser, penggunaan cookie, iklan Google AdSense, Google Analytics, dan cara Anda mengontrol privasi.',
    url: 'https://www.tulisanaesthethic.site/privacy',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kebijakan Privasi - Tulisan Aesthetic',
    description:
      'Kebijakan privasi Tulisan Aesthetic: pemrosesan teks 100% lokal di browser, penggunaan cookie, iklan Google AdSense, Google Analytics, dan cara Anda mengontrol privasi.',
  },
  robots: 'index, follow',
};

export default function PrivacyPage() {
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
        name: 'Kebijakan Privasi',
        item: 'https://www.tulisanaesthethic.site/privacy',
      },
    ],
  };

  return (
    <div className="relative flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-pink-400 hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
        </Link>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-purple-900/30 rounded-3xl p-8 sm:p-12 shadow-xl space-y-8">
          <div className="flex items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
            <div className="p-3.5 rounded-2xl bg-purple-600/10 text-purple-600 dark:text-pink-400">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-flow animate-rise-in">
                Kebijakan Privasi
              </h1>
            </div>
          </div>

          <section className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
              1. Pengantar
            </h2>
            <p>
              Selamat datang di <strong>Tulisan Aesthetic</strong> (www.tulisanaesthethic.site). Kebijakan Privasi
              ini menjelaskan informasi apa saja yang terlibat saat Anda menggunakan generator font Unicode gratis
              kami, bagaimana cookie digunakan — termasuk oleh layanan iklan dan analitik pihak ketiga — serta
              pilihan yang Anda miliki untuk mengontrol privasi Anda.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins pt-4 heading-gradient-soft">
              2. Pengolahan Teks & Data Lokal
            </h2>
            <p>
              Semua konversi teks dan pengolahan font Unicode dilakukan secara langsung di peramban (browser)
              perangkat Anda secara client-side. Teks yang Anda masukkan <strong>TIDAK PERNAH</strong> dikirim,
              disimpan, atau diproses di server kami. Situs ini juga tidak menyediakan pendaftaran akun, sehingga
              kami tidak mengumpulkan nama, kata sandi, atau data profil Anda. Preferensi tampilan seperti tema
              gelap/terang dan pengaturan suara hanya disimpan di penyimpanan lokal (local storage) browser Anda
              sendiri.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins pt-4 heading-gradient-soft">
              3. Cookie yang Kami Gunakan
            </h2>
            <p>
              Cookie adalah berkas teks kecil yang disimpan browser di perangkat Anda. Situs ini menggunakan
              cookie untuk keperluan dasar, seperti mengingat preferensi tampilan Anda, serta cookie dari layanan
              pihak ketiga untuk analitik dan periklanan sebagaimana dijelaskan pada bagian 4 dan 5 di bawah. Anda
              dapat menghapus atau memblokir cookie kapan saja melalui pengaturan browser (lihat bagian 7).
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins pt-4 heading-gradient-soft">
              4. Iklan Google AdSense & Cookie Pihak Ketiga
            </h2>
            <p>
              Situs ini menampilkan iklan yang dikelola melalui Google AdSense. Google dan vendor pihak ketiga
              lainnya menggunakan cookie untuk menayangkan iklan berdasarkan kunjungan Anda sebelumnya ke situs
              ini dan/atau situs lain di internet.
            </p>
            <p>
              Penggunaan cookie iklan oleh Google memungkinkan Google dan mitranya menayangkan iklan kepada Anda
              berdasarkan kunjungan Anda ke situs ini dan/atau situs lain di internet (iklan yang dipersonalisasi).
            </p>
            <p>
              Anda dapat memilih untuk tidak menerima iklan yang dipersonalisasi dengan mengunjungi{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 dark:text-pink-400 font-semibold underline"
              >
                Setelan Iklan Google (adssettings.google.com)
              </a>
              . Anda juga dapat mempelajari cara vendor pihak ketiga menggunakan cookie untuk iklan berbasis minat
              dan cara menonaktifkannya melalui halaman aboutads.info.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins pt-4 heading-gradient-soft">
              5. Persetujuan (Consent) untuk Pengunjung EEA, Inggris & Swiss
            </h2>
            <p>
              Bagi pengunjung yang berada di Wilayah Ekonomi Eropa (EEA), Inggris Raya, dan Swiss, penggunaan
              cookie dan teknologi serupa untuk iklan yang dipersonalisasi dilakukan berdasarkan persetujuan
              (consent) Anda, sesuai ketentuan perlindungan data yang berlaku di wilayah tersebut. Anda dapat
              mengubah atau menarik persetujuan Anda kapan saja melalui pengaturan cookie yang tersedia di situs
              ini atau melalui Setelan Iklan Google sebagaimana dijelaskan pada bagian 4.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins pt-4 heading-gradient-soft">
              6. Analitik (Google Analytics)
            </h2>
            <p>
              Kami menggunakan Google Analytics untuk memahami statistik penggunaan situs secara agregat, seperti
              halaman yang paling sering dikunjungi, jenis perangkat, dan preferensi bahasa. Google Analytics
              menggunakan cookie untuk mengumpulkan informasi penggunaan tersebut. Data analitik ini kami gunakan
              semata-mata untuk meningkatkan kinerja dan kualitas konten platform, dan tidak kami gunakan untuk
              mengidentifikasi Anda secara pribadi.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins pt-4 heading-gradient-soft">
              7. Cara Menonaktifkan Cookie di Browser
            </h2>
            <p>
              Anda dapat mengontrol dan menonaktifkan cookie melalui pengaturan browser Anda. Umumnya, buka menu
              Pengaturan (Settings) pada browser, masuk ke bagian Privasi dan Keamanan (Privacy and Security), lalu
              pilih pengaturan Cookie untuk memblokir semua cookie, memblokir cookie pihak ketiga, atau menghapus
              cookie yang sudah tersimpan. Perlu diketahui bahwa menonaktifkan cookie dapat membuat sebagian
              preferensi tampilan situs tidak tersimpan dan iklan yang tampil menjadi kurang relevan bagi Anda.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins pt-4 heading-gradient-soft">
              8. Keamanan
            </h2>
            <p>
              Situs ini menggunakan protokol HTTPS terenkripsi untuk melindungi data yang berpindah antara browser
              Anda dan situs ini. Karena pengolahan teks berjalan sepenuhnya di perangkat Anda dan kami tidak
              menyimpan teks maupun data akun pengguna, risiko terhadap data pribadi Anda tetap rendah. Meski
              begitu, tidak ada metode transmisi melalui internet yang sepenuhnya bebas risiko, dan penggunaan
              cookie oleh pihak ketiga tunduk pada kebijakan privasi masing-masing penyedia layanan.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins pt-4 heading-gradient-soft">
              9. Hubungi Kami
            </h2>
            <p>
              Jika Anda memiliki pertanyaan seputar Kebijakan Privasi ini, silakan hubungi kami melalui email di{' '}
              <a
                href="mailto:infoahsan665@gmail.com"
                className="text-purple-600 dark:text-pink-400 font-semibold underline"
              >
                infoahsan665@gmail.com
              </a>{' '}
              atau melalui halaman{' '}
              <Link href="/contact" className="text-purple-600 dark:text-pink-400 font-semibold underline">
                Hubungi Kami
              </Link>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
