/**
 * Static search index for the site-wide autocomplete search.
 *
 * Every entry maps to a REAL published route (see src/app/sitemap.ts).
 * Titles are taken from each page's own metadata. Keywords/aliases are
 * Indonesian search terms and common variants a visitor might type.
 *
 * Excluded on purpose: /privacy, /terms, /disclaimer (legal, noindex)
 * and /contact (utility page, not searchable content).
 */

export type SearchCategory =
  | 'Generator'
  | 'Font'
  | 'Platform'
  | 'Game'
  | 'Simbol'
  | 'Alat'
  | 'Blog'
  | 'Info';

export interface SearchIndexEntry {
  /** Display title (from the page's real metadata/H1). */
  title: string;
  /** Internal path, e.g. "/font/tebal". */
  url: string;
  category: SearchCategory;
  /** Extra match terms: aliases, Indonesian terms, spelling variants. */
  keywords: string[];
}

export const SEARCH_INDEX: SearchIndexEntry[] = [
  // ---------------------------------------------------------------- Font hub
  {
    title: 'Ubah Font Aesthetic — Semua Gaya Font',
    url: '/font',
    category: 'Font',
    keywords: ['font', 'semua font', 'daftar font', 'ubah font', 'gaya font', 'font aesthetic'],
  },
  {
    title: 'Huruf Keren & Huruf Cantik',
    url: '/font/huruf-keren',
    category: 'Font',
    keywords: ['huruf keren', 'huruf cantik', 'font keren', 'tulisan keren', 'huruf', 'font'],
  },
  {
    title: 'Font Tebal (Bold)',
    url: '/font/tebal',
    category: 'Font',
    keywords: ['font tebal', 'tebal', 'bold', 'teks tebal', 'tulisan tebal', 'huruf tebal'],
  },
  {
    title: 'Font Miring & Kursif',
    url: '/font/miring-kursif',
    category: 'Font',
    keywords: ['font miring', 'miring', 'italic', 'kursif', 'tulisan sambung', 'huruf miring'],
  },
  {
    title: 'Bubble Font (Gelembung)',
    url: '/font/gelembung',
    category: 'Font',
    keywords: ['gelembung', 'bubble', 'font bulat', 'bubble font', 'huruf gelembung'],
  },
  {
    title: 'Font Gothic Fraktur',
    url: '/font/gothic-fraktur',
    category: 'Font',
    keywords: ['gothic', 'fraktur', 'blackletter', 'font gothic', 'huruf gothic'],
  },
  {
    title: 'Tiny Text — Font Kecil',
    url: '/font/tiny',
    category: 'Font',
    keywords: ['tiny', 'font kecil', 'huruf kecil', 'small caps', 'teks kecil', 'tiny text'],
  },
  {
    title: 'Generator Angka Keren',
    url: '/font/angka',
    category: 'Font',
    keywords: ['angka', 'angka keren', 'nomor', 'numbers', 'font angka', 'huruf angka'],
  },
  {
    title: 'Font Berkilau',
    url: '/font/berkilau',
    category: 'Font',
    keywords: ['berkilau', 'sparkle', 'glitter', 'bintang', 'cahaya', 'font berkilau'],
  },
  {
    title: 'Sparkly Font',
    url: '/font/sparkly',
    category: 'Font',
    keywords: ['sparkly', 'berkilau', 'glitter', 'sparkly font', 'huruf berkilau'],
  },
  {
    title: 'Font Garis (Coret)',
    url: '/font/garis',
    category: 'Font',
    keywords: ['garis', 'coret', 'strikethrough', 'tulisan coret', 'font coret'],
  },
  {
    title: 'Font Glitch & Zalgo',
    url: '/font/glitch',
    category: 'Font',
    keywords: ['glitch', 'zalgo', 'distorted', 'font rusak', 'tulisan glitch'],
  },
  {
    title: 'Font Kotak (Square)',
    url: '/font/kotak',
    category: 'Font',
    keywords: ['kotak', 'square', 'font persegi', 'huruf kotak'],
  },
  {
    title: 'Font Terbalik (Upside Down)',
    url: '/font/memutar',
    category: 'Font',
    keywords: ['terbalik', 'upside down', 'memutar', 'font balik', 'tulisan terbalik'],
  },
  {
    title: 'Font Horor (Seram)',
    url: '/font/menakutkan',
    category: 'Font',
    keywords: ['horor', 'seram', 'menakutkan', 'scary', 'font horor', 'hantu'],
  },
  {
    title: 'Nama Keren Generator',
    url: '/font/nama-keren',
    category: 'Font',
    keywords: ['nama keren', 'stylish name', 'nama aesthetic', 'generator nama', 'nama'],
  },
  {
    title: 'Font Terhubung (Cursive)',
    url: '/font/terhubung',
    category: 'Font',
    keywords: ['terhubung', 'cursive', 'tulisan sambung', 'sambung', 'font sambung'],
  },
  {
    title: 'Font Random',
    url: '/font/random',
    category: 'Font',
    keywords: ['random', 'acak', 'mix styles', 'font acak', 'campur'],
  },
  {
    title: 'Font Vintage (Retro)',
    url: '/font/vintage',
    category: 'Font',
    keywords: ['vintage', 'retro', 'typewriter', 'jadul', 'font retro'],
  },
  {
    title: 'Tulisan Kosong (Blank Text)',
    url: '/font/tulisan-kosong',
    category: 'Font',
    keywords: ['tulisan kosong', 'teks kosong', 'blank text', 'chat kosong', 'teks tak terlihat', 'kosong'],
  },
  {
    title: 'Tulisan Arab Aesthetic',
    url: '/font/arab-aesthetic',
    category: 'Font',
    keywords: ['arab', 'kaligrafi', 'arabic', 'tulisan arab', 'huruf arab', 'font arab'],
  },

  // ------------------------------------------------------------ Platform hub
  {
    title: 'Font per Platform — IG, TikTok, WA & Discord',
    url: '/platform',
    category: 'Platform',
    keywords: ['platform', 'sosmed', 'media sosial', 'semua platform', 'font platform'],
  },
  {
    title: 'Font Instagram',
    url: '/platform/instagram',
    category: 'Platform',
    keywords: ['instagram', 'ig', 'insta', 'bio ig', 'caption ig', 'font ig'],
  },
  {
    title: 'Font TikTok',
    url: '/platform/tiktok',
    category: 'Platform',
    keywords: ['tiktok', 'tt', 'fyp', 'caption tiktok', 'font tiktok', 'bio tiktok'],
  },
  {
    title: 'Font WhatsApp',
    url: '/platform/whatsapp',
    category: 'Platform',
    keywords: ['whatsapp', 'wa', 'chat wa', 'font wa', 'teks wa'],
  },
  {
    title: 'Font Facebook',
    url: '/platform/facebook',
    category: 'Platform',
    keywords: ['facebook', 'fb', 'font fb', 'tulisan fb'],
  },
  {
    title: 'Font Discord',
    url: '/platform/discord',
    category: 'Platform',
    keywords: ['discord', 'dc', 'font discord', 'nickname discord'],
  },
  {
    title: 'Font Twitter / X',
    url: '/platform/twitter-x',
    category: 'Platform',
    keywords: ['twitter', 'x', 'tweet', 'font twitter', 'font x'],
  },

  // ---------------------------------------------------------------- Game hub
  {
    title: 'Nickname Game Aesthetic',
    url: '/game',
    category: 'Game',
    keywords: ['game', 'nickname game', 'nama game', 'gaming', 'nickname', 'nama keren game'],
  },
  {
    title: 'Nama FF Keren — Free Fire',
    url: '/free-fire',
    category: 'Game',
    keywords: ['free fire', 'ff', 'nama ff', 'nickname ff', 'garena', 'nama free fire'],
  },
  {
    title: 'Nama PUBG Mobile Keren',
    url: '/pubg-mobile',
    category: 'Game',
    keywords: ['pubg', 'pubgm', 'pubg mobile', 'nama pubg', 'nickname pubg'],
  },
  {
    title: 'Nickname ML — Mobile Legends',
    url: '/mobile-legends',
    category: 'Game',
    keywords: ['mobile legends', 'ml', 'mlbb', 'nama ml', 'squad ml', 'nickname ml'],
  },
  {
    title: 'Roblox Username Generator',
    url: '/roblox',
    category: 'Game',
    keywords: ['roblox', 'username roblox', 'nama roblox', 'display name roblox'],
  },
  {
    title: 'Nickname COD Mobile (CODM)',
    url: '/cod-mobile',
    category: 'Game',
    keywords: ['cod mobile', 'codm', 'call of duty', 'nama codm', 'nickname cod'],
  },
  {
    title: 'Valorant Nickname Generator',
    url: '/valorant',
    category: 'Game',
    keywords: ['valorant', 'valo', 'riot id', 'nama valorant', 'nickname valorant'],
  },

  // --------------------------------------------------------------- Simbol hub
  {
    title: 'Simbol Keren Aesthetic',
    url: '/simbol',
    category: 'Simbol',
    keywords: ['simbol', 'symbols', 'simbol keren', 'copy paste simbol', 'semua simbol'],
  },
  {
    title: 'Simbol Bintang',
    url: '/simbol/bintang',
    category: 'Simbol',
    keywords: ['bintang', 'star', 'simbol bintang', 'bintang aesthetic'],
  },
  {
    title: 'Simbol Hati',
    url: '/simbol/hati',
    category: 'Simbol',
    keywords: ['hati', 'love', 'heart', 'simbol hati', 'simbol love'],
  },
  {
    title: 'Simbol Bunga',
    url: '/simbol/bunga',
    category: 'Simbol',
    keywords: ['bunga', 'flower', 'simbol bunga', 'bunga aesthetic'],
  },
  {
    title: 'Simbol Panah',
    url: '/simbol/panah',
    category: 'Simbol',
    keywords: ['panah', 'arrow', 'simbol panah', 'arah'],
  },
  {
    title: 'Koleksi Emoji Aesthetic',
    url: '/simbol/emoji',
    category: 'Simbol',
    keywords: ['emoji', 'emoticon', 'koleksi emoji', 'emoji aesthetic'],
  },
  {
    title: 'Simbol Mahkota',
    url: '/simbol/mahkota',
    category: 'Simbol',
    keywords: ['mahkota', 'crown', 'raja', 'simbol mahkota', 'mahkota aesthetic'],
  },
  {
    title: 'Kaomoji Jepang',
    url: '/simbol/kaomoji',
    category: 'Simbol',
    keywords: ['kaomoji', 'text faces', 'emot jepang', 'kawaii', 'wajah teks'],
  },
  {
    title: 'Simbol FF Keren',
    url: '/simbol/ff',
    category: 'Simbol',
    keywords: ['simbol ff', 'free fire', 'nickname ff', 'simbol free fire', 'simbol nickname'],
  },

  // -------------------------------------------------------------------- Alat
  {
    title: 'Copas Font Online',
    url: '/copas-font',
    category: 'Alat',
    keywords: ['copas', 'copy paste font', 'salin font', 'font online', 'copy paste'],
  },
  {
    title: 'Penghitung Kata Online',
    url: '/penghitung-kata',
    category: 'Alat',
    keywords: ['penghitung kata', 'hitung kata', 'word counter', 'hitung karakter', 'jumlah kata', 'hitung huruf'],
  },

  // -------------------------------------------------------------------- Blog
  {
    title: 'Blog Tulisan Aesthetic',
    url: '/blog',
    category: 'Blog',
    keywords: ['blog', 'artikel', 'panduan', 'tips', 'tutorial'],
  },
  {
    title: 'Apa itu Unicode? Panduan Lengkap Font Aesthetic',
    url: '/blog/apa-itu-unicode',
    category: 'Blog',
    keywords: ['unicode', 'apa itu unicode', 'panduan unicode'],
  },
  {
    title: 'Cara Membuat Nama Keren Aesthetic untuk Game & Sosmed',
    url: '/blog/cara-membuat-nama-keren',
    category: 'Blog',
    keywords: ['nama keren', 'cara membuat nama', 'nickname', 'nama game', 'nama sosmed'],
  },
  {
    title: 'Font Instagram: Panduan Lengkap Tulisan Aesthetic',
    url: '/blog/font-instagram',
    category: 'Blog',
    keywords: ['font instagram', 'instagram', 'ig', 'panduan ig', 'bio instagram'],
  },
  {
    title: 'Font TikTok Aesthetic — Generator Tulisan FYP',
    url: '/blog/font-tiktok',
    category: 'Blog',
    keywords: ['font tiktok', 'tiktok', 'fyp', 'caption tiktok'],
  },
  {
    title: 'Font WhatsApp Aesthetic — Teks Tebal & Miring',
    url: '/blog/font-whatsapp',
    category: 'Blog',
    keywords: ['font whatsapp', 'whatsapp', 'wa', 'teks tebal wa'],
  },
  {
    title: 'Rahasia Font Miring & Tebal WhatsApp Tanpa Aplikasi',
    url: '/blog/rahasia-font-miring-tebal-whatsapp-tanpa-aplikasi',
    category: 'Blog',
    keywords: ['whatsapp', 'font miring', 'font tebal', 'tanpa aplikasi', 'rahasia wa'],
  },
  {
    title: 'Kumpulan Kaomoji Jepang Lucu Terpopuler',
    url: '/blog/kumpulan-kaomoji-jepang-lucu-terpopuler',
    category: 'Blog',
    keywords: ['kaomoji', 'jepang', 'lucu', 'kumpulan kaomoji'],
  },
  {
    title: 'Cara Ganti Display Name Roblox Font Keren',
    url: '/blog/cara-ganti-display-name-roblox-font-keren',
    category: 'Blog',
    keywords: ['roblox', 'display name', 'ganti nama roblox', 'font roblox'],
  },
  {
    title: 'Nama Squad ML Aesthetic — 50+ Rekomendasi Keren',
    url: '/blog/rekomen-squad-name-mobile-legends-aesthetic',
    category: 'Blog',
    keywords: ['squad ml', 'mobile legends', 'nama squad', 'rekomendasi nama ml'],
  },
  {
    title: 'Tulisan Aesthetic untuk Caption TikTok FYP',
    url: '/blog/tulisan-aesthetic-tiktok-caption-fyp',
    category: 'Blog',
    keywords: ['tiktok', 'caption', 'fyp', 'caption tiktok', 'tulisan tiktok'],
  },
  {
    title: 'Format Teks Discord — Bold, Italic & Unicode',
    url: '/blog/cara-format-teks-discord-markdown-font',
    category: 'Blog',
    keywords: ['discord', 'markdown', 'format teks', 'teks discord'],
  },
  {
    title: 'Simbol Bintang & Bunga untuk Bio Aesthetic',
    url: '/blog/simbol-bintang-dan-bunga-untuk-desain-bio',
    category: 'Blog',
    keywords: ['simbol bintang', 'simbol bunga', 'bio', 'desain bio'],
  },
  {
    title: 'Nickname PUBG Mobile Aesthetic & Clan Keren',
    url: '/blog/pubg-mobile-nickname-clan-name-aesthetic',
    category: 'Blog',
    keywords: ['pubg', 'clan', 'nickname pubg', 'nama clan'],
  },
  {
    title: 'Emoji vs Kaomoji — Perbedaan & Cara Pakai',
    url: '/blog/emoji-vs-kaomoji-perbedaan-dan-cara-pakai',
    category: 'Blog',
    keywords: ['emoji', 'kaomoji', 'perbedaan emoji kaomoji', 'cara pakai'],
  },

  // --------------------------------------------------------------- Generator
  {
    title: 'Tulisan Aesthetic — Generator Font Aesthetic & Teks Keren',
    url: '/',
    category: 'Generator',
    keywords: ['generator', 'font aesthetic', 'tulisan aesthetic', 'teks keren', 'generator font', 'beranda'],
  },

  // ------------------------------------------------------------------- Info
  {
    title: 'Tentang Kami — Tulisan Aesthetic',
    url: '/about',
    category: 'Info',
    keywords: ['tentang', 'tentang kami', 'about', 'siapa', 'pemilik', 'pengelola', 'ahsan malik', 'profil situs'],
  },
];
