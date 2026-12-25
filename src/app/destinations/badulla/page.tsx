import type { Metadata } from 'next';
import GenericDestinationPage from '../GenericDestinationPage';

const title = 'Badulla, Sri Lanka | Dunhinda Falls & Temples';
const description = 'Explore Badulla in Sri Lanka’s Uva Highlands. Plan a private trip to Dunhinda Falls, Muthiyangana Temple and the old Dutch fort with a local driver.';

export const metadata: Metadata = {
    title,
    description,
    openGraph: { title, description, url: '/destinations/badulla' },
    twitter: { title, description },
    alternates: { canonical: '/destinations/badulla' },
};

export default function BadullaPage() {
    return <GenericDestinationPage destinationId="badulla" />;
}
