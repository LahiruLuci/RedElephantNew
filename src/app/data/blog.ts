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
        id: 'whales', datePublished: '2026-02-12', dateModified: '2026-12-13', category: 'Wildlife', categoryColor: '#D4842A',
        title: 'Best Whale Watching in Sri Lanka: Mirissa Season & Tips',
        excerpt: 'Blue whales in Mirissa from November to April. Compare Mirissa, Trincomalee and Kalpitiya — best months, boat times and ethical tips.',
        image: '/assets/kalpitiya-dolphin.webp', author: 'Ravi Silva', date: 'Feb 12, 2026', readTime: '8 min', featured: false,
        tourLink: '/tours/coastal-escape',
        body: [
            { type: 'intro', text: "The best whale watching in Sri Lanka is from Mirissa, on the south coast, between November and April — December to March is the peak. That is when calm seas and deep water close to shore bring blue whales, the largest animal that has ever lived, within an easy boat ride of the harbour. Visiting between May and August instead? Go to Trincomalee on the east coast. And if huge dolphin pods are your dream, choose Kalpitiya in the north-west. This guide compares all three, so you can pick the right coast for your travel dates." },
            { type: 'heading', text: 'Quick Answer: Where to Go, and When' },
            { type: 'paragraph', text: "Sri Lanka's two monsoons take turns. When the south coast is calm (November to April), the east coast is rough, and the other way round from about May to September. So there is almost always one coast in season — you just need to be on the right side of the island." },
            { type: 'table', headers: ['Place', 'Season', 'Best months', 'What you may see', 'Boat trip'], rows: [
                ['Mirissa (south coast)', 'November–April', 'December–March', 'Blue whales, sperm whales, Bryde\'s whales, spinner dolphins', 'About 3–5 hours, boats leave around 6:30 AM'],
                ['Trincomalee (east coast)', 'About April–September', 'May–August', 'Sperm whales, blue whales, dolphins', 'About 2–3 hours, small boats'],
                ['Kalpitiya (north-west)', 'November–April', 'December–March', 'Very large spinner dolphin pods; whales are a bonus, most likely February–March', 'Morning boats, from about 7:00 AM'],
            ] },
            { type: 'heading', text: 'Mirissa: The Classic Choice' },
            { type: 'paragraph', text: "Mirissa is the whale-watching capital of Sri Lanka. The continental shelf drops steeply just off the southern tip of the island, so deep water — and the whales that feed there — is close to shore. Boats leave Mirissa harbour early, usually around 6:30 AM, and most trips last three to five hours. In peak season, blue whales are seen on most trips, often with sperm whales, Bryde's whales and playful spinner dolphins along the way." },
            { type: 'paragraph', text: "Because Mirissa is famous, it is also busy. Many boats leave the same small harbour, so choose your operator with care (more on that below). Staying a night or two in Mirissa makes the early start easy — our [Coastal Escape beach holiday](/tours/coastal-escape) is built around this coast, and whale watching in Mirissa is also a highlight of our [Sri Lanka itinerary 10 days](/itineraries/10-days)." },
            { type: 'heading', text: 'Trincomalee: The East Coast Season' },
            { type: 'paragraph', text: "From about May to August, when the south-west monsoon makes the south coast rough, the action moves east. Trincomalee has one of the deepest natural harbours in the world, and the deep water is very close to shore, so trips are shorter — usually two to three hours on small boats carrying only a handful of guests. Sperm whales are the special sighting here, sometimes in groups, with blue whales and dolphins also possible. Published season dates for Trincomalee vary between sources, so treat the shoulder months (April, September, October) as uncertain and ask before you book." },
            { type: 'heading', text: 'Kalpitiya: Dolphins by the Hundred' },
            { type: 'paragraph', text: "Kalpitiya, on the north-west coast, is famous less for whales and more for dolphins — on a good morning you may see spinner dolphins in pods of several hundred, sometimes far more, leaping and spinning around the boat. The season runs from November to April, with boats leaving from about 7:00 AM. Sperm and blue whales do appear here, most likely in February and March, but think of them as a lucky bonus rather than the main event." },
            { type: 'heading', text: 'What You Might See' },
            { type: 'paragraph', text: "The blue whale is the star: up to about 30 metres long, it surfaces with a tall spout of spray, shows its long blue-grey back, then often lifts its tail fluke as it dives. Sperm whales are smaller and darker, with a distinctive square head. Bryde's whales are slimmer and faster. Spinner dolphins are the most reliable sighting of all — small, joyful and famous for leaping out of the water and spinning in the air." },
            { type: 'paragraph', text: "One honest warning: whales are wild animals, and no honest operator can guarantee a sighting. In peak season your chances from Mirissa are very good, but some mornings the ocean keeps its secrets. Dolphins, happily, are seen on most trips." },
            { type: 'heading', text: 'Practical Tips Before You Go' },
            { type: 'paragraph', text: "Expect an early start and a long morning on open water. Eat a light breakfast, and if you get seasick, take a motion-sickness tablet before you board — not after you start to feel ill. Sitting in the middle of the boat, in the fresh air, with your eyes on the horizon also helps. Bring a hat, sunscreen, sunglasses and a light jacket for the cool early start, plus a camera with a zoom lens if you have one. Make sure everyone gets a life jacket and a short safety briefing before the boat leaves. If you are pregnant or travelling with very young children, check with a doctor before a long trip on open water." },
            { type: 'heading', text: 'Watching Whales Responsibly' },
            { type: 'paragraph', text: "Sri Lanka has clear rules for whale watching. Under the Sea Mammals Regulations, boats must slow down as they approach, switch the engine off 100 metres from a whale, and never come closer than that — 50 metres for dolphins. Boats must not chase the animals, cut in front of them, or block their path. Swimming or snorkelling with whales is against the law in Sri Lanka, so never book a 'swim with whales' trip, whatever the seller promises." },
            { type: 'paragraph', text: "Choose a licensed boat whose crew explains these rules before you leave and talks about keeping distance, not about guarantees. If your boat chases a whale or cuts in front of it, ask the crew to stop. The whales were here first — a respectful trip is also a better trip, because calm animals stay at the surface longer." },
            { type: 'heading', text: 'Add Whale Watching to Your Sri Lanka Trip' },
            { type: 'paragraph', text: "Whale watching fits beautifully into a south-coast stay. Our [Coastal Escape](/tours/coastal-escape) spends five days along this coast — Hikkaduwa, Galle, Mirissa and Unawatuna — so the early boat start is easy. With more time, our [Sri Lanka itinerary 10 days](/itineraries/10-days) ends with a beach day and whale watching in Mirissa, and our [Sri Lanka itinerary 14 days](/itineraries/14-days) gives you the whole island, coast included. Tell us your dates and we will plan the route around the right coast for the season — [plan my trip](/#contact) and we will take it from there." },
            { type: 'quote', text: "In Sri Lanka, you don't chase the whales. You wait, and the ocean delivers them to you." },
        ],
        faq: [
            { question: 'What is the best time for whale watching in Sri Lanka?', answer: 'From Mirissa on the south coast, November to April, with December to March the peak. From Trincomalee on the east coast, about May to August is most reliable. Kalpitiya dolphin trips run November to April.' },
            { question: 'Where is the best place to see blue whales in Sri Lanka?', answer: 'Mirissa, on the south coast, in season (November to April). Deep water is close to shore there, so blue whales feed within an easy boat ride of the harbour. Trincomalee is the better choice from about May to August.' },
            { question: 'How long is a whale watching trip from Mirissa?', answer: 'Usually three to five hours. Boats leave Mirissa harbour early, around 6:30 AM, because the sea is calmest in the morning. Trincomalee trips are shorter, about two to three hours.' },
            { question: 'Are whale sightings guaranteed?', answer: 'No. Whales are wild animals, and no honest operator can guarantee them. In peak season from Mirissa your chances are very good, and dolphins are seen on most trips, but some mornings there are no whales.' },
            { question: 'Can I swim with whales in Sri Lanka?', answer: 'No. Swimming or snorkelling with whales is against the law in Sri Lanka. Boats must stay at least 100 metres from whales (50 metres from dolphins) with the engine off. Never book a swim-with-whales trip.' },
            { question: 'What should I bring on a whale watching boat?', answer: 'A hat, sunscreen, sunglasses, a light jacket for the early start, and a camera with a zoom lens if you have one. If you get seasick, take a motion-sickness tablet before boarding and eat only a light breakfast.' },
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
