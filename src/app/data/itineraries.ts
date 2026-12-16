// Itinerary pages (SEO Phase 3). Every day, activity and claim below traces
// to src/app/data/packages.ts — either verbatim (7-day Highland Retreat,
// and the individual source days) or, for the 14-day page, the Honeymoon
// Bliss route rewritten in neutral general-traveller wording (no champagne,
// couples rituals, villas or anniversary gifts — places and activities only).
// Nothing here invents a route, activity, hotel, price or review.

import { getPackageById, type DayItinerary, type FaqItem } from './packages'

export interface ItineraryDay {
  day: number
  title: string
  description: string
  highlights: string[]
  image?: string
  location?: string
  activity?: string
}

export interface ItineraryLink {
  label: string
  href: string
}

export interface RouteTableRow {
  day: number
  base: string
  highlights: string
  drive: string
}

export interface GuideSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface Itinerary {
  id: '7-days' | '10-days' | '14-days'
  days: number
  title: string
  tagline: string
  heroImage: string
  intro: string
  route: string
  bestTime: string
  departures: string
  daysList: ItineraryDay[]
  faqs: FaqItem[]
  // Only the 7-day page has a bookable tour with a published price.
  // The 10-day and 14-day routes are tailor-made: price on request.
  bookableTour?: {
    href: string
    label: string
    price: number
    priceLabel: string
    rating: number
    reviews: number
  }
  priceNote?: string
  relatedTours: ItineraryLink[]
  relatedDestinations: ItineraryLink[]
  // Phase 14 (14-day page only so far): route-at-a-glance table, extra
  // guide sections, blog links and a Plan My Trip + WhatsApp CTA.
  routeTable?: RouteTableRow[]
  guideSections?: GuideSection[]
  relatedArticles?: ItineraryLink[]
  enhancedCta?: boolean
}

function toDay(d: DayItinerary): ItineraryDay {
  return {
    day: d.day,
    title: d.title,
    description: d.description,
    highlights: d.highlights,
    image: d.image,
    location: d.location,
    activity: d.activity,
  }
}

const highland = getPackageById('highland-retreat')!
const cultural = getPackageById('cultural-classic')!

// --- 10-day, day 9: Galle → Mirissa beach day.
// Built from Coastal Escape day 3 ("continuing to the pristine bay of
// Mirissa", "Mirissa beach sunset") and Honeymoon Bliss day 9
// ("relax on the golden sand" in Mirissa). Accommodation/meals are
// Coastal Escape day 3's own, so they are not shown here — day cards
// show title, description and highlights only.
const tenDay9: ItineraryDay = {
  day: 9,
  title: 'Galle → Mirissa Beach Day',
  description:
    'Drive along the palm-fringed southern coast from Galle to the pristine bay of Mirissa. Spend the afternoon relaxing on the golden sand as the sun sets over the Indian Ocean.',
  highlights: ['Southern coastal drive', 'Mirissa beach sunset', 'Golden sand relaxation'],
  image: '/assets/mirissa-1.webp',
  location: 'Galle / Mirissa',
  activity: 'Beach Day',
}

// --- 10-day, day 10: whale watching + departure.
// Description is Coastal Escape day 4 (whale watching) + day 5
// ("transfer north to Colombo airport" for departure).
const tenDay10: ItineraryDay = {
  day: 10,
  title: 'Mirissa Whale Watching → Departure',
  description:
    "Set sail at dawn on a 3-hour whale watching expedition — Mirissa is the world's premier blue whale site, with sightings almost guaranteed between November and April. Spot blue whales, sperm whales, spinner dolphins and flying fish. After a final morning on the beach, your driver transfers you north to Colombo airport for departure.",
  highlights: ['Blue whale watching (3h boat trip)', 'Spinner dolphin encounters', 'Airport departure transfer'],
  image: '/assets/tour-package-images/whale-watching.webp',
  location: 'Mirissa / Airport',
  activity: 'Whale Watching & Departure',
}

// --- 14-day, days 1–7 and 9–10, 12–14: Honeymoon Bliss days 1–12,
// rewritten for general travellers. Each keeps the same places and
// activities; only honeymoon-specific wording was removed (champagne,
// couples rituals, private villas, anniversary gifts, "romantic").
const fourteenDays: ItineraryDay[] = [
  {
    day: 1,
    title: 'Arrival → Negombo',
    description:
      'Your private driver greets you at Bandaranaike International Airport and transfers you to your beachside hotel in Negombo. Enjoy a sunset dinner at the water\u2019s edge.',
    highlights: ['Private airport welcome', 'Beachside hotel arrival', 'Sunset dinner on beach terrace'],
    image: '/assets/negombo-1.webp',
    location: 'Negombo',
    activity: 'Arrival & Relaxation',
  },
  {
    day: 2,
    title: 'Cultural Triangle — Sigiriya',
    description:
      'Journey inland to the Cultural Triangle. Check into your eco-lodge offering uninterrupted views of the Sigiriya Rock Fortress. Afternoon spa treatment followed by dinner in the jungle.',
    highlights: ['Cultural Triangle scenic drive', 'Eco-lodge check-in', 'Jungle dinner'],
    image: '/assets/culture-package/sigiriya.webp',
    location: 'Sigiriya',
    activity: 'Jungle Retreat',
  },
  {
    day: 3,
    title: 'Hot Air Ballooning & Ancient Ruins',
    description:
      'Rise before dawn to take to the skies in a hot air balloon, drifting silently over jungle canopies and ancient lakes as the sun rises. Celebrate landing with breakfast. Later, climb the magnificent Sigiriya Rock Palace.',
    highlights: ['Sunrise Hot Air Balloon flight', 'Landing breakfast', 'Sigiriya Rock Fortress climb'],
    image: '/assets/tour-package-images/hot-air-ballonning.webp',
    location: 'Cultural Triangle',
    activity: 'Aerial Adventure',
  },
  {
    day: 4,
    title: 'Temple of the Tooth → Kandy',
    description:
      'Travel to Kandy, the hill capital cradled by mountains. Visit the golden-roofed Temple of the Tooth during the evening ceremony. Enjoy dinner overlooking Kandy Lake as the city illuminates.',
    highlights: ['Temple of the Tooth ceremony', 'Kandy Lake sunset walk', 'Dinner over the lake'],
    image: '/assets/kandy/kandy-1.webp',
    location: 'Kandy',
    activity: 'Heritage',
  },
  {
    day: 5,
    title: 'Nuwara Eliya — "Little England"',
    description:
      'Wind your way up into the cool, misty highlands clothed in emerald tea estates. Arrive in Nuwara Eliya and enjoy a traditional British high tea at the Grand Hotel, followed by a boat ride on Lake Gregory.',
    highlights: ['Mountain switchback drive', 'Grand Hotel High Tea', 'Lake Gregory boat ride'],
    image: '/assets/tour-package-images/nuwara-eliya.webp',
    location: 'Nuwara Eliya',
    activity: 'Highland Serenity',
  },
  {
    day: 6,
    title: 'Scenic Train to Ella',
    description:
      'Board Sri Lanka\u2019s most famous train in a first-class reserved carriage. Watch the world transform from tropical lowland to misty mountain passes. A pre-packed picnic hamper makes the journey yours.',
    highlights: ['First-class reserved train carriage', 'Picnic hamper', 'Ella mountain arrival'],
    image: '/assets/tour-package-images/nine-arch-with-train.webp',
    location: 'Ella',
    activity: 'Iconic Train Ride',
  },
  {
    day: 7,
    title: 'Ella Mountain Vistas',
    description:
      'A relaxed morning. Enjoy a massage at the resort spa overlooking the Ella Gap. In the late afternoon, take a gentle walk to the Nine Arch Bridge to watch the evening train cross the colonial viaduct.',
    highlights: ['Spa morning', 'Nine Arch Bridge', 'Sunset at Ella Gap'],
    image: '/assets/tour-category/ella-mountain-vistas.webp',
    location: 'Ella Mountain',
    activity: 'Leisure & Vistas',
  },
  // Day 8: extra Ella day — Highland Retreat day 5, verbatim.
  toDay(highland.itinerary[4]),
  {
    day: 9,
    title: 'Yala Safari Glamping',
    description:
      'Descend to the deep south and check into a tented lodge on the edge of Yala National Park. Embark on a sunset open-top 4WD leopard safari, returning to a bush dinner under the stars illuminated by lanterns.',
    highlights: ['Tented lodge check-in', 'Evening 4WD leopard safari', 'Lantern-lit bush dinner'],
    image: '/assets/tour-package-images/Yala-Luxury-Safari-Glamping.webp',
    location: 'Yala',
    activity: 'Wildlife Glamping',
  },
  {
    day: 10,
    title: 'Yala → Mirissa Beach',
    description:
      'Wake to the sounds of the jungle. Travel west along the beautiful southern coastline to Mirissa. Check into your beach hotel with an ocean-facing infinity pool. The afternoon is entirely yours to relax on the golden sand.',
    highlights: ['Coastal drive', 'Beach hotel check-in', 'Infinity pool relaxation'],
    image: '/assets/sunandsand/mirissa-sri-lanka-gallery-1.webp',
    location: 'Mirissa',
    activity: 'Coast Arrival',
  },
  // Day 11: extra beach day — Coastal Escape days 4–5 (Unawatuna's
  // "most beautiful cove", "shallow turquoise waters", "fresh seafood dinner").
  {
    day: 11,
    title: 'Mirissa → Unawatuna Beach Day',
    description:
      'A slow beach day on the south coast. Take a short drive to Unawatuna — arguably Sri Lanka\u2019s most beautiful cove, framed by jungle-clad headlands and shallow turquoise waters. Enjoy a dip in the ocean and a fresh seafood dinner as the sun sets.',
    highlights: ['Unawatuna golden beach', 'Ocean swim', 'Fresh seafood dinner'],
    image: '/assets/unawatuna-beach-1.webp',
    location: 'Mirissa / Unawatuna',
    activity: 'Beach Day',
  },
  {
    day: 12,
    title: 'Catamaran & Whales',
    description:
      'A sunrise catamaran sail to watch majestic blue whales in the deep Indian Ocean. Return for lunch and a full-body Ayurvedic ritual under a palm-thatch pavilion.',
    highlights: ['Catamaran whale watching', 'Ayurvedic ritual', 'Beachside lunch'],
    image: '/assets/tour-package-images/whale-watching.webp',
    location: 'Indian Ocean',
    activity: 'Ocean Majesty',
  },
  {
    day: 13,
    title: 'Galle Fort → Farewell',
    description:
      'Stroll the 17th-century ramparts of Galle Fort, stopping at boutique jewellers and French-pastry cafés. Return to your hotel for a farewell multi-course dinner on the beach.',
    highlights: ['Galle Fort walk', 'Boutique shopping', 'Farewell beach dinner'],
    image: '/assets/honeymoon-in-beach.webp',
    location: 'Galle Fort & Beach',
    activity: 'Heritage',
  },
  {
    day: 14,
    title: 'Farewell → Departure',
    description:
      'A final breakfast overlooking the ocean before your private driver transfers you to Colombo airport via the expressway.',
    highlights: ['Final breakfast', 'Private driver airport transfer'],
    image: '/assets/tour-package-images/katunayake-air-port.webp',
    location: 'Airport',
    activity: 'Departure',
  },
]

export const itineraries: Record<string, Itinerary> = {
  '7-days': {
    id: '7-days',
    days: 7,
    title: 'Sri Lanka Itinerary 7 Days',
    tagline: 'Hill Country, Culture & Coast',
    heroImage: highland.heroImage,
    // Highland Retreat overview, verbatim.
    intro: highland.overview,
    route: 'Kandy → Nuwara Eliya → Horton Plains → Ella → Colombo',
    bestTime: highland.bestTime,
    departures: highland.departures,
    // Highland Retreat day-by-day, verbatim (same objects).
    daysList: highland.itinerary.map(toDay),
    faqs: highland.faq ?? [],
    bookableTour: {
      href: '/tours/highland-retreat',
      label: 'Highland Retreat',
      price: highland.price,
      priceLabel: highland.priceLabel,
      rating: highland.rating,
      reviews: highland.reviews,
    },
    relatedTours: [
      { label: 'Highland Retreat — 7 Days', href: '/tours/highland-retreat' },
      { label: 'Cultural Classic — 9 Days', href: '/tours/cultural-classic' },
    ],
    relatedDestinations: [
      { label: 'Kandy', href: '/destinations/kandy' },
      { label: 'Nuwara Eliya', href: '/destinations/nuwaraeliya' },
      { label: 'Ella', href: '/destinations/ella' },
      { label: 'Horton Plains', href: '/destinations/hortonplains' },
    ],
  },
  '10-days': {
    id: '10-days',
    days: 10,
    title: 'Sri Lanka Itinerary 10 Days',
    tagline: 'The Classic First-Timer Route',
    heroImage: cultural.heroImage,
    // Cultural Classic overview, verbatim, plus one sentence explaining
    // the added beach day (the combination is the new part). The overview
    // says "9-day loop" for the 9-day tour, so it is reworded to 10-day
    // here — the tour page itself keeps "9-day".
    intro: `${cultural.overview.replace('sweeping 9-day loop', 'sweeping 10-day loop')}\n\nThis 10-day version follows the same grand circle, then adds one slow day at the end: a beach day in Mirissa, with a dawn whale-watching sail before your flight home.`,
    route: 'Negombo → Anuradhapura → Sigiriya → Kandy → Hatton → Yala → Galle → Mirissa',
    bestTime: cultural.bestTime,
    departures: cultural.departures,
    // Cultural Classic days 1–8 verbatim. Its day 9 was a departure day
    // ("Galle → Airport Departure") — the trip continues instead, so the
    // departure moves to day 10 and days 9–10 are the Mirissa beach days.
    daysList: [...cultural.itinerary.slice(0, 8).map(toDay), tenDay9, tenDay10],
    faqs: (cultural.faq ?? []).filter((f) =>
      [
        'Can I climb Sigiriya if I have a fear of heights?',
        'Is this tour suitable for children?',
        'Is the tour operated privately or in a group?',
      ].includes(f.question),
    ),
    priceNote: 'This 10-day route is tailor-made — price on request. Ask us for a quote for your dates.',
    relatedTours: [
      { label: 'Cultural Classic — 9 Days', href: '/tours/cultural-classic' },
      { label: 'Coastal Escape — 5 Days', href: '/tours/coastal-escape' },
    ],
    relatedDestinations: [
      { label: 'Sigiriya', href: '/destinations/sigiriya' },
      { label: 'Kandy', href: '/destinations/kandy' },
      { label: 'Yala', href: '/destinations/yala' },
      { label: 'Galle', href: '/destinations/galle' },
      { label: 'Mirissa', href: '/destinations/mirissa' },
    ],
  },
  '14-days': {
    id: '14-days',
    days: 14,
    title: 'Sri Lanka Itinerary 14 Days',
    tagline: 'The Full Island, Unhurried',
    heroImage: '/assets/tour-package-images/nine-arch-with-train.webp',
    intro:
      'This Sri Lanka itinerary for 14 days is the full island at an unhurried pace, made for first-time visitors who want to see everything without rushing: the ancient cities of the Cultural Triangle, a sunrise hot air balloon over Sigiriya, Kandy and the tea highlands by scenic train, three slow days in Ella, leopard country in Yala, and the south coast beaches of Mirissa, Unawatuna and Galle. It suits couples, families and small groups, and it works just as well for a honeymoon as for a general holiday.\n\nThe route starts at Colombo airport (first night in nearby Negombo) and ends back at the airport, travelling in one big loop with a private vehicle and driver throughout — no group, no fixed departure dates. Extra days in Ella and on the beach keep driving days short, and every part can be customised. Below is the route at a glance, then the day-by-day plan.',
    route: 'Negombo → Sigiriya → Kandy → Nuwara Eliya → Ella → Yala → Mirissa → Galle',
    bestTime: 'Year-round (November – April for best hot air ballooning & south coast)',
    departures: 'Any date — fully private',
    daysList: fourteenDays,
    // Drive times are approximate ranges cross-checked 16 Dec 2026 against
    // current operator drive-time guides (see Phase 14 report). Sri Lanka
    // roads are slow and winding outside the expressways, so ranges are
    // honest rather than optimistic.
    routeTable: [
      { day: 1, base: 'Negombo', highlights: 'Airport welcome, beachside hotel, sunset dinner', drive: 'Airport → Negombo: about 20–30 min' },
      { day: 2, base: 'Sigiriya', highlights: 'Drive inland to the Cultural Triangle, eco-lodge with Sigiriya views', drive: 'Negombo → Sigiriya: about 3.5–4.5 hrs' },
      { day: 3, base: 'Sigiriya', highlights: 'Sunrise hot air balloon, Sigiriya Rock Fortress climb', drive: 'Local day, no long drive' },
      { day: 4, base: 'Kandy', highlights: 'Temple of the Tooth evening ceremony, Kandy Lake', drive: 'Sigiriya → Kandy: about 2.5–3.5 hrs' },
      { day: 5, base: 'Nuwara Eliya', highlights: 'Tea country switchbacks, Grand Hotel high tea, Lake Gregory', drive: 'Kandy → Nuwara Eliya: about 3 hrs' },
      { day: 6, base: 'Ella', highlights: 'Scenic hill-country train to Ella', drive: 'Train about 2.5–3.5 hrs; your driver meets you in Ella' },
      { day: 7, base: 'Ella', highlights: 'Slow morning, Nine Arch Bridge at sunset', drive: 'Local day, no long drive' },
      { day: 8, base: 'Ella', highlights: "Little Adam's Peak, Nine Arch Bridge, Ravana Falls", drive: 'Local day, no long drive' },
      { day: 9, base: 'Yala', highlights: 'Descend to the south, evening 4WD leopard safari', drive: 'Ella → Yala: about 2.5–3 hrs' },
      { day: 10, base: 'Mirissa', highlights: 'Southern coastal drive, beach hotel, golden sand', drive: 'Yala → Mirissa: about 2.5–3 hrs' },
      { day: 11, base: 'Mirissa', highlights: 'Unawatuna beach day, ocean swim, seafood dinner', drive: 'Mirissa ↔ Unawatuna: about 30–45 min each way' },
      { day: 12, base: 'Mirissa', highlights: 'Sunrise catamaran whale watching, Ayurvedic ritual', drive: 'Local day, no long drive' },
      { day: 13, base: 'South coast (Galle)', highlights: 'Galle Fort ramparts, boutique shops, farewell dinner', drive: 'Mirissa → Galle: about 45–60 min' },
      { day: 14, base: 'Departure', highlights: 'Final breakfast, expressway transfer to Colombo airport', drive: 'South coast → airport: about 2.5–3 hrs' },
    ],
    guideSections: [
      {
        heading: 'Best time for this 14-day route',
        paragraphs: [
          'This route works all year, but the classic season is November to April. That is when the south and west coasts (Mirissa, Unawatuna, Galle) are driest, the sea is calmest for whale watching off Mirissa, and hot air ballooning over Sigiriya flies most reliably. December to March is the peak — book hotels and the balloon early.',
          'From May to September the south-west monsoon brings rain to the south coast and hill country, while the east coast (Trincomalee, Arugam Bay) is at its best. If you travel then, we can swap the beach days to the east coast and keep the rest of the route. The Cultural Triangle and Yala are good in most months; Yala can close for a few weeks in the driest part of the year, usually around September to October, and we will tell you before you book if your dates are affected.',
          'The hill country (Nuwara Eliya and Ella) is cool all year — evenings around 15–18°C in Nuwara Eliya — so pack a warm layer even in peak season.',
        ],
      },
      {
        heading: "What's included, and what affects the price",
        paragraphs: [
          'This is a fully private tailor-made tour, so the price is quoted for your dates and group — price on request. The quote always includes your private vehicle and driver for the whole trip, airport pickup and drop-off, and the planning and booking of the route below. Your driver stays with you from arrival to departure; the driver comes with the full tour, so there is no separate car hire to arrange.',
          'What moves the price most:',
        ],
        bullets: [
          'Hotel level — comfortable boutique stays, or luxury and glamping properties like the ones this route was designed around',
          'Season — December to March is peak; shoulder months cost less',
          'Group size — the vehicle and driver cost is shared, so per-person price falls as your group grows',
          'Signature experiences — the Sigiriya hot air balloon, private Yala jeep safari and catamaran whale watching',
          'Meals and entrance tickets — how much you want included upfront versus paid as you go',
        ],
      },
      {
        heading: 'Practical tips for 14 days in Sri Lanka',
        paragraphs: [
          'Driving in Sri Lanka is slower than the map suggests — outside the expressways, average speeds are low and hill roads wind. That is why this route keeps most drives under four hours and gives you two-night stays in Sigiriya, Ella and Mirissa. Your driver handles the roads, parking and timing; you just enjoy the views and stop for photos when you like.',
        ],
        bullets: [
          'Pack light layers: hot and humid on the coast, cool evenings in the hills, and modest clothing for temples (shoulders and knees covered)',
          'Sigiriya is about 1,200 steps — go early morning before the heat, and carry water',
          'Train seats on the scenic hill-country line sell out weeks ahead in season; we reserve them for you as part of the tour',
          'Whale watching boats leave Mirissa early, around dawn, and the sea can be rough — take motion-sickness tablets the night before if you need them',
          'Keep one small bag for the Yala tented lodge night; your main luggage stays safe with your driver',
        ],
      },
    ],
    enhancedCta: true,
    faqs: [
      {
        question: 'Is 14 days enough for Sri Lanka?',
        answer:
          'Yes — 14 days is the sweet spot for a first trip. It covers the Cultural Triangle, Kandy, tea country, Ella, Yala and the south coast with two-night stays and slow beach days, instead of changing hotels every night. With only 7 or 10 days you must drop either the hills or the beach; with 14 you keep both.',
      },
      {
        question: 'When is the best time for this 14-day itinerary?',
        answer:
          'November to April is best for this exact route: dry south coast beaches, calm seas for Mirissa whale watching, and the most reliable hot air ballooning over Sigiriya. From May to September we can swap the beach days to the east coast, which is sunny then, and keep the rest of the route.',
      },
      {
        question: 'Can we customise the itinerary completely?',
        answer:
          'Absolutely — this is a fully private tailor-made trip. We build the itinerary around your preferences, whether that is extra spa days, a private cooking class, additional nights at a favourite property, or adding a helicopter transfer.',
      },
      {
        question: 'Is a private driver included?',
        answer:
          'Yes. A private vehicle and driver are included for the whole 14 days, from airport pickup to airport drop-off, including the Ella train day when your driver meets you at the station with your luggage. The driver comes with the full tour, so there is no separate car hire to arrange.',
      },
      {
        question: 'Where does the tour start and finish?',
        answer:
          'It starts at Bandaranaike International Airport (Colombo), with the first night in nearby Negombo so you can rest after your flight. It finishes with an expressway transfer back to the same airport on day 14. Tell us your flight times and we plan around them.',
      },
      {
        question: 'How fit do we need to be?',
        answer:
          'A moderate level is enough. The biggest effort is Sigiriya Rock, about 1,200 steps with rest platforms on the way up, and the gentle Little Adam\u2019s Peak walk in Ella. Both are optional and can be swapped for easier activities — tell us about any mobility limits and we adjust the plan.',
      },
      {
        question: 'Is this itinerary good for a honeymoon or a family?',
        answer:
          'Both. The route was designed as a honeymoon journey and rewritten for all travellers, so couples get the balloon flight, glamping and beach days, while families get short driving days, two-night stays and plenty of pool and beach time. Room setups and pacing are adjusted to your group.',
      },
      {
        question: 'When is the best time for whale watching off Mirissa?',
        answer:
          'November to April is peak whale-watching season off Mirissa, with December to March usually the calmest seas. Sightings of blue whales are very common in season but never guaranteed — they are wild animals. Read our whale watching guide for seasons and practical tips before you travel.',
      },
    ],
    priceNote: 'This 14-day route is tailor-made — price on request. Ask us for a quote for your dates.',
    relatedTours: [
      { label: 'Honeymoon Bliss — the 12-day route this builds on', href: '/tours/honeymoon-bliss' },
      { label: 'Cultural Classic — 9 Days', href: '/tours/cultural-classic' },
      { label: 'Highland Retreat — 7 Days', href: '/tours/highland-retreat' },
      { label: 'Coastal Escape — 5 Days', href: '/tours/coastal-escape' },
    ],
    relatedArticles: [
      { label: 'Best whale watching in Sri Lanka: Mirissa season & tips', href: '/blog/whales' },
      { label: "Climbing Sigiriya: the complete traveller's guide", href: '/blog/sigiriya' },
      { label: 'Tea trails in Nuwara Eliya: estate walks, best time & tips', href: '/blog/tea' },
      { label: 'Galle Fort after dark: a colonial time capsule', href: '/blog/galle' },
    ],
    relatedDestinations: [
      { label: 'Sigiriya', href: '/destinations/sigiriya' },
      { label: 'Kandy', href: '/destinations/kandy' },
      { label: 'Ella', href: '/destinations/ella' },
      { label: 'Yala', href: '/destinations/yala' },
      { label: 'Mirissa', href: '/destinations/mirissa' },
      { label: 'Galle', href: '/destinations/galle' },
    ],
  },
}

export function getItineraryById(id: string): Itinerary | undefined {
  return itineraries[id]
}
