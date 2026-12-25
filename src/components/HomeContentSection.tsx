import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Lightbulb, PenLine, Shapes } from 'lucide-react';

// Server-rendered, always-visible SEO content for the homepage:
// what tulisan aesthetic is, a per-category decision guide, ready-to-use
// examples, and readability tips. All text is present in the initial HTML.
export function HomeContentSection() {
  const categoryGuide = [
    {
      title: 'Tulisan Tebal (Bold) — Untuk Penekanan & Nama Profil',
      desc: 'Huruf tebal Unicode adalah pilihan paling aman dan paling mudah dibaca di semua perangkat. Gunakan untuk nama profil, judul bio, atau kata penting yang ingin Anda tonjolkan. Karena dukungan karakternya hampir universal, tulisan tebal jarang berubah menjadi kotak di HP lama, sehingga cocok sebagai gaya utama untuk akun profesional maupun personal.',
      sample: '𝗧𝘂𝗹𝗶𝘀𝗮𝗻 𝗧𝗲𝗯𝗮𝗹',
      link: '/font/tebal',
      linkLabel: 'Generator Tulisan Tebal',
    },
    {
      title: 'Tulisan Miring & Script — Untuk Bio yang Anggun',
      desc: 'Gaya miring kursif dan script meniru tulisan tangan kaligrafi yang halus dan elegan. Kategori ini favorit untuk bio Instagram bertema soft, kutipan (quotes), nama brand kecantikan, dan caption bernuansa feminin. Padukan dengan simbol bunga atau hati secukupnya agar kesan anggunnya tetap terasa tanpa membuat teks sulit dibaca.',
      sample: '𝒯𝓊𝓁𝒾𝓈𝒶𝓃 ℳ𝒾𝓇𝒾𝓃ℊ',
      link: '/font/miring-kursif',
      linkLabel: 'Generator Tulisan Miring',
    },
    {
      title: 'Small Caps — Untuk Tampilan Rapi & Minimalis',
      desc: 'Small caps mengubah huruf kecil menjadi huruf kapital berukuran mini, menghasilkan tampilan yang rapi, modern, dan minimalis. Gaya ini sangat populer untuk username TikTok, nama tampilan WhatsApp, dan bio bertema clean. Keunggulannya: tetap terbaca jelas meski ukurannya kecil, dan kompatibel di hampir semua aplikasi chat dan media sosial.',
      sample: 'ꜱᴍᴀʟʟ ᴄᴀᴘꜱ ᴀᴇꜱᴛʜᴇᴛɪᴄ',
      link: '/font/huruf-keren',
      linkLabel: 'Generator Huruf Keren',
    },
    {
      title: 'Tulisan Gothic (Fraktur) — Untuk Nickname Game',
      desc: 'Huruf gothic bergaya fraktur abad pertengahan memberi kesan dark, klasik, dan berani. Para gamer memilihnya untuk nickname clan Free Fire, PUBG, dan Mobile Legends karena terlihat intimidatif dan berbeda dari pemain lain. Gunakan untuk nama pendek agar tetap terbaca, dan hindari untuk kalimat panjang atau bio formal.',
      sample: '𝔗𝔲𝔩𝔦𝔰𝔞𝔫 𝔊𝔬𝔱𝔥𝔦𝔠',
      link: '/font/gothic-fraktur',
      linkLabel: 'Generator Tulisan Gothic',
    },
    {
      title: 'Bubble Text — Untuk Caption yang Cute & Ceria',
      desc: 'Bubble text membungkus setiap huruf dalam lingkaran, menciptakan kesan playful dan menggemaskan. Gaya ini cocok untuk highlight caption, penanda daftar, nama grup chat, dan konten bertema cute. Karena setiap karakter memakan tempat lebih besar, gunakan bubble text untuk kata atau frasa pendek saja, bukan untuk paragraf panjang.',
      sample: 'Ⓑⓤⓑⓑⓛⓔ Ⓣⓔⓧⓣ',
      link: '/font/gelembung',
      linkLabel: 'Generator Bubble Text',
    },
    {
      title: 'Glitch & Zalgo — Untuk Efek Horor & Viral',
      desc: 'Glitch text menambahkan garis coret dan distorsi pada huruf, sedangkan Zalgo menumpuk tanda diakritik hingga teks terlihat rusak dan menyeramkan. Keduanya populer untuk nama profil bertema horor, konten viral, dan lelucon di kolom komentar. Gunakan secukupnya karena sebagian platform dan game membatasi jumlah simbol bertumpuk.',
      sample: 'G̷l̷i̷t̷c̷h̷ ̷T̷e̷x̷t̷',
      link: '/font/glitch',
      linkLabel: 'Generator Glitch Text',
    },
  ];

  const examples = [
    {
      title: 'Bio Instagram',
      note: 'Kombinasi small caps dan script untuk bio yang rapi dan berkesan.',
      lines: ['ꜱʟᴏᴡ ʟɪᴠɪɴɢ & ᴄᴏꜰꜰᴇᴇ ☕', '𝒅𝒂𝒊𝒍𝒚 𝒔𝒕𝒐𝒓𝒊𝒆𝒔 𝒇𝒓𝒐𝒎 𝑱𝒂𝒌𝒂𝒓𝒕𝒂 ✧'],
    },
    {
      title: 'Caption TikTok',
      note: 'Huruf tebal untuk kalimat pembuka agar penonton berhenti scroll.',
      lines: ['𝗣𝗢𝗩: 𝗸𝗮𝗺𝘂 𝗯𝗮𝗿𝘂 𝘁𝗮𝗵𝘂 𝘁𝗿𝗶𝗸 𝗶𝗻𝗶 😱', 'Ⓢⓐⓥⓔ ⓑⓤⓐⓣ ⓝⓐⓝⓣⓘ!'],
    },
    {
      title: 'Status & Nama WhatsApp',
      note: 'Gaya yang stabil di semua HP untuk info profil dan nama grup.',
      lines: ['𝗢𝗻𝗹𝗶𝗻𝗲 — 𝘀𝗹𝗼𝘄 𝗿𝗲𝘀𝗽𝗼𝗻 🙏', 'ꜱᴇᴍᴀɴɢᴀᴛ ʙᴇʟᴀᴊᴀʀ ʜᴀʀɪ ɪɴɪ ✦'],
    },
    {
      title: 'Nickname Game',
      note: 'Gothic dan dekorasi sayap untuk nickname FF, ML, dan PUBG.',
      lines: ['꧁༺ 𝔖𝔥𝔞𝔡𝔬𝔴𝔛 ༻꧂', '★彡[ᴅᴀʀᴋʟᴏʀᴅ]彡★'],
    },
  ];

  const tips = [
    {
      title: 'Utamakan Keterbacaan',
      desc: 'Tujuan tulisan aesthetic adalah mempercantik teks, bukan menyulitkannya. Jika sebuah gaya membuat nama atau bio Anda sulit dibaca dalam sekali lihat, beralihlah ke gaya yang lebih sederhana seperti bold atau small caps, terutama untuk nama profil dan informasi penting.',
    },
    {
      title: 'Jangan Campur Terlalu Banyak Gaya',
      desc: 'Satu bio cukup memakai maksimal dua gaya font. Mencampur lima gaya sekaligus membuat tampilan berantakan dan terkesan spam. Pilih satu gaya utama untuk nama, dan satu gaya pendukung untuk baris bio berikutnya agar hierarki teks tetap jelas.',
    },
    {
      title: 'Pilih Gaya dengan Dukungan Terluas',
      desc: 'Tidak semua HP mendukung blok Unicode terbaru. Untuk teks yang akan dilihat banyak orang — misalnya nama toko online atau grup WhatsApp keluarga — gunakan gaya populer seperti Bold Sans, Small Caps, atau Monospace yang umumnya tampil stabil di Android dan iPhone.',
    },
    {
      title: 'Sesuaikan dengan Batas Karakter Platform',
      desc: 'Bio Instagram dibatasi 150 karakter dan sebagian game membatasi nickname hanya 12–16 karakter. Karakter dekoratif seperti border sayap ikut terhitung, jadi buat versi pendek khusus untuk game dan versi lebih bebas untuk media sosial.',
    },
  ];

  return (
    <section id="panduan-font-aesthetic" className="py-12 sm:py-20 bg-white dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* Apa Itu Tulisan Aesthetic */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <span className="px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400 inline-flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5" />
              Mengenal Tulisan Aesthetic
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins tracking-tight leading-tight heading-gradient-soft">
              Apa Itu Tulisan Aesthetic dan Font Aesthetic?
            </h2>
          </div>
          <div className="mt-6 space-y-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              <strong className="text-slate-900 dark:text-white">Tulisan aesthetic</strong> adalah gaya teks yang
              menggunakan karakter Unicode khusus untuk membuat huruf biasa terlihat lebih menarik, unik, dan
              estetik — tanpa perlu mengunduh atau memasang font tambahan. Berbeda dengan font biasa,{' '}
              <strong className="text-slate-900 dark:text-white">font aesthetic</strong> bekerja dengan mengganti
              setiap huruf menjadi karakter Unicode yang bentuknya mirip tetapi bergaya, seperti huruf tebal (bold),
              huruf sambung (script), small caps, bubble, hingga gothic. Karena hasilnya adalah teks asli, tulisan
              ini bisa langsung disalin dan ditempel (copy paste) ke hampir semua aplikasi.
            </p>
            <p>
              Di Indonesia, <strong className="text-slate-900 dark:text-white">generator teks aesthetic</strong>{' '}
              banyak digunakan untuk mempercantik bio Instagram, nama profil TikTok, status WhatsApp, sampai
              nickname game seperti Free Fire dan Mobile Legends. Cukup{' '}
              <strong className="text-slate-900 dark:text-white">ubah font aesthetic</strong> dalam hitungan detik,
              profil yang tadinya biasa saja berubah menjadi{' '}
              <strong className="text-slate-900 dark:text-white">tulisan font keren</strong> yang menonjol dan mudah
              diingat. Inilah alasan tulisan keren terus populer di kalangan kreator konten, gamer, dan pengguna
              media sosial yang ingin tampil beda.
            </p>
          </div>
        </div>

        {/* Panduan Memilih Kategori Font */}
        <div>
          <div className="text-center max-w-3xl mx-auto">
            <span className="px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400 inline-flex items-center gap-2">
              <Shapes className="w-3.5 h-3.5" />
              Panduan Kategori Font
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins tracking-tight leading-tight heading-gradient-soft">
              Panduan Memilih Font Aesthetic Sesuai Kebutuhan
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Setiap gaya tulisan punya karakter dan kegunaan yang berbeda. Berikut panduan singkat memilih
              kategori font aesthetic yang paling sesuai dengan tujuan Anda, lengkap dengan contoh hasil dan
              tautan ke generator khususnya.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryGuide.map((cat) => (
              <div
                key={cat.title}
                className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-purple-900/30 flex flex-col justify-between card-hover-lift"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-poppins leading-snug">
                    {cat.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{cat.desc}</p>
                </div>
                <div className="mt-4">
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 font-mono text-sm text-purple-700 dark:text-pink-300 truncate">
                    {cat.sample}
                  </div>
                  <Link
                    href={cat.link}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-purple-600 dark:text-pink-400 hover:underline"
                  >
                    {cat.linkLabel} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contoh Siap Pakai */}
        <div>
          <div className="text-center max-w-3xl mx-auto">
            <span className="px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-pink-400 inline-flex items-center gap-2">
              <PenLine className="w-3.5 h-3.5" />
              Contoh Siap Pakai
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins tracking-tight leading-tight heading-gradient-soft">
              Contoh Tulisan Aesthetic Siap Pakai untuk Bio &amp; Nickname
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Butuh inspirasi cepat? Berikut contoh nyata hasil generator teks aesthetic yang bisa langsung Anda
              tiru polanya — ganti teksnya dengan nama atau kalimat Anda sendiri pada generator di bagian atas
              halaman ini.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            {examples.map((ex) => (
              <div
                key={ex.title}
                className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-purple-900/30"
              >
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-poppins">{ex.title}</h3>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{ex.note}</p>
                <div className="mt-4 space-y-2">
                  {ex.lines.map((line) => (
                    <div
                      key={line}
                      className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 text-sm sm:text-base text-slate-900 dark:text-white font-medium truncate"
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tips Keterbacaan */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center">
            <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-2">
              <Lightbulb className="w-3.5 h-3.5" />
              Tips dari Pengalaman
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-poppins tracking-tight leading-tight heading-gradient-soft">
              Tips Membuat Tulisan Font Keren yang Tetap Mudah Dibaca
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
            {tips.map((tip, idx) => (
              <div
                key={tip.title}
                className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-purple-900/30"
              >
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-poppins flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-purple-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  {tip.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-poppins heading-gradient-soft">
              Generator Font Paling Sering Dicari
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Mulai dari halaman yang paling banyak dipakai pengunjung: font untuk WhatsApp dan TikTok,
              serta gaya klasik vintage dan classic yang rapi untuk bio dan caption.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { href: '/platform/whatsapp', label: 'Font WhatsApp Keren — Tebal, Miring & Monospace', desc: 'Untuk chat, status, nama profil, dan info WhatsApp.' },
                { href: '/platform/tiktok', label: 'Font TikTok Aesthetic — Bio & Caption Keren', desc: 'Untuk nama tampilan, bio, caption, dan komentar TikTok.' },
                { href: '/font/vintage', label: 'Font Vintage Klasik — Huruf Mesin Ketik', desc: 'Gaya serif lama dan Victorian untuk kutipan bernuansa nostalgia.' },
                { href: '/classic', label: 'Tulisan Classic — Font Klasik Elegan', desc: 'Huruf klasik yang rapi dan mudah dibaca untuk nama dan bio.' },
                { href: '/tiktok', label: 'Font TikTok Keren — Bio & Caption', desc: 'Gaya aesthetic yang terbaca sekilas untuk profil TikTok.' },
                { href: '/whatsapp', label: 'Font WhatsApp Keren — Chat & Status', desc: 'Tulisan tebal, miring, dan gaya unik untuk WhatsApp.' },
                { href: '/bio-ig', label: 'Font Bio IG Aesthetic', desc: 'Bio Instagram rapi dengan satu gaya fokus yang menonjol.' },
                { href: '/penghitung-kata', label: 'Penghitung Kata Online', desc: 'Hitung kata dan karakter untuk caption, bio, dan tugas.' },
                { href: '/copas-font', label: 'Copas Font Online', desc: 'Copy paste font aesthetic serbaguna untuk semua platform.' },
              ].map((item) => (
                <Link key={item.href} href={item.href} className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-purple-900/30 hover:border-purple-500/50 transition-all group">
                  <span className="text-base font-bold text-slate-900 dark:text-white font-poppins group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{item.label}</span>
                  <span className="mt-1 block text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
