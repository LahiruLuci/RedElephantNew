import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { siteUrl } from '../site-url';

export const metadata: Metadata = {
    alternates: { canonical: '/wellness' },
    title: 'Sri Lanka Ayurveda Retreat & Wellness',
    description:
      'Book a Sri Lanka Ayurveda retreat with spa rituals, yoga and wellness sanctuaries in the hills and on the coast. Restore, renew and reconnect with us.',
    openGraph: {
      title: 'Sri Lanka Ayurveda Retreat & Wellness',
      description:
        'Book a Sri Lanka Ayurveda retreat with spa rituals, yoga and wellness sanctuaries in the hills and on the coast. Restore, renew and reconnect with us.',
      images: [
        {
          url: `${siteUrl}/assets/spa-and-wellness/wellness.webp`,
          width: 1248,
          height: 832,
          alt: 'Sri Lanka Ayurveda retreat — wellness and spa sanctuary',
        },
      ],
    },
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
