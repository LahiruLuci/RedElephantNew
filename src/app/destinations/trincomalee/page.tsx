import type { Metadata } from 'next';
import GenericDestinationPage from '../GenericDestinationPage';

export const metadata: Metadata = {
    alternates: { canonical: '/destinations/trincomalee' },
};

export default function TrincomaleePage() {
    return <GenericDestinationPage destinationId="trincomalee" />;
}
