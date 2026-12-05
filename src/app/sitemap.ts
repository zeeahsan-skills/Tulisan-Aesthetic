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

  const mainHubRoutes = [
    'font',
    'platform',
    'game',
    'blog',
    'privacy',
    'terms',
    'disclaimer',
    'contact',
  ];

  const fontEntries: MetadataRoute.Sitemap = fontRoutes.map((route) => ({
    url: `${baseUrl}/font/${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const platformEntries: MetadataRoute.Sitemap = platformRoutes.map((route) => ({
    url: `${baseUrl}/platform/${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const standaloneGameEntries: MetadataRoute.Sitemap = standaloneGameRoutes.map((route) => ({
    url: `${baseUrl}/${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const symbolEntries: MetadataRoute.Sitemap = symbolRoutes.map((route) => ({
    url: `${baseUrl}/simbol${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const blogArticleEntries: MetadataRoute.Sitemap = allBlogArticleSlugs.map((route) => ({
    url: `${baseUrl}/blog/${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const toolEntries: MetadataRoute.Sitemap = toolRoutes.map((route) => ({
    url: `${baseUrl}/${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const mainHubEntries: MetadataRoute.Sitemap = mainHubRoutes.map((route) => ({
    url: `${baseUrl}/${route}`,
    lastModified: new Date(),
    changeFrequency: route === 'blog' || route === 'font' ? 'daily' : 'monthly',
    priority: route === 'blog' || route === 'font' ? 0.9 : 0.5,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    ...fontEntries,
    ...platformEntries,
    ...standaloneGameEntries,
    ...symbolEntries,
    ...blogArticleEntries,
    ...toolEntries,
    ...mainHubEntries,
  ];
}
