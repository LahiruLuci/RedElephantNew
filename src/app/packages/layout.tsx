import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
    alternates: { canonical: '/packages' },
    title: 'Sri Lanka Tour Packages | 7, 10 & 14 Days',
    description:
      'Compare Sri Lanka tour packages for 7, 10 and 14 days — private tours with a driver, from culture and safaris to honeymoons. Find your itinerary and book.',
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
