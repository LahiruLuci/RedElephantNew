import type { Metadata } from 'next';
import CollectionPage from '../_collection/CollectionPage';

export const metadata: Metadata = {
    alternates: { canonical: '/destinations/beaches' },
    title: 'Best Beaches in Sri Lanka by Season',
    description: "Compare nine Sri Lankan coastal stops, from Mirissa to Trincomalee. Find a beach for your travel month and choose a 5, 10 or 14-day private route.",
};

const beachesData = {
    id: 'beaches',
    title: 'Sun & Sand',
    subtitle: 'Beach Destinations',
    headline: 'Which Sri Lankan beach suits your trip?',
    description: 'For a surf lesson, try Weligama from November to April. Travelling in July or August? Look east to Arugam Bay for surf or Trincomalee for a beach stay.',
    heroImage: '/assets/sun-and-sand-top-banner.webp',
    accentColor: '#3B9ED4',
    accentGradient: 'linear-gradient(135deg, #0E4D8C 0%, #3B9ED4 100%)',
    stats: [
        { value: '9', label: 'Coastal stops' },
        { value: '5', label: 'Days on Coastal Escape' },
        { value: '10', label: 'Days with culture & coast' },
        { value: '14', label: 'Days with Ella & the coast' },
    ],
    destinations: [
        {
            id: 'arugambay',
            name: 'Arugam Bay',
            type: 'Surf Capital',
            tagline: 'World-Class Waves & Coastal Wild',
            image: '/assets/destination-new-images/arugam%20bay/arugam-bay-hero-image.jpg',
            description: 'One of the top surf spots globally. A crescent sand bay with a laid-back vibe, vibrant nightlife, and proximity to wild national parks where elephants roam.',
            bestTime: 'Apr – Oct',
            famousFor: 'Surfing & Wildlife',
            highlights: ['Main Point Surf', 'Pottuvil Lagoon', 'Elephant Safaris'],
        },
        {
            id: 'hikkaduwa',
            name: 'Hikkaduwa',
            type: 'Snorkeling Haven',
            tagline: 'Vibrant Coral Reefs & Surf',
            image: '/assets/hikkaduwa-beach-1.webp',
            description: 'Famous for its vibrant, shallow coral sanctuaries, Hikkaduwa is the original backpacker beach of Sri Lanka. Sea turtles swim right up to the shore.',
            bestTime: 'Nov – Apr',
            famousFor: 'Coral Reefs & Turtles',
            highlights: ['Coral Sanctuary', 'Surfing', 'Sea Turtles'],
        },
        {
            id: 'unawatuna',
            name: 'Unawatuna',
            type: 'Golden Bay',
            tagline: 'The Picturesque Curve',
            image: '/assets/unawatuna-beach-1.webp',
            description: 'A banana-shaped beach lined with leaning palm trees. The water is exceptionally calm thanks to a protective reef, ideal for swimming.',
            bestTime: 'Nov – Apr',
            famousFor: 'Calm Swimming & Beach Bars',
            highlights: ['Japanese Peace Pagoda', 'Scuba Diving', 'Jungle Beach'],
        },
        {
            id: 'mirissa',
            name: 'Mirissa',
            type: 'Whale Watching Capital',
            tagline: 'Where Blue Whales Roam',
            image: '/assets/mirissa-1.webp',
            description: 'Renowned globally as one of the best locations to witness Blue Whales. A stunning crescent beach with a deeply relaxed tropical surfer vibe.',
            bestTime: 'Dec – Mar',
            famousFor: 'Blue Whales & Coconut Tree Hill',
            highlights: ['Whale Watching', 'Surfing', 'Coconut Tree Hill'],
        },
        {
            id: 'galle',
            name: 'Galle',
            type: 'Colonial Fort & Coast',
            tagline: 'A Living 400-Year-Old Fortress',
            image: '/assets/galle-1.webp',
            description: 'A UNESCO World Heritage fortress where European colonial architecture meets South Asian traditions. Boutique lanes, cafés, and ramparts overlooking the ocean.',
            bestTime: 'Dec – Mar',
            famousFor: 'Dutch Fort & Boutique Lanes',
            highlights: ['Fort Ramparts', 'Lighthouse', 'Dutch Heritage'],
        },
        {
            id: 'weligama',
            name: 'Weligama',
            type: 'Surf Town',
            tagline: 'Beginner\'s Surf Paradise',
            image: '/assets/weligama-beach.webp',
            description: 'A wide, sheltered bay perfect for learning to surf. Weligama offers consistent, gentle waves and is a mecca for beginner and intermediate surfers globally.',
            bestTime: 'Nov – Apr',
            famousFor: 'Surfing & Stilt Fishermen',
            highlights: ['Surf Schools', 'Stilt Fishing', 'Taprobane Island'],
        },
        {
            id: 'negombo',
            name: 'Negombo',
            type: 'Beach Town',
            tagline: 'Little Rome of the West Coast',
            image: '/assets/negombo-1.webp',
            description: 'Just north of Colombo, heavily influenced by colonial history. Known for its Catholic churches, Dutch canals, golden beaches, and giant fish markets.',
            bestTime: 'Dec – Apr',
            famousFor: 'Seafood, Canals & Beaches',
            highlights: ['Fish Market', 'Dutch Canal', 'Lagoon Boat Rides'],
        },
        {
            id: 'trincomalee',
            name: 'Trincomalee',
            type: 'Turquoise Lagoon',
            tagline: 'The Natural Harbour of the East',
            image: '/assets/trincomalee-1.webp',
            description: 'The east coast\'s crown jewel with some of the most pristine, uncrowded white sand beaches and one of the finest natural deep-water harbours in the world.',
            bestTime: 'May – Sep',
            famousFor: 'Whale Watching & Pigeon Island',
            highlights: ['Pigeon Island', 'Fort Frederick', 'Whale Watching'],
        },
        {
            id: 'bentota',
            name: 'Bentota',
            type: 'Coastal Sanctuary',
            tagline: 'The Golden Sun and Bawa\'s Legacy',
            image: '/assets/bentota/hero-image.webp',
            description: 'Bentota is the epitome of Sri Lanka’s luxurious coastal charm, where broad golden sands meet the tranquil waters of the Bentota Ganga.',
            bestTime: 'Nov – Apr',
            famousFor: 'Water Sports & Architecture',
            highlights: ['Madu River Safari', 'Water Sports', 'Turtle Hatchery'],
        },
    ],
    relatedTour: { label: 'Coastal Escape Package', href: '/tours/coastal-escape' },
};

export default function BeachesPage() {
    return (
        <CollectionPage data={beachesData} tourActions={
            <>
                <a className="explore-btn" href="/tours/coastal-escape">5-day beach tour</a>
                <a className="explore-btn" href="/?package=Custom%20%2F%20Bespoke%20Package#contact">Get a custom quote</a>
            </>
        }>
            <section style={{ maxWidth: 740, margin: '64px auto 0', lineHeight: 1.7 }}>
                <h2>How much time should you leave for the coast?</h2>
                <p style={{ marginTop: 16 }}>
                    For a short trip, the <a href="/tours/coastal-escape"><u>5-day Coastal Escape</u></a> pairs Galle Fort with Mirissa.
                    If you also want ancient cities and a Yala safari, the <a href="/itineraries/10-days"><u>10-day route</u></a> reaches Mirissa on day nine.
                    Check your return flight before planning a boat trip on your last morning.
                </p>
                <p style={{ marginTop: 16 }}>
                    The <a href="/itineraries/14-days"><u>14-day route</u></a> gives you three nights in Mirissa before Galle.
                    For a boat trip, compare <a href="/blog/whales"><u>whale watching seasons</u></a> before choosing your coast.
                    All three routes visit the south. Ask for a custom route if you prefer the east.
                </p>
            </section>
        </CollectionPage>
    );
}
