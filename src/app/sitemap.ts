import { MetadataRoute } from 'next';
import { BLOG_POSTS_DATA } from '@/lib/blog-posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.tulisanaesthethic.site';

  const fontRoutes = [
    'huruf-keren',
    'tebal',
    'miring-kursif',
    'gelembung',
    'gothic-fraktur',
    'tiny',
    'angka',
    'berkilau',
    'sparkly',
    'garis',
    'glitch',
    'kotak',
    'memutar',
    'menakutkan',
    'nama-keren',
    'terhubung',
    'random',
    'vintage',
    'tulisan-kosong',
    'arab-aesthetic',
  ];

  const platformRoutes = [
    'instagram',
    'tiktok',
    'whatsapp',
    'facebook',
    'discord',
    'twitter-x',
  ];

  const standaloneGameRoutes = [
    'free-fire',
    'pubg-mobile',
    'mobile-legends',
    'roblox',
    'cod-mobile',
    'valorant',
  ];

  const symbolRoutes = [
    '',
    '/bintang',
    '/hati',
    '/bunga',
    '/panah',
    '/emoji',
    '/mahkota',
    '/kaomoji',
    '/ff',
  ];

  const toolRoutes = ['copas-font', 'penghitung-kata'];

  // Short landing routes that already receive Google impressions.
  const landingRoutes = [
    'teks-kosong',
    'tiktok',
    'vintage',
    'whatsapp',
    'classic',
    'huruf-tebal',
    'keren',
    'bio-ig',
    'font-kecil',
    'font-whatsapp',
    'font-vintage',
    'font-classic',
    'font-tiktok',
  ];

  const staticArticleRoutes = [
    'apa-itu-unicode',
    'cara-membuat-nama-keren',
    'font-instagram',
    'font-tiktok',
    'font-whatsapp',
  ];

  // Combine static article routes and all BLOG_POSTS_DATA slugs without duplicates
  const allBlogArticleSlugs = Array.from(
    new Set([...staticArticleRoutes, ...BLOG_POSTS_DATA.map((p) => p.slug)])
  );

  // Only indexable canonical URLs: /terms and /disclaimer carry
  // `robots: 'noindex, follow'` metadata, so they are excluded.
  const mainHubRoutes = [
    'font',
    'platform',
    'game',
    'blog',
    'about',
    'privacy',
    'contact',
  ];

  const fontEntries: MetadataRoute.Sitemap = fontRoutes.map((route) => ({
    url: `${baseUrl}/font/${route}`,
  }));

  const platformEntries: MetadataRoute.Sitemap = platformRoutes.map((route) => ({
    url: `${baseUrl}/platform/${route}`,
  }));

  const standaloneGameEntries: MetadataRoute.Sitemap = standaloneGameRoutes.map((route) => ({
    url: `${baseUrl}/${route}`,
  }));

  const symbolEntries: MetadataRoute.Sitemap = symbolRoutes.map((route) => ({
    url: `${baseUrl}/simbol${route}`,
  }));

  const blogArticleEntries: MetadataRoute.Sitemap = allBlogArticleSlugs.map((route) => ({
    url: `${baseUrl}/blog/${route}`,
  }));

  const toolEntries: MetadataRoute.Sitemap = toolRoutes.map((route) => ({
    url: `${baseUrl}/${route}`,
  }));

  const mainHubEntries: MetadataRoute.Sitemap = mainHubRoutes.map((route) => ({
    url: `${baseUrl}/${route}`,
  }));

  const landingEntries: MetadataRoute.Sitemap = landingRoutes.map((route) => ({
    url: `${baseUrl}/${route}`,
  }));

  return [
    {
      url: baseUrl,
    },
    ...fontEntries,
    ...platformEntries,
    ...standaloneGameEntries,
    ...symbolEntries,
    ...blogArticleEntries,
    ...toolEntries,
    ...mainHubEntries,
    ...landingEntries,
  ];
}
