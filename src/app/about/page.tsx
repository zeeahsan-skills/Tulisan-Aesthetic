import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Sparkles, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Tentang Kami - Tulisan Aesthetic',
  description:
    'Tentang Tulisan Aesthetic — generator font Unicode gratis oleh Ahsan Malik. Konversi 100% lokal di browser; setiap gaya diuji agar bebas karakter rusak.',
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/about',
  },
  openGraph: {
    title: 'Tentang Kami - Tulisan Aesthetic',
    description:
      'Tentang Tulisan Aesthetic — generator font Unicode gratis oleh Ahsan Malik. Konversi 100% lokal di browser; setiap gaya diuji agar bebas karakter rusak.',
    url: 'https://www.tulisanaesthethic.site/about',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tentang Kami - Tulisan Aesthetic',
    description:
      'Tentang Tulisan Aesthetic — generator font Unicode gratis oleh Ahsan Malik. Konversi 100% lokal di browser; setiap gaya diuji agar bebas karakter rusak.',
  },
  robots: 'index, follow',
};

export default function AboutPage() {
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
        name: 'Tentang Kami',
        item: 'https://www.tulisanaesthethic.site/about',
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
              <Sparkles className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-flow animate-rise-in">
                Tentang Kami
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Mengenal Tulisan Aesthetic dan orang di baliknya.
              </p>
            </div>
          </div>

          <section className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
              1. Apa Itu Tulisan Aesthetic?
            </h2>
            <p>
              <strong>Tulisan Aesthetic</strong> adalah situs generator font Unicode gratis berbahasa Indonesia.
              Situs ini dibuat untuk membantu siapa pun mengubah teks biasa menjadi tulisan bergaya — seperti Small
              Caps, Gothic Fraktur, Bubble, Bold, dan ratusan simbol dekoratif — untuk bio media sosial, nickname
              game, nama grup, dan kebutuhan kreatif lainnya, tanpa perlu memasang aplikasi tambahan.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins pt-4 heading-gradient-soft">
              2. Siapa di Balik Situs Ini?
            </h2>
            <p>
              Tulisan Aesthetic dibuat dan dikelola oleh <strong>Ahsan Malik</strong>, seorang pengembang web dari
              Indonesia. Seluruh konten di situs ini — generator, koleksi simbol, dan artikel panduan — ditulis dan
              dirawat langsung oleh Ahsan Malik agar tetap akurat dan mudah dipahami oleh pengguna Indonesia, mulai
              dari kreator konten sampai pemain game esports.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins pt-4 heading-gradient-soft">
              3. Cara Kerja Generator
            </h2>
            <p>
              Generator kami bekerja dengan memetakan setiap huruf yang Anda ketik ke karakter Unicode yang
              setara secara visual. Seluruh proses konversi berjalan <strong>100% di browser perangkat Anda</strong>{' '}
              (client-side) — teks yang Anda masukkan tidak pernah diunggah, dikirim, atau disimpan di server mana
              pun. Anda cukup mengetik, memilih gaya, lalu menyalin hasilnya untuk ditempel di Instagram, TikTok,
              WhatsApp, atau game favorit Anda.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins pt-4 heading-gradient-soft">
              4. Cara Kami Menguji Setiap Gaya
            </h2>
            <p>
              Setiap gaya font dan simbol di situs ini diuji sebelum diterbitkan. Pengujian dilakukan dengan
              menjalankan teks contoh — mencakup huruf besar, huruf kecil, dan angka — ke seluruh gaya, lalu
              memeriksa hasilnya untuk memastikan tidak ada karakter yang rusak atau hilang (karakter pengganti
              U+FFFD / kotak kosong). Gaya yang menghasilkan karakter rusak tidak kami tampilkan, sehingga hasil
              salinan yang Anda terima adalah teks Unicode yang utuh dan siap pakai.
            </p>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins pt-4 heading-gradient-soft">
              5. Hubungi Kami
            </h2>
            <p>
              Punya pertanyaan, menemukan gaya yang tampil tidak sempurna, atau ingin mengusulkan fitur baru?
              Silakan hubungi kami melalui email di{' '}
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
