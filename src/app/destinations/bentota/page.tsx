import type { Metadata } from 'next';
import GenericDestinationPage from '../GenericDestinationPage';

export const metadata: Metadata = {
    alternates: { canonical: '/destinations/bentota' },
};

const BentotaPage = () => <GenericDestinationPage destinationId="bentota" />;
export default BentotaPage;
