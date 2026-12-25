import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
    alternates: { canonical: '/contact' },
    title: 'Contact Us | Red Elephant Travels & Tours Sri Lanka',
    description: 'Connect with our luxury travel specialists to plan your bespoke Sri Lanka journey. Ask about routes, travel dates and a personalised quote.',
    openGraph: {
        title: 'Contact Red Elephant Travels',
        description: 'Plan your perfect Sri Lanka experience with our experts.',
        type: 'website',
    }
};

export default function ContactPage() {
    return <ContactClient />;
}
