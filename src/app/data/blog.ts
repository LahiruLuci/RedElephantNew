// Blog posts. Content moved verbatim from src/app/components/TravelBlog.tsx
// (the homepage blog section) so the /blog article pages share the same data.
// The only addition is datePublished, the ISO form of each post's own stated date.

export type BlogBodyBlock = { type: 'intro' | 'heading' | 'paragraph' | 'quote'; text: string }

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
    readTime: string
    featured: boolean
    tourLink: string
    body: BlogBodyBlock[]
}

export const blogPosts: BlogPost[] = [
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
            { type: 'quote', text: "Stand at the summit at dawn and you understand why Kasyapa chose this rock — it is not a fortress, it is a throne in the sky." },
        ],
    },
    {
        id: 'whales', datePublished: '2026-02-12', category: 'Wildlife', categoryColor: '#D4842A',
        title: '10 Best Whale Watching Spots in Sri Lanka',
        excerpt: 'Blue whales just kilometres from shore — we reveal the secret coves where marine giants gather.',
        image: '/assets/kalpitiya-dolphin.webp', author: 'Ravi Silva', date: 'Feb 12, 2026', readTime: '5 min', featured: false,
        tourLink: '/tours/wildlife-safari',
        body: [
            { type: 'intro', text: "Sri Lanka is one of the very few places on Earth where you can see the largest animal that has ever lived — the blue whale — from a small boat just 5 kilometres offshore. The deep continental shelf drops sharply along the island's southern coast, creating a superhighway for migrating cetaceans." },
            { type: 'heading', text: 'Mirissa: The Classic Choice' },
            { type: 'paragraph', text: "Between November and April, Mirissa harbour becomes the whale-watching capital of Asia. Early-morning departures take you to the feeding grounds within an hour. Blue whales, sperm whales, Bryde's whales and playful pods of spinner dolphins are regularly sighted." },
            { type: 'heading', text: 'Trincomalee: The Eastern Secret' },
            { type: 'paragraph', text: "From May to September, when the monsoon shifts, the action moves to the east coast. Trincomalee's deep natural harbour has been a naval asset for centuries — and it sits right on the whale migration route. Fewer boats, fewer tourists, equally spectacular encounters." },
            { type: 'heading', text: 'Kalpitiya: Dolphins by the Thousand' },
            { type: 'paragraph', text: "The shallow waters of Kalpitiya lagoon host what is arguably the largest concentration of spinner dolphins in the world. Pods of 500–1,000 animals are common. On exceptional days, the ocean surface erupts with over 2,000 dolphins leaping in unison — an unforgettable spectacle." },
            { type: 'quote', text: "In Sri Lanka, you don't chase the whales. You wait, and the ocean delivers them to you." },
        ],
    },
    {
        id: 'tea', datePublished: '2026-02-05', category: 'Nature', categoryColor: '#52B788',
        title: 'The Tea Trails of Nuwara Eliya',
        excerpt: 'Walk through a living landscape — misty ridges, silver cascades and the scent of fresh-plucked Pekoe.',
        image: '/assets/hill-country-home-1.webp', author: 'Priya Jay', date: 'Feb 5, 2026', readTime: '6 min', featured: false,
        tourLink: '/tours/highland-retreat',
        body: [
            { type: 'intro', text: "Above 1,800 metres, where the air turns crisp and the green deepens to emerald, lies Sri Lanka's tea country — a patchwork of manicured estates, cloud forest and colonial bungalows unchanged since the 1880s. Walking these trails is stepping into a living painting." },
            { type: 'heading', text: 'Pedro Estate Walk' },
            { type: 'paragraph', text: "Begin at the Pedro Tea Factory — one of the oldest in the region — and wind through hectares of clipped tea bushes that cascade down the hillside. Pluckers in bright saris move rhythmically between the rows, their fingers selecting only the bud and two leaves that define Ceylon's finest orange pekoe." },
            { type: 'heading', text: 'Lovers Leap Waterfall' },
            { type: 'paragraph', text: "A hidden trail from the factory leads to this 30-metre cascade, named after a local legend of star-crossed lovers. The mist from the falls catches the morning light, creating miniature rainbows that dance above the tea bushes below." },
            { type: 'heading', text: 'The Hill Club Experience' },
            { type: 'paragraph', text: "End your day with afternoon tea at the legendary Hill Club, where jacket-and-tie dress codes persist, fires crackle in stone hearths, and the scones arrive with clotted cream and locally made strawberry preserve. Time, quite literally, stands still." },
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
            { type: 'quote', text: "Galle Fort doesn't belong to any century. It is timeless — and it is most itself after dark." },
        ],
    },
];

export function getBlogPostById(id: string): BlogPost | undefined {
    return blogPosts.find((post) => post.id === id)
}
