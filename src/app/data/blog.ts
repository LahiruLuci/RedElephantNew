// Blog posts. Content moved verbatim from src/app/components/TravelBlog.tsx
// (the homepage blog section) so the /blog article pages share the same data.
// The only addition is datePublished, the ISO form of each post's own stated date.
// Phase 13 (13 Dec 2026): whales article rewritten and tea article polished
// for search (see red-elephant-keyword-research-2026-12-13.md); those two
// posts carry dateModified. Paragraph text may contain internal links
// written as [link text](/some-path), rendered by BlogArticleBody.

import { BEST_TIME_FAQS } from './best-time'

export type BlogBodyBlock =
    | { type: 'intro' | 'heading' | 'paragraph' | 'quote'; text: string }
    | { type: 'table'; headers: string[]; rows: string[][] }

export type BlogPost = {
    id: string
    category: string
    categoryColor: string
    title: string
    excerpt: string
    image: string
    author: string
    date: string
    datePublished: string
    dateModified?: string
    readTime: string
    featured: boolean
    tourLink: string
    body: BlogBodyBlock[]
    faq?: { question: string; answer: string }[]
}

export const blogPosts: BlogPost[] = [
    {
        // Phase 22 (21 Dec 2026): best-time planning guide. The full
        // interactive page lives at /blog/best-time-to-visit-sri-lanka
        // (dedicated route); this entry lists it on the blog index,
        // homepage stories and sitemap, and carries the summary body
        // shown in the homepage article overlay.
        id: 'best-time-to-visit-sri-lanka', datePublished: '2026-12-21', category: 'Planning', categoryColor: '#C41E3A',
        title: 'Best Time to Visit Sri Lanka: Month-by-Month Guide',
        excerpt: 'December to March for the south coast, May to September for the east — tap your month and see the right coast, whale and Yala seasons, festivals and crowds.',
        image: '/assets/beach-sunset.webp', author: 'Red Elephant Team', date: 'Dec 21, 2026', readTime: '6 min', featured: false,
        tourLink: '/packages',
        body: [
            { type: 'intro', text: "The best time to visit Sri Lanka depends on which coast you want. December to March is best for the classic route — ancient cities, tea country and the south coast — with February often the finest month of all. From May to September, choose the east coast instead: Trincomalee, Pasikudah and Arugam Bay are dry while the south coast is in monsoon. Sri Lanka has two monsoons, so somewhere on the island is in season every month." },
            { type: 'heading', text: 'December to March: The Classic Season' },
            { type: 'paragraph', text: "South and west coast beaches are calm and sunny, hill-country mornings are clear and cool, and blue whales feed off Mirissa — read our [whale watching guide](/blog/whales) for the details. This is the season for our [Sri Lanka itinerary 14 days](/itineraries/14-days) and [10 days](/itineraries/10-days). Christmas and New Year are the busiest, priciest weeks, so book early." },
            { type: 'heading', text: 'May to September: East Coast Season' },
            { type: 'paragraph', text: "The south-west monsoon roughens the south coast, but the east turns dry: calm swimming in Trincomalee and Pasikudah, surf in Arugam Bay, and Kandy's Esala Perahera festival usually in July or August. The Cultural Triangle stays hot and dry, so ancient cities pair beautifully with east-coast beaches." },
            { type: 'heading', text: 'October and November: Stay Flexible' },
            { type: 'paragraph', text: "The inter-monsoon weeks can bring short, intense rain almost anywhere, and Yala's most visited blocks usually close for several weeks around September to October. Prices soften and sights are quiet — with a private driver, the route simply bends around the weather." },
            { type: 'paragraph', text: "Open the full [best time to visit Sri Lanka guide](/blog/best-time-to-visit-sri-lanka) and tap your travel month to see the right coast, what is in season, and the itinerary that fits — or [plan my trip](/#contact) and tell us your dates." },
            { type: 'quote', text: "In Sri Lanka, you don't wait for the season. You choose the coast that is already in it." },
        ],
        faq: BEST_TIME_FAQS,
    },
    {
        id: 'sigiriya', datePublished: '2026-02-18', category: 'Culture', categoryColor: '#B97C3A',
        title: "Climbing Sigiriya: The Complete Traveller's Guide",
        excerpt: 'Everything you need to know before ascending the legendary Lion Rock — from best times to hidden frescoes most visitors miss.',
        image: '/assets/sigiriya-home-1.webp', author: 'Amara Perera', date: 'Feb 18, 2026', readTime: '7 min', featured: true,
        tourLink: '/tours/cultural-classic',
        body: [
            { type: 'intro', text: "Rising 200 metres above the central plains, Sigiriya is more than an ancient fortress — it is one of Asia's most dramatic archaeological wonders. Built by King Kasyapa in the 5th century AD, this UNESCO World Heritage Site draws hundreds of thousands of visitors each year, yet many still arrive unprepared for its sheer scale and beauty." },
            { type: 'heading', text: 'When to Visit' },
            { type: 'paragraph', text: "The ideal window is between January and April, when rainfall is minimal and morning mists clear by 7 AM. We recommend arriving at the ticket counter before 6:30 AM — not only to avoid the midday heat, but to experience the rock bathed in golden sunrise light, with barely another soul on the staircases." },
            { type: 'heading', text: 'The Mirror Wall & Frescoes' },
            { type: 'paragraph', text: "Halfway up the western face, a sheltered gallery houses the famous Sigiriya Frescoes — voluptuous celestial maidens painted with remarkable precision. The adjacent Mirror Wall, once polished so smooth it reflected the king's image as he walked past, still bears graffiti-poems dating back 1,500 years." },
            { type: 'heading', text: "The Lion's Paw Terrace" },
            { type: 'paragraph', text: "At the base of the final ascent, two colossal lion paws carved from the living rock guard the entrance to the summit. Originally, a full lion's head framed the narrow staircase — visitors literally walked through the lion's jaws to reach the palace above. Today only the paws remain, but they are still breathtaking." },
            { type: 'heading', text: 'The Summit Palace' },
            { type: 'paragraph', text: "The flat summit stretches across 1.6 hectares — an astonishing engineering feat for its time. You'll find the foundations of the royal palace, a throne carved into the rock, swimming pools fed by a sophisticated hydraulic system, and panoramic views that stretch to the distant Knuckles Range." },
            { type: 'paragraph', text: "Sigiriya is the centrepiece of Sri Lanka's Cultural Triangle, and it fits naturally into a longer island route — see how it sits inside our [Sri Lanka itinerary 14 days](/itineraries/14-days), or climb it as part of our [Sri Lanka cultural tour](/tours/cultural-classic)." },
            { type: 'quote', text: "Stand at the summit at dawn and you understand why Kasyapa chose this rock — it is not a fortress, it is a throne in the sky." },
        ],
    },
    {
        id: 'whales', datePublished: '2026-02-12', dateModified: '2026-12-30', category: 'Wildlife', categoryColor: '#D4842A',
        title: 'Whale Watching in Sri Lanka: Best Months, Places & Cost',
        excerpt: 'Find the best coast for whale watching in Sri Lanka by month. Compare Mirissa and Trincomalee, see a sample boat fare and request a private tour quote.',
        image: '/assets/tour-package-images/whale-watching.webp', author: 'Ravi Silva', date: 'Feb 12, 2026', readTime: '4 min', featured: false,
        tourLink: '/tours/coastal-escape',
        body: [
            { type: 'intro', text: "For blue whales in Sri Lanka, start with Mirissa from December to March or Trincomalee from March to July. If spinner dolphins are the highlight of your trip, look at Kalpitiya from October to March. Your route matters too. A dawn departure is much easier when you sleep near the harbour." },
            { type: 'heading', text: 'Where should you go in your travel month?' },
            { type: 'paragraph', text: "These are wildlife viewing windows. Boats can run outside them or stay in harbour during the season. Confirm departures for your dates, and remember that no operator can guarantee a sighting." },
            { type: 'table', headers: ['Coast', 'When to look', 'What to plan for'], rows: [
                ['[Mirissa](/destinations/mirissa)', 'December–March', 'Blue whales off the south coast. Stay overnight after visiting Galle.'],
                ['[Trincomalee](/destinations/trincomalee)', 'March–July', 'Blue whales off the east coast. Pair a morning at sea with an east coast stay.'],
                ['[Kalpitiya](/destinations/kalpitiya)', 'October–March', 'Spinner dolphins in the north-west. Sperm whales are also possible in March.'],
            ] },
            { type: 'heading', text: 'Mirissa or Trincomalee in March?' },
            { type: 'paragraph', text: "March falls in both blue whale windows. If your route already includes [Galle Fort](/destinations/galle) and the south coast, stay in Mirissa. If you are travelling from the Cultural Triangle to the east coast, ask about Trincomalee first. Crossing the island for a second departure takes time you could spend keeping a spare morning free at one harbour." },
            { type: 'heading', text: 'What if you travel in August or September?' },
            { type: 'paragraph', text: "Ask a local operator about recent trips and sea conditions before you change your route. If your dates are fixed, choose a coast you would enjoy even if the boat stays in port. Our [month-by-month Sri Lanka guide](/blog/best-time-to-visit-sri-lanka) can help you plan the rest of the trip." },
            { type: 'heading', text: 'A morning on the water in Mirissa' },
            { type: 'paragraph', text: "Build your day around the return time. On our Coastal Escape route we allow about three hours for the boat trip, but the boat may travel farther offshore or return late. Ask for the harbour meeting point, check-in time and expected return before arranging your next transfer." },
            { type: 'paragraph', text: "Pack sun protection, water and a splashproof bag. Keep your eyes on the horizon between sightings. A puff of spray may be the first sign of a whale, followed by a curved back that disappears as quietly as it arrived." },
            { type: 'heading', text: 'How to choose a responsible boat operator' },
            { type: 'paragraph', text: "Before paying, ask whether the vessel is registered, who will guide the trip and whether there are life jackets in the right sizes for everyone in your group. Ask what the crew does when other boats gather around one animal. Look for a crew that gives whales room, avoids cutting across their path and is willing to move away." },
            { type: 'paragraph', text: "Find out what happens if the sailing is cancelled and what happens if the boat goes out but no whales appear. Those are different situations. Ask for both policies in writing, especially if you have just one morning available." },
            { type: 'heading', text: 'How to leave room for a second morning' },
            { type: 'paragraph', text: "If the boat trip is a priority, ask us to schedule it early in your beach stay. A second morning gives you another chance if the first sailing is cancelled. For a longer holiday, see the [14-day Sri Lanka itinerary](/itineraries/14-days) and tell us which nights you can move." },
        ],
        faq: [
            { question: 'What is the best time for whale watching in Sri Lanka?', answer: 'For blue whales, consider Mirissa from December to March and Trincomalee from March to July. Confirm the sailing schedule with the operator before booking.' },
            { question: 'Where can I see dolphins in Sri Lanka?', answer: 'Kalpitiya is a good choice for spinner dolphins from October to March. You may also encounter dolphins on a whale watching trip from Mirissa.' },
            { question: 'Can I go whale watching on the day I fly home?', answer: 'Check your flight time, the expected boat return and the drive to the airport together. If a late return would put your flight at risk, ask to move the boat trip to an earlier morning.' },
            { question: 'What does a private tour quote include?', answer: 'Ask for the boat ticket, harbour transfer and any entrance fees to be listed separately. A private vehicle on land does not automatically mean a private boat at sea.' },
            { question: 'Are whale sightings guaranteed?', answer: 'No. A boat can sail in good conditions without finding whales. Check the operator’s rebooking terms before you pay.' },
        ],
    },
    {
        id: 'tea', datePublished: '2026-02-05', dateModified: '2026-12-13', category: 'Nature', categoryColor: '#52B788',
        title: 'Tea Trails in Nuwara Eliya: Estate Walks, Best Time & Tips',
        excerpt: "Walk Nuwara Eliya's tea trails, visit Pedro Estate and Lovers Leap Falls — best time, walking tips and how to add tea country to your tour.",
        image: '/assets/hill-country-home-1.webp', author: 'Priya Jay', date: 'Feb 5, 2026', readTime: '7 min', featured: false,
        tourLink: '/tours/highland-retreat',
        body: [
            { type: 'intro', text: "Above 1,800 metres, where the air turns crisp and the green deepens to emerald, lies Sri Lanka's tea country — a patchwork of manicured estates, cloud forest and colonial bungalows unchanged since the 1880s. Walking these trails is stepping into a living painting." },
            { type: 'heading', text: 'Pedro Estate Walk' },
            { type: 'paragraph', text: "Begin at the Pedro Tea Factory — one of the oldest in the region — and wind through hectares of clipped tea bushes that cascade down the hillside. Pluckers in bright saris move rhythmically between the rows, their fingers selecting only the bud and two leaves that define Ceylon's finest orange pekoe." },
            { type: 'heading', text: 'Lovers Leap Waterfall' },
            { type: 'paragraph', text: "A hidden trail from the factory leads to this 30-metre cascade, named after a local legend of star-crossed lovers. The mist from the falls catches the morning light, creating miniature rainbows that dance above the tea bushes below." },
            { type: 'heading', text: 'The Hill Club Experience' },
            { type: 'paragraph', text: "End your day with afternoon tea at the legendary Hill Club, where jacket-and-tie dress codes persist, fires crackle in stone hearths, and the scones arrive with clotted cream and locally made strawberry preserve. Time, quite literally, stands still." },
            { type: 'heading', text: 'Best Time to Walk the Tea Trails' },
            { type: 'paragraph', text: "Nuwara Eliya is cool all year — this is Sri Lanka's 'little England', and nights can feel properly cold. The driest, clearest months are roughly December to April, when mornings are bright and the views across the estates are at their best. Walk early in the day: mist and light rain often roll in by afternoon, especially from about May to September. Whenever you come, bring layers and a light rain jacket." },
            { type: 'heading', text: 'Walking Tips' },
            { type: 'paragraph', text: "Most estate walks are gentle rather than hard — estate roads and grassy paths between the tea bushes, with some short climbs for the viewpoints. Comfortable walking shoes are enough; the paths can be muddy after rain. Ask before photographing the tea pluckers up close, and always greet people with a smile — a small tip is appreciated if someone poses for you. Factory tours usually end with a tasting, so leave time to try a fresh cup where it was made." },
            { type: 'heading', text: 'Add Tea Country to Your Trip' },
            { type: 'paragraph', text: "Tea country pairs naturally with Kandy, Horton Plains and Ella. Our [Sri Lanka hill country tour](/tours/highland-retreat) spends seven days in the highlands, and the same route is laid out day by day in our [Sri Lanka itinerary 7 days](/itineraries/7-days). With more time, tea country also sits happily inside a longer island route — [plan my trip](/#contact) and tell us how many days you have." },
            { type: 'quote', text: "Tea is not just a beverage here — it is the landscape, the livelihood, and the soul of the highlands." },
        ],
    },
    {
        id: 'galle', datePublished: '2026-01-28', category: 'Heritage', categoryColor: '#9B7EBD',
        title: 'Galle Fort After Dark: A Colonial Time Capsule',
        excerpt: 'When day-trippers leave, the old Dutch fort transforms into candlelit tables and sea breezes.',
        image: '/assets/galle-1.webp', author: 'Amara Perera', date: 'Jan 28, 2026', readTime: '4 min', featured: false,
        tourLink: '/tours/coastal-escape',
        body: [
            { type: 'intro', text: "By day, Galle Fort bustles with tourists, gem sellers and tuk-tuks. But after 6 PM, when the last tour bus rumbles out through the Main Gate, a remarkable transformation begins. The 400-year-old Dutch colonial fortress becomes an intimate, candlelit village where you can hear the Indian Ocean lapping at the ramparts." },
            { type: 'heading', text: 'Sunset at Flag Rock' },
            { type: 'paragraph', text: "Walk along the southern rampart to Flag Rock, where locals and visitors gather on the grassy bastions to watch the sun melt into the Indian Ocean. Street vendors sell roasted corn and ice cream. It is the most democratic, most beautiful sunset viewpoint on the island." },
            { type: 'heading', text: 'The Dining Scene' },
            { type: 'paragraph', text: "Inside the fort walls, a constellation of restaurants has quietly become one of Sri Lanka's finest dining districts. From Michelin-trained chefs serving contemporary Sri Lankan cuisine in restored Dutch warehouses, to tiny hole-in-the-wall roti shops, the range is extraordinary." },
            { type: 'heading', text: 'Midnight Rampart Walk' },
            { type: 'paragraph', text: "After dinner, walk the full circuit of the ramparts under starlight. The lighthouse beam sweeps across the dark water every few seconds. The only sounds are waves, cicadas, and your own footsteps on 17th-century stone. It is one of the most atmospheric experiences in all of South Asia." },
            { type: 'paragraph', text: "Galle makes a gentle final chapter to a Sri Lanka trip. It is the last stop before the beach days in our [Sri Lanka itinerary 10 days](/itineraries/10-days), and a highlight of our [Coastal Escape beach holiday](/tours/coastal-escape)." },
            { type: 'quote', text: "Galle Fort doesn't belong to any century. It is timeless — and it is most itself after dark." },
        ],
    },
];

export function getBlogPostById(id: string): BlogPost | undefined {
    return blogPosts.find((post) => post.id === id)
}
