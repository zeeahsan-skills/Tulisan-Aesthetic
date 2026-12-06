import type { Metadata } from 'next';
import TikTokArticleClientPage from './TikTokArticleClientPage';
import { TIKTOK_ARTICLE_FAQS } from '@/lib/tiktok-article';

export const metadata: Metadata = {
  title: 'Font TikTok Aesthetic - Generator Tulisan FYP',
  description:
    'Pelajari cara menggunakan font TikTok dengan Unicode untuk membuat profil, username, bio, caption, dan komentar menjadi lebih menarik.',
  keywords: [
    'font tiktok',
    'tulisan aesthetic bio tiktok',
    'cara buat font tiktok',
    'font caption tiktok',
    'generator font tiktok',
    'font miring bio tiktok',
    'font username tiktok',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/blog/font-tiktok',
  },
  openGraph: {
    title: 'Font TikTok Aesthetic - Generator Tulisan FYP',
    description:
      'Pelajari cara menggunakan font TikTok dengan Unicode untuk membuat profil, username, bio, caption, dan komentar menjadi lebih menarik.',
    url: 'https://www.tulisanaesthethic.site/blog/font-tiktok',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'article',
    authors: ['Ahsan Malik'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font TikTok Aesthetic - Generator Tulisan FYP',
    description:
      'Pelajari cara menggunakan font TikTok dengan Unicode untuk membuat profil, username, bio, caption, dan komentar menjadi lebih menarik.',
  },
  robots: 'index, follow',
};

export default function TikTokArticlePage() {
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
        name: 'Blog Hub',
        item: 'https://www.tulisanaesthethic.site/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Font TikTok Guide',
        item: 'https://www.tulisanaesthethic.site/blog/font-tiktok',
      },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Font TikTok Aesthetic - Generator Tulisan FYP',
    description:
      'Pelajari cara menggunakan font TikTok dengan Unicode untuk membuat profil, username, bio, caption, dan komentar menjadi lebih menarik.',
    url: 'https://www.tulisanaesthethic.site/blog/font-tiktok',
    author: {
      '@type': 'Person',
      name: 'Ahsan Malik',
      url: 'https://www.tulisanaesthethic.site/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Tulisan Aesthetic',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.tulisanaesthethic.site/favicon.ico',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://www.tulisanaesthethic.site/blog/font-tiktok',
    },
  };


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <TikTokArticleClientPage />
    </>
  );
}
