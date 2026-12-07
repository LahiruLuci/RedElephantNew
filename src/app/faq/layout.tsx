import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
    alternates: { canonical: '/faq' },
    title: 'Sri Lanka Travel FAQ | Visa & Best Time',
    description:
      'Sri Lanka travel FAQ — visas, best time to visit, packing and safety, plus how our private tours work. Get clear answers before you plan your trip.',
};

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
