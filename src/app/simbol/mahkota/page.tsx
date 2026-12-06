import type { Metadata } from 'next';
import CrownClientPage from './CrownClientPage';

export const metadata: Metadata = {
  title: 'Simbol Mahkota Aesthetic - Copy Paste 98 Simbol',
  description:
    '98 simbol mahkota aesthetic 👑 亗 ♛ untuk nickname FF, PUBG, MLBB & bio IG. Klik sekali untuk langsung copy paste gratis.',
  keywords: [
    'crown symbols',
    'simbol mahkota',
    'simbol mahkota ff',
    'simbol mahkota mlbb',
    'simbol mahkota catur',
    'simbol raja dan ratu',
    'king crown symbol',
    'queen crown symbol',
    'copy paste crown symbol',
  ],
  authors: [{ name: 'Tulisan Aesthetic Team' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/simbol/mahkota',
  },
  openGraph: {
    title: 'Simbol Mahkota Aesthetic - Copy Paste 98 Simbol',
    description:
      '98 simbol mahkota aesthetic 👑 亗 ♛ untuk nickname FF, PUBG, MLBB & bio IG. Klik sekali untuk langsung copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/simbol/mahkota',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Simbol Mahkota Aesthetic - Copy Paste 98 Simbol',
    description:
      '98 simbol mahkota aesthetic 👑 亗 ♛ untuk nickname FF, PUBG, MLBB & bio IG. Klik sekali untuk langsung copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function CrownSymbolsPage() {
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
        name: 'Simbol Keren Hub',
        item: 'https://www.tulisanaesthethic.site/simbol',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Crown Symbols (Simbol Mahkota)',
        item: 'https://www.tulisanaesthethic.site/simbol/mahkota',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CrownClientPage />
    </>
  );
}
