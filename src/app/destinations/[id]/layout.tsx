import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { destinations } from '../../data/destinations';

export async function generateMetadata({ params }: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;

    if (!Object.hasOwn(destinations, id)) {
        return {};
    }

    return { alternates: { canonical: `/destinations/${id}` } };
}

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
