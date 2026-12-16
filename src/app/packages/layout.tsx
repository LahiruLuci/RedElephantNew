import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { siteUrl } from '../site-url';

// Phase 15 keyword split: /packages owns "Sri Lanka tour packages" (the
// catalogue); the homepage owns "private Sri Lanka tours" (tailor-made).
const packagesTitle = 'Sri Lanka Tour Packages | 7, 10 & 14 Days';
const packagesDescription =
  'Compare Sri Lanka tour packages — six private tours plus 7, 10 and 14-day itineraries with a driver, from culture and safaris to honeymoons and beaches.';

export const metadata: Metadata = {
    alternates: { canonical: '/packages' },
    title: packagesTitle,
    description: packagesDescription,
    openGraph: {
      title: packagesTitle,
      description: packagesDescription,
      url: `${siteUrl}/packages`,
      images: [
        {
          url: `${siteUrl}/assets/home-page-hero-image.jpg`,
          width: 4097,
          height: 2561,
          alt: 'Sri Lanka tour packages — scenic train journey across Nine Arches Bridge',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: packagesTitle,
      description: packagesDescription,
      images: [`${siteUrl}/assets/home-page-hero-image.jpg`],
    },
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
