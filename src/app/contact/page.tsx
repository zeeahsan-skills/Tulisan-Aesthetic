import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
  Mail,
  Send,
  ArrowLeft,
  User,
  Bug,
  Sparkles,
  Gamepad2,
  Briefcase,
  CheckCircle2,
} from 'lucide-react';
import { ContactFAQ } from '@/components/contact/ContactFAQ';

export const metadata: Metadata = {
  title: 'Hubungi Kami - Tulisan Aesthetic',
  description:
    'Hubungi Ahsan Malik, pengelola Tulisan Aesthetic, jika memiliki pertanyaan, kritik, atau saran pengembangan fitur generator teks aesthetic.',
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/contact',
  },
  openGraph: {
    title: 'Hubungi Kami - Tulisan Aesthetic',
    description:
      'Hubungi Ahsan Malik, pengelola Tulisan Aesthetic, jika memiliki pertanyaan, kritik, atau saran pengembangan fitur generator teks aesthetic.',
    url: 'https://www.tulisanaesthethic.site/contact',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hubungi Kami - Tulisan Aesthetic',
    description:
      'Hubungi Ahsan Malik, pengelola Tulisan Aesthetic, jika memiliki pertanyaan, kritik, atau saran pengembangan fitur generator teks aesthetic.',
  },
  robots: 'index, follow',
};

export default function ContactPage() {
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
        name: 'Hubungi Kami',
        item: 'https://www.tulisanaesthethic.site/contact',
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
          className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-pink-400 hover:underline mb-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
        </Link>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-purple-900/30 rounded-3xl p-8 sm:p-12 shadow-xl space-y-8">
          <div className="flex items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
            <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 text-white shadow-md">
              <Mail className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-flow animate-rise-in">
                Hubungi Kami
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Punya pertanyaan, masukan, atau saran fitur baru? Kirimkan langsung ke email saya.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
                Kontak Informasi
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Tulisan Aesthetic saya kelola sendiri, dan semua email yang masuk ke alamat di bawah
                ini saya baca sendiri. Sampaikan pertanyaan, laporan masalah, atau usulan Anda lewat
                email tersebut — tidak perlu melalui perantara apa pun.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                  <Mail className="w-5 h-5 text-purple-600 dark:text-pink-400 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-slate-400">Email Resmi</p>
                    <a
                      href="mailto:infoahsan665@gmail.com"
                      className="text-sm font-semibold text-purple-600 dark:text-pink-400 hover:text-purple-700 dark:hover:text-pink-300 underline decoration-purple-500/30 hover:decoration-purple-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
                    >
                      infoahsan665@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                  <User className="w-5 h-5 text-emerald-500 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-slate-400">Pengelola Situs</p>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Ahsan Malik — saya mengelola situs ini sendiri</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-poppins">
                Kirim Email Langsung
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Klik tombol di bawah ini untuk membuka aplikasi surel/email Anda dan mengirimkan pesan secara langsung.
              </p>
              <a
                href="mailto:infoahsan665@gmail.com"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-sm shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Email (infoahsan665@gmail.com)</span>
              </a>
            </div>
          </div>

          <section className="space-y-4 border-t border-slate-100 dark:border-slate-800 pt-8">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
              Alasan Menghubungi Saya
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Halaman ini adalah satu-satunya jalur kontak resmi Tulisan Aesthetic. Saya membaca
              sendiri setiap email yang masuk, dan sebagian besar pesan yang saya terima termasuk
              dalam empat kelompok berikut.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-2">
                <h3 className="flex items-center gap-2.5 text-sm font-bold text-slate-900 dark:text-white font-poppins">
                  <Bug className="w-5 h-5 text-purple-600 dark:text-pink-400 shrink-0" />
                  Laporkan Karakter Rusak
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Menemukan gaya yang tampil sebagai kotak kosong, tanda tanya di dalam kotak, atau
                  karakter yang hilang? Beri tahu saya nama gaya dan halaman tempat Anda
                  menemukannya, supaya bisa saya periksa dan perbaiki petanya.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-2">
                <h3 className="flex items-center gap-2.5 text-sm font-bold text-slate-900 dark:text-white font-poppins">
                  <Sparkles className="w-5 h-5 text-purple-600 dark:text-pink-400 shrink-0" />
                  Minta Gaya Font Baru
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Belum menemukan gaya tulisan yang Anda cari? Usulkan gaya font, variasi simbol,
                  atau dekorasi nama yang Anda butuhkan. Usulan yang masuk akan saya pertimbangkan
                  dan uji sebelum ditambahkan ke koleksi.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-2">
                <h3 className="flex items-center gap-2.5 text-sm font-bold text-slate-900 dark:text-white font-poppins">
                  <Gamepad2 className="w-5 h-5 text-purple-600 dark:text-pink-400 shrink-0" />
                  Tanya Cara Pakai di Game atau Aplikasi
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Bingung cara memakai hasil salinan sebagai nickname Free Fire, Mobile Legends,
                  PUBG Mobile, atau bio Instagram dan WhatsApp? Tanyakan lewat email, dan saya akan
                  jelaskan langkahnya sesuai aplikasi yang Anda pakai.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 space-y-2">
                <h3 className="flex items-center gap-2.5 text-sm font-bold text-slate-900 dark:text-white font-poppins">
                  <Briefcase className="w-5 h-5 text-purple-600 dark:text-pink-400 shrink-0" />
                  Kerja Sama dan Bisnis
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Untuk keperluan kerja sama, pertanyaan seputar konten, atau hal lain di luar
                  penggunaan alat, silakan kirim email dengan penjelasan singkat mengenai maksud
                  dan tujuan Anda menghubungi saya.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4 border-t border-slate-100 dark:border-slate-800 pt-8">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
              Informasi yang Perlu Disertakan
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Supaya saya bisa langsung memeriksa laporan atau menjawab pertanyaan Anda tanpa perlu
              bertanya balik, sertakan informasi berikut di dalam email Anda:
            </p>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" />
                <span>Perangkat yang Anda pakai (misalnya Android, iPhone, atau Windows) beserta versi aplikasinya bila tahu.</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" />
                <span>Nama aplikasi atau game tempat teks tersebut akan ditempel.</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" />
                <span>Nama gaya font atau simbol yang Anda maksud, persis seperti yang tertulis di situs.</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" />
                <span>Teks asli yang Anda ketik di generator sebelum menekan tombol salin.</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" />
                <span>Penjelasan singkat tentang hasil yang Anda lihat, atau tangkapan layar (screenshot) bila memungkinkan.</span>
              </li>
            </ul>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Semakin lengkap informasinya, semakin mudah bagi saya menemukan sumber masalahnya.
              Anda tidak perlu menulis panjang — poin-poin singkat pun sudah sangat membantu.
            </p>
          </section>

          <section className="border-t border-slate-100 dark:border-slate-800 pt-8">
            <ContactFAQ />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
