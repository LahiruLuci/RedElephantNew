import type { Metadata } from 'next';
import GenericDestinationPage from '../GenericDestinationPage';

export const metadata: Metadata = {
    alternates: { canonical: '/destinations/arugambay' },
};

export default function ArugamBayPage() {
    return <GenericDestinationPage destinationId="arugambay" />;
}
