import type { Metadata } from 'next';
import GenericDestinationPage from '../GenericDestinationPage';

export const metadata: Metadata = {
    alternates: { canonical: '/destinations/kalpitiya' },
};

const KalpitiyaPage = () => <GenericDestinationPage destinationId="kalpitiya" />;
export default KalpitiyaPage;
