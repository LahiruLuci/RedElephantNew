import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { siteUrl } from '../site-url';

export const metadata: Metadata = {
    alternates: { canonical: '/weddings' },
    title: 'Sri Lanka Destination Wedding — Beach',
    description:
      'Plan a Sri Lanka destination wedding on a beach or a colonial estate, with a dedicated concierge and Poruwa ceremonies. Tell us your vision today.',
    openGraph: {
      title: 'Sri Lanka Destination Wedding — Beach',
      description:
        'Plan a Sri Lanka destination wedding on a beach or a colonial estate, with a dedicated concierge and Poruwa ceremonies. Tell us your vision today.',
      images: [
        {
          url: `${siteUrl}/assets/weddingpage-hero.jpg`,
          width: 5184,
          height: 3456,
          alt: 'Sri Lanka destination wedding — beach ceremony',
        },
      ],
    },
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
