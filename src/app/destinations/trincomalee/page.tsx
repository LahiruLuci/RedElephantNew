import type { Metadata } from 'next';
import GenericDestinationPage from '../GenericDestinationPage';

const title = 'Trincomalee & Pasikuda | Sri Lanka Beaches';
const description = 'Plan a Sri Lanka east coast tour with snorkelling at Pigeon Island, a visit to Koneswaram Temple in Trincomalee and beach time at Pasikuda Bay.';

export const metadata: Metadata = {
    title,
    description,
    openGraph: { title, description, url: '/destinations/trincomalee' },
    alternates: { canonical: '/destinations/trincomalee' },
};

export default function TrincomaleePage() {
    return <GenericDestinationPage destinationId="trincomalee" />;
}
