import type { Metadata } from 'next';
import GenericDestinationPage from '../GenericDestinationPage';

export const metadata: Metadata = {
    alternates: { canonical: '/destinations/dambulla' },
};

export default function DambullaPage() {
    return <GenericDestinationPage destinationId="dambulla" />;
}
