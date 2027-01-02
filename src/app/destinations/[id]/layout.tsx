import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { destinations, type DestinationData } from '../../data/destinations';
import { siteUrl } from '../../site-url';

// Description built from the destination's own data: name + tagline, then the
// start of its description, cut cleanly at a word boundary at ~158 chars.
// No mid-word cut and no "..." after the cut.
function buildDescription(dest: DestinationData): string {
    const text = `${dest.name}: ${dest.tagline}. ${dest.description}`.replace(/\s+/g, ' ').trim();
    if (text.length <= 158) return text;
    const cut = text.slice(0, 158);
    const lastSpace = cut.lastIndexOf(' ');
    return cut.slice(0, lastSpace > 100 ? lastSpace : 158).trim();
}

export async function generateMetadata({ params }: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const dest = destinations[id];

    if (!dest) {
        return {};
    }

    // Title goes through the layout template, which appends
    // " | Red Elephant Travels" — e.g. Sigiriya renders as
    // "Sigiriya | Ancient Fortress Sri Lanka | Red Elephant Travels" (61 chars).
    // A few destinations have long names/types, so shorten those in two steps
    // (drop the part after " &" in the type, then the type itself) to keep the
    // rendered title at or under ~68 chars.
    let title = `${dest.name} | ${dest.type} Sri Lanka`;
    if (title.length + 24 > 68) {
        title = `${dest.name} | ${dest.type.split(' &')[0]} Sri Lanka`;
    }
    if (title.length + 24 > 68) {
        title = `${dest.name} | Sri Lanka`;
    }
    const description = buildDescription(dest);

    return {
        alternates: { canonical: `/destinations/${id}` },
        title,
        description,
        openGraph: {
            title,
            description,
            images: [`${siteUrl}${dest.heroImage}`],
        },
    };
}

// Only real destination ids exist; unknown slugs return a real 404
// instead of a styled soft-404 page with HTTP 200.
export function generateStaticParams() {
    return Object.keys(destinations).map((id) => ({ id }));
}
export const dynamicParams = false;

export default function Layout({ children }: { children: ReactNode }) {
    return children;
}
