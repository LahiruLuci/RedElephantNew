import type { Metadata } from 'next';
import GenericDestinationPage from '../GenericDestinationPage';

const title = 'Badulla, Sri Lanka | Dunhinda Falls & Temples';
const description = 'Explore Badulla in Sri Lanka’s hill country. Plan a visit to Dunhinda Falls, Muthiyangana Temple and the Old Dutch Fort on a private tour.';

export const metadata: Metadata = {
    title,
    description,
    openGraph: { title, description, url: '/destinations/badulla' },
    alternates: { canonical: '/destinations/badulla' },
};

export default function BadullaPage() {
    return <GenericDestinationPage destinationId="badulla" />;
}
