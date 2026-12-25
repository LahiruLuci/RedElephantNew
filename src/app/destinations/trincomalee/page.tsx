import type { Metadata } from 'next';
import GenericDestinationPage from '../GenericDestinationPage';

const title = 'Trincomalee & Pasikuda Beach Tours';
const description = 'Plan a private trip along Sri Lanka’s east coast. Explore Trincomalee’s Fort Frederick, snorkel at Pigeon Island and unwind on Pasikuda Beach.';

export const metadata: Metadata = {
    title,
    description,
    openGraph: { title, description, url: '/destinations/trincomalee' },
    twitter: { title, description },
    alternates: { canonical: '/destinations/trincomalee' },
};

export default function TrincomaleePage() {
    return <GenericDestinationPage destinationId="trincomalee" />;
}
