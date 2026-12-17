import type { Metadata } from 'next';
import NamaKerenClientPage from '@/app/font/nama-keren/NamaKerenClientPage';

export const metadata: Metadata = {
  title: 'Nama Keren Aesthetic - Generator Nickname Keren',
  description:
    'Buat nama keren aesthetic untuk game dan media sosial dengan ornamen, mahkota, dan gaya huruf unik. Ketik namamu, pilih gaya favorit, lalu copy paste gratis.',
  keywords: [
    'nama keren',
    'nama keren aesthetic',
    'nickname keren',
    'nama display keren',
    'generator nama keren',
    'nama ff keren',
  ],
  authors: [{ name: 'Ahsan Malik' }],
  alternates: {
    canonical: 'https://www.tulisanaesthethic.site/keren',
  },
  openGraph: {
    title: 'Nama Keren Aesthetic - Generator Nickname Keren',
    description:
      'Buat nama keren aesthetic untuk game dan media sosial dengan ornamen, mahkota, dan gaya huruf unik. Ketik namamu, pilih gaya favorit, lalu copy paste gratis.',
    url: 'https://www.tulisanaesthethic.site/keren',
    siteName: 'Tulisan Aesthetic',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nama Keren Aesthetic - Generator Nickname Keren',
    description:
      'Buat nama keren aesthetic untuk game dan media sosial dengan ornamen, mahkota, dan gaya huruf unik. Ketik namamu, pilih gaya favorit, lalu copy paste gratis.',
  },
  robots: 'index, follow',
};

export default function KerenPage() {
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
        name: 'Nama Keren',
        item: 'https://www.tulisanaesthethic.site/keren',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <NamaKerenClientPage />
    </>
  );
}
