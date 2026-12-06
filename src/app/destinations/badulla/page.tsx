import type { Metadata } from 'next';
import GenericDestinationPage from '../GenericDestinationPage';

export const metadata: Metadata = {
    alternates: { canonical: '/destinations/badulla' },
};

export default function BadullaPage() {
    return <GenericDestinationPage destinationId="badulla" />;
}
