import type { Metadata } from 'next';
import Link from 'next/link';
import { getPackageById } from '../../data/packages';
import CollectionPage from '../_collection/CollectionPage';
import styles from './hillcountry.module.css';

export const metadata: Metadata = {
    alternates: { canonical: '/destinations/hillcountry' },
    title: 'Sri Lanka Hill Country Tours | Ella, Nuwara Eliya & Tea Estates',
    description: 'Plan a Sri Lanka Hill Country tour from Kandy to Ella via Nuwara Eliya, with Ceylon tea estates, a scenic train ride, Horton Plains and Nine Arch Bridge.',
    keywords: 'Sri Lanka hill country, Ella tours, Nuwara Eliya sightseeing, Nine Arch Bridge, Ceylon tea trails, Horton Plains',
};

const hillcountryData = {
    id: 'hillcountry',
    title: 'Hill Country',
    subtitle: 'Misty Mountains & Tea Trails',
    headline: 'Sri Lanka Hill Country Tours & Scenic Itineraries',
    description: 'Rising from steaming jungle lowlands to alpine plateaus carpeted in endless tea bushes, Sri Lanka\'s hill country is a world of misty waterfalls, colonial bungalows, scenic train journeys, and wild highlands. The air is crisp, the tea is fresh, and the views are absolutely breathtaking.',
    heroImage: '/assets/nuwara-eliya/nuwara-eliya-top-banner.webp',
    accentColor: '#66BB6A',
    accentGradient: 'linear-gradient(135deg, #1A3A2A 0%, #66BB6A 100%)',
    stats: [
        { value: '2,524', label: 'Metres Highest Peak' },
        { value: '4', label: 'Major Destinations' },
        { value: '185,000', label: 'Hectares of Tea' },
        { value: '100+', label: 'Waterfalls' },
    ],
    destinations: [
        {
            id: 'ella',
            name: 'Ella',
            type: 'Hill Village',
            tagline: 'The Most Scenic View in Sri Lanka',
            image: '/assets/nuwara-eliya/ella-sri-lanka-gallery-1.webp',
            description: 'A tiny, breathtaking hill village nestled in a dramatic mountain gap. Famous for the iconic 9-arch bridge, misty valley views, and the relaxed vibe that captivates everyone who visits.',
            bestTime: 'Jan – Apr',
            famousFor: 'Nine Arch Bridge & Hiking',
            highlights: ['Nine Arch Bridge', 'Little Adam\'s Peak', 'Ravana Falls'],
        },
        {
            id: 'nuwaraeliya',
            name: 'Nuwara Eliya',
            type: 'Hill Station',
            tagline: 'Little England in the Clouds',
            image: '/assets/nuwara-eliya/nuwara-eliya-1.webp',
            description: 'At 1,868m elevation, this charming colonial-era hill station is known as \'Little England\' for its Gothic architecture, golf course, rose gardens, and crisp cool air.',
            bestTime: 'Dec – Apr',
            famousFor: 'Colonial Charm & Tea Estates',
            highlights: ['Victoria Park', 'Tea Factory Visits', 'Horton Plains Access'],
        },
        {
            id: 'hatton',
            name: 'Hatton',
            type: 'Hill Country',
            tagline: 'The Heart of the Tea Trails',
            image: '/assets/nuwara-eliya/haton-top-banner.webp',
            description: 'The gateway to the finest Ceylon tea country. Characterized by plunging waterfalls, pine-studded hills, colonial planter bungalows, and endless carpets of tea bushes.',
            bestTime: 'Dec – Apr',
            famousFor: 'Ceylon Tea & Cool Climate',
            highlights: ['Tea Estate Walks', 'Adam\'s Peak Hike', 'Castlereagh Reservoir'],
        },
        {
            id: 'badulla',
            name: 'Badulla',
            type: 'Hidden Highland Capital',
            tagline: 'The Gateway to the Uva Highlands',
            image: '/assets/badulla/badulla-1.webp',
            description: 'A historic city cradled by misty peaks, home to the roaring Dunhinda Falls and ancient spiritual monuments. It marks the spectacular end of the historic Main Line railway.',
            bestTime: 'Jan – May',
            famousFor: 'Dunhinda Falls & Ancient Temples',
            highlights: ['Dunhinda Falls', 'Muthiyangana Temple', 'Nine Arch Bridge Descent'],
        },
    ],
    relatedTour: { label: 'Highland Retreat Package', href: '/tours/highland-retreat' },
};

const itinerary = [
    {
        title: 'Kandy and the Temple of the Sacred Tooth Relic',
        description: 'Begin in Kandy with a visit to the Temple of the Sacred Tooth Relic. Walk around Kandy Lake for a view back toward the temple before spending the night in the city.',
    },
    {
        title: 'Peradeniya and the tea estates of Nuwara Eliya',
        description: 'Start at the Royal Botanic Gardens in Peradeniya, then drive into Ceylon tea country. Stop at a tea estate to see how the leaves are processed and taste a freshly brewed cup. Stay in Nuwara Eliya and take a short walk through Victoria Park if time allows.',
    },
    {
        title: 'Horton Plains and a second night in Nuwara Eliya',
        description: 'Leave early for Horton Plains National Park, where the walking circuit takes in the World’s End escarpment and Baker’s Falls. Return to Nuwara Eliya for a quieter afternoon by Gregory Lake.',
    },
    {
        title: 'The scenic train from Nanu Oya to Ella',
        description: 'Transfer to Nanu Oya station for the train to Ella through tea-covered slopes and pockets of cloud forest. Reserve seats ahead when available, with a road transfer as an alternative. Spend the evening in Ella.',
    },
    {
        title: 'Little Adam’s Peak and Nine Arch Bridge',
        description: 'Walk up Little Adam’s Peak for views across Ella Gap, then visit Nine Arch Bridge from a designated viewpoint. Stop at Ravana Falls on the road toward Wellawaya if you’re continuing south.',
    },
];

export default function HillCountryPage() {
    const highlandRetreat = getPackageById('highland-retreat');
    const packageInterest = highlandRetreat ? `${highlandRetreat.title} – ${highlandRetreat.days} Days` : '';

    return (
        <CollectionPage
            data={hillcountryData}
            tourActions={
                <>
                    <Link className={`explore-btn ${styles.planLink}`} href={`/?package=${encodeURIComponent(packageInterest)}#contact`}>
                        Plan My Hill Country Tour
                    </Link>
                    <Link className={`explore-btn ${styles.packageLink}`} href={hillcountryData.relatedTour.href}>
                        View {hillcountryData.relatedTour.label} →
                    </Link>
                </>
            }
        >
            <section className={styles.itinerary} aria-labelledby="hill-country-itinerary">
                <h2 id="hill-country-itinerary">Suggested Five-Day Hill Country Itinerary</h2>
                <p className={styles.intro}>Start in Kandy, spend two nights in Nuwara Eliya, and finish in Ella. This route gives you a full day for Horton Plains and a separate day for the scenic railway.</p>
                <ol className={styles.days}>
                    {itinerary.map(({ title, description }, index) => (
                        <li key={title} className={styles.day}>
                            <span className={styles.dayLabel}>Day {index + 1}</span>
                            <div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        </CollectionPage>
    );
}
