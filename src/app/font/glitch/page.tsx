import type { Metadata } from 'next';
import GlitchClientPage from './GlitchClientPage';

export const metadata: Metadata = {
  title: 'Font Glitch Cyber - Teks Distorsi Digital & Matrix',
  description:
    'Font glitch cyber: teks distorsi digital ala matrix, terminal & sinyal rusak ░▒▓ untuk nickname gamer & bio edgy. Copy paste gratis.',
  keywords: [
    'font glitch',
    'tulisan glitch',
    'zalgo text',
    'cyber font',
    'distorted text generator',
    'teks glitch aesthetic',
    'zalgo font copy paste',
    'font seram free fire',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/font/glitch',
  },
  openGraph: {
    title: 'Font Glitch Cyber - Teks Distorsi Digital & Matrix',
    description:
      'Font glitch cyber: teks distorsi digital ala matrix, terminal & sinyal rusak ░▒▓ untuk nickname gamer & bio edgy. Copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/font/glitch',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Font Glitch Cyber - Teks Distorsi Digital & Matrix',
    description:
      'Font glitch cyber: teks distorsi digital ala matrix, terminal & sinyal rusak ░▒▓ untuk nickname gamer & bio edgy. Copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function GlitchPage() {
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
        name: 'Direktori Font',
        item: 'https://www.tulisanaesthethic.site/font',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Font Glitch & Zalgo Generator',
        item: 'https://www.tulisanaesthethic.site/font/glitch',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <GlitchClientPage />
    </>
  );
}
