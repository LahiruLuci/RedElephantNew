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
  // Phase 16: optional links rendered after the section (10-day page
  // links to the 7-day and 14-day itineraries from its comparison section).
  links?: ItineraryLink[]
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
  // Phase 14 (14-day page), Phase 16 (10-day page) and Phase 20 (7-day
  // page): route-at-a-glance table, extra guide sections, blog links and
  // a Plan My Trip + WhatsApp CTA.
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
    "Set sail at dawn on a 3-hour whale watching expedition — Mirissa is one of the world's best blue whale sites, with sightings very common between November and April, though never guaranteed. Look out for blue whales, sperm whales, spinner dolphins and flying fish. After a final morning on the beach, your driver transfers you north to Colombo airport for departure.",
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
    // Phase 20: direct-answer intro targeting "sri lanka itinerary 7 days".
    // Route facts trace to the Highland Retreat day-by-day below, which is
    // unchanged; the intro is honest that this is a hill-country week, not
    // the whole island (no ancient cities, safari or beach stay).
    intro:
      'This Sri Lanka itinerary for 7 days is a hill-country journey for travellers with one week: Kandy and the Temple of the Tooth, the tea estates and colonial streets of Nuwara Eliya, a dawn walk to World\u2019s End in Horton Plains, the famous scenic train to Ella, and Little Adam\u2019s Peak and the Nine Arch Bridge, finishing with a night in Colombo. It suits couples, families and small groups who love mountains, tea country and train journeys, and anyone whose leave is too short for the full island loop.\n\nThe route starts at Colombo airport (driving straight to Kandy on day 1) and ends back at the airport, travelling with a private vehicle and driver throughout — no group, no fixed departure dates, and every part can be customised. Honestly, seven days cannot cover the whole island: this route keeps the hills and drops the ancient cities, the Yala safari and a beach stay, which our 10-day and 14-day itineraries add back. In exchange the pace stays gentle, with two-night stays in Nuwara Eliya and Ella. Below is the route at a glance, then the day-by-day plan.',
    route: 'Kandy → Nuwara Eliya → Horton Plains → Ella → Colombo',
    bestTime: highland.bestTime,
    departures: highland.departures,
    // Highland Retreat day-by-day, verbatim (same objects).
    daysList: highland.itinerary.map(toDay),
    // Drive times are approximate ranges. Legs shared with the 10-day and
    // 14-day tables reuse their ranges (Kandy → Nuwara Eliya, the train to
    // Ella); the rest are honest ranges for slow, winding hill roads.
    routeTable: [
      { day: 1, base: 'Kandy', highlights: 'Airport welcome, Kandyan cultural dance, Temple of the Tooth evening ceremony', drive: 'Airport → Kandy: about 3–4 hrs' },
      { day: 2, base: 'Nuwara Eliya', highlights: 'Peradeniya Botanical Gardens, Ramboda Falls, scenic mountain drive into tea country', drive: 'Kandy → Nuwara Eliya: about 3 hrs' },
      { day: 3, base: 'Nuwara Eliya', highlights: "Dawn Horton Plains walk to World's End and Baker's Falls, tea factory tour and tasting", drive: 'Nuwara Eliya ↔ Horton Plains: about 1–1.5 hrs each way' },
      { day: 4, base: 'Ella', highlights: 'Scenic train from Nanu Oya through tea estates to Ella, village exploration', drive: 'Train Nanu Oya → Ella about 2.5–3.5 hrs; your driver meets you there' },
      { day: 5, base: 'Ella', highlights: "Little Adam's Peak hike, Nine Arch Bridge, Ravana Falls, sunset over the Ella Gap", drive: 'Local day, no long drive' },
      { day: 6, base: 'Colombo', highlights: 'Descend from the highlands via Ravana Falls, Galle Face Green sunset, farewell seafood dinner', drive: 'Ella → Colombo: about 5.5–6.5 hrs — the longest drive of the trip' },
      { day: 7, base: 'Departure', highlights: 'Leisurely breakfast, last-minute tea shopping, airport transfer', drive: 'Colombo → airport: about 45–60 min, depending on traffic' },
    ],
    guideSections: [
      {
        heading: 'Best time for this 7-day route',
        paragraphs: [
          'The clearest highland skies run from January to April, which is the classic season for this route: dry walking in Horton Plains, the best chance of a clear view from World\u2019s End, and comfortable days in Kandy and Ella. December to March is the peak — book hotels and train seats early.',
          'From May to September the south-west monsoon brings rain and mist to the hill country. The tea estates are at their greenest and the waterfalls are full, but Horton Plains views can cloud over and hill roads are slower. October and November bring inter-monsoon showers. The route runs all year; if your dates are fixed in the wetter months, we plan early starts and keep the day-by-day flexible around the weather.',
          'Nuwara Eliya and Horton Plains are cool all year — early mornings can be 8–14°C — so pack a warm layer even in peak season. Kandy, Ella and Colombo are warm.',
        ],
      },
      {
        heading: "What's included, and what affects the price",
        paragraphs: [
          'As shown, this route is bookable as our Highland Retreat tour, and it is fully private: your private air-conditioned vehicle and driver/guide for the whole trip, airport pickup and drop-off, 6 nights of heritage and boutique accommodation with daily breakfast and dinner, first-class train tickets from Nanu Oya to Ella, Horton Plains and Temple of the Tooth entrance fees, and a private tea factory tour and tasting. Your driver stays with you from arrival to departure, including meeting you off the train in Ella; the driver comes with the full tour, so there is no separate car hire to arrange. Lunches, international flights, travel insurance and personal expenses are not included.',
          'The from-price is below; your final quote is confirmed for your dates and group. What moves it most:',
        ],
        bullets: [
          'Hotel level — comfortable boutique stays, or the heritage properties this route was designed around',
          'Season — December to March is peak; shoulder months cost less',
          'Group size — the vehicle and driver cost is shared, so per-person price falls as your group grows',
          'Meals — how many lunches and dinners you want included versus choosing your own restaurants',
          'Customising the route — adding beach, safari or ancient-city nights turns this into the 10-day or 14-day itinerary',
        ],
      },
      {
        heading: 'Practical tips for 7 days in Sri Lanka',
        paragraphs: [
          'This is a gentle week: two-night stays in Nuwara Eliya and Ella, with single nights in Kandy and Colombo. The two long drives bookend the trip — airport to Kandy on day 1, and Ella to Colombo on day 6, the longest at about 5.5 to 6.5 hours with stops. Driving in Sri Lanka is slower than the map suggests — outside the expressways, average speeds are low and hill roads wind — so start days early and let your driver handle roads, parking and timing.',
        ],
        bullets: [
          'Pack light layers: warm in Kandy, Ella and Colombo, cold at dawn in Horton Plains (8–14°C), and modest clothing for the Temple of the Tooth (shoulders and knees covered, shoes off at entrances)',
          'Horton Plains starts before dawn for a reason — mist usually closes over World\u2019s End by late morning, so an early start gives the clearest view; wear good walking shoes for the 9 km circuit',
          'Train seats on the Nanu Oya to Ella hill-country line sell out weeks ahead in season; we reserve them for you, and if the railway changes its running, your driver covers the journey by road so the day still works',
          'Hill roads wind a lot between Kandy, Nuwara Eliya and Ella — take motion-sickness tablets before the drive if you need them, and ask your driver to stop at waterfalls and viewpoints on the way',
          'Day 1 goes straight from the airport to Kandy, so a morning or early-afternoon arrival works best; tell us your flight time and we plan the first evening around it',
        ],
      },
      {
        heading: '7, 10 or 14 days — which suits you?',
        paragraphs: [
          'Choose 7 days if one week is what you have and the hills are what you love: Kandy, tea country, Horton Plains, the scenic train and Ella, at a relaxed pace with no beach stay, safari or ancient cities. Choose 10 days to add both ancient capitals, Sigiriya, a Yala safari, Galle Fort and Mirissa beach with whale watching, at a steadier but moving pace. Choose 14 days for the full island unhurried — the Cultural Triangle, a Sigiriya hot air balloon, three days in Ella, Yala and slow south-coast beach days. If your leave grows, the extra days are best spent adding the coast and safari, not rushing the hills.',
        ],
        links: [
          { label: 'Sri Lanka Itinerary 10 Days — the classic first-timer route', href: '/itineraries/10-days' },
          { label: 'Sri Lanka Itinerary 14 Days — the full island, unhurried', href: '/itineraries/14-days' },
        ],
      },
    ],
    enhancedCta: true,
    faqs: [
      {
        question: 'Is 7 days enough for Sri Lanka?',
        answer:
          'Seven days is enough for one region done properly — here, the hill country: Kandy, Nuwara Eliya tea country, Horton Plains, the scenic train and Ella, with two-night stays and a gentle pace. It is not enough for the whole island: the ancient cities, a Yala safari and a beach stay need the 10-day or 14-day itinerary.',
      },
      {
        question: 'When is the best time for this 7-day itinerary?',
        answer:
          'January to April brings the clearest skies in the highlands, the best Horton Plains views and comfortable days in Kandy and Ella. The route runs all year; from May to September expect monsoon rain and mist in the hills, with greener tea estates and fuller waterfalls.',
      },
      {
        question: 'Can we customise the itinerary?',
        answer:
          'Yes — this is a fully private tailor-made trip. Swap a night, add a cooking class, spend longer in Ella, or add beach or safari nights if your leave grows. Tell us what you like and we rebuild the route around you before you book.',
      },
      {
        question: 'Is a private driver included?',
        answer:
          'Yes. A private vehicle and driver are included for the whole 7 days, from airport pickup to airport drop-off, including meeting you off the train in Ella with your luggage. The driver comes with the full tour, so there is no separate car hire to arrange.',
      },
      {
        question: 'Where does the tour start and finish?',
        answer:
          'It starts at Bandaranaike International Airport (Colombo), driving straight to Kandy on day 1 — about 3 to 4 hours — so a morning or early-afternoon arrival works best. It finishes on day 7 with a transfer from Colombo back to the same airport, about 45 to 60 minutes depending on traffic. Tell us your flight times and we plan around them.',
      },
      {
        question: 'How fit do we need to be?',
        answer:
          'A moderate level is enough. The biggest effort is the Horton Plains circuit: a 9 km walk on well-maintained trails taking 3 to 4 hours at a leisurely pace, with one steep section near Baker\u2019s Falls. Little Adam\u2019s Peak in Ella is a gentle hike. Both can be softened or swapped — tell us about any mobility limits and we adjust the plan.',
      },
      {
        question: 'How does the scenic train ride work?',
        answer:
          'On day 4 you board the hill-country train at Nanu Oya, near Nuwara Eliya, and ride through tea estates and pine forests to Ella — about 2.5 to 3.5 hours. We reserve first-class seats for you as part of the tour and your driver meets you in Ella with your luggage. Seats sell out weeks ahead in season, so book early; if the railway changes its running, your driver covers the journey by road so the day still works.',
      },
      {
        question: '7, 10 or 14 days — which should we choose?',
        answer:
          'Choose 7 days for a relaxed hill-country week: Kandy, tea country, Horton Plains, the train and Ella. Choose 10 days to add the ancient capitals, Sigiriya, a Yala safari, Galle and Mirissa beach. Choose 14 days for the full island unhurried, with slow beach days. If your leave allows more than a week, take it — the coast and safari are what the extra days buy.',
      },
    ],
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
      { label: 'Coastal Escape — 5 Days', href: '/tours/coastal-escape' },
    ],
    relatedArticles: [
      { label: 'Tea trails in Nuwara Eliya: estate walks, best time & tips', href: '/blog/tea' },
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
    // Phase 16: direct-answer intro targeting "sri lanka itinerary 10 days".
    // Route facts trace to Cultural Classic days 1–8 plus the Mirissa beach
    // days; the 10-vs-14 comparison is honest about the tighter pace.
    intro:
      'This Sri Lanka itinerary for 10 days is the classic first-timer route: the ancient capitals of Anuradhapura and Polonnaruwa, the Dambulla cave temple, a sunrise climb of Sigiriya Rock, Kandy and the Temple of the Tooth, the scenic train into Hatton tea country, a leopard safari in Yala, the ramparts of Galle Fort, and a slow beach finish in Mirissa with a dawn whale-watching sail. It suits first-time visitors, couples, families and small groups who have ten days and want the island\u2019s greatest hits in one loop.\n\nThe route starts at Colombo airport (first night in nearby Negombo) and ends back at the airport, travelling with a private vehicle and driver throughout — no group, no fixed departure dates, and every part can be customised. Honestly, ten days is tighter than our 14-day itinerary: you change hotels most nights, with one hill-country night and two beach nights instead of long slow stays. In exchange you see both ancient cities and still finish on the beach. Below is the route at a glance, then the day-by-day plan.',
    route: 'Negombo → Anuradhapura → Dambulla → Polonnaruwa → Kandy → Hatton → Yala → Galle → Mirissa',
    bestTime: cultural.bestTime,
    departures: cultural.departures,
    // Cultural Classic days 1–8 verbatim. Its day 9 was a departure day
    // ("Galle → Airport Departure") — the trip continues instead, so the
    // departure moves to day 10 and days 9–10 are the Mirissa beach days.
    daysList: [...cultural.itinerary.slice(0, 8).map(toDay), tenDay9, tenDay10],
    // Drive times are approximate ranges cross-checked 16 Dec 2026 against
    // current operator drive-time guides (see Phase 16 report). Map apps
    // underestimate Sri Lanka roads, so ranges are honest, not optimistic.
    routeTable: [
      { day: 1, base: 'Negombo', highlights: 'Airport welcome, beach sunset walk, welcome seafood dinner', drive: 'Airport → Negombo: about 20–30 min' },
      { day: 2, base: 'Anuradhapura', highlights: 'Sri Maha Bodhi, Ruwanwelisaya stupa, sunset puja ceremony', drive: 'Negombo → Anuradhapura: about 3.5–4.5 hrs' },
      { day: 3, base: 'Dambulla', highlights: 'Dambulla cave temple frescoes, spice garden visit', drive: 'Anuradhapura → Dambulla: about 1.5–2 hrs' },
      { day: 4, base: 'Polonnaruwa', highlights: 'Sunrise Sigiriya Rock climb, then the medieval capital', drive: 'Dambulla → Sigiriya about 30 min; Sigiriya → Polonnaruwa about 1.25–1.5 hrs' },
      { day: 5, base: 'Kandy', highlights: 'Cycle the Polonnaruwa ruins, Temple of the Tooth evening puja', drive: 'Polonnaruwa → Kandy: about 3.5–4 hrs' },
      { day: 6, base: 'Hatton', highlights: 'Scenic train into tea country, tea factory, Horton Plains', drive: 'Train Kandy → Hatton about 2.5–3 hrs; your driver meets you there' },
      { day: 7, base: 'Yala', highlights: 'Descend to the south, afternoon jeep safari in Yala', drive: 'Hatton → Yala: about 5–6 hrs — the longest drive of the trip' },
      { day: 8, base: 'Galle', highlights: 'Dawn Yala safari, southern coastal drive, Galle Fort ramparts', drive: 'Yala → Galle: about 3–3.5 hrs' },
      { day: 9, base: 'Mirissa', highlights: 'Southern coastal drive, golden sand beach day, sunset', drive: 'Galle → Mirissa: about 45–60 min' },
      { day: 10, base: 'Departure', highlights: 'Dawn whale watching, final beach morning, airport transfer', drive: 'Mirissa → airport: about 2.5–3 hrs' },
    ],
    guideSections: [
      {
        heading: 'Best time for this 10-day route',
        paragraphs: [
          'The classic season for this route is November to April. That is when the south coast (Galle and Mirissa) is driest, the sea is calmest for whale watching off Mirissa, and the Cultural Triangle is at its most comfortable. December to March is the peak — book hotels and train seats early.',
          'From May to September the south-west monsoon brings rain to the south coast and hill country, while the east coast (Trincomalee, Arugam Bay) is at its best. The ancient cities and Yala are still good in most months; Yala can close for a few weeks in the driest part of the year, usually around September to October, and we will tell you before you book if your dates are affected. If you travel in the monsoon months, ask us about swapping the Mirissa beach days to the east coast.',
          'Hatton and Horton Plains are cool all year — early mornings can be close to 10°C on the plains — so pack a warm layer even in peak season.',
        ],
      },
      {
        heading: "What's included, and what affects the price",
        paragraphs: [
          'This is a fully private tailor-made tour, so the price is quoted for your dates and group — price on request. The quote always includes your private vehicle and driver for the whole trip, airport pickup and drop-off, and the planning and booking of the route below. Your driver stays with you from arrival to departure, including meeting you off the train in Hatton; the driver comes with the full tour, so there is no separate car hire to arrange.',
          'What moves the price most:',
        ],
        bullets: [
          'Hotel level — comfortable boutique stays, or the luxury properties this route was designed around',
          'Season — December to March is peak; shoulder months cost less',
          'Group size — the vehicle and driver cost is shared, so per-person price falls as your group grows',
          'Entrance tickets and safaris — ancient city tickets, the Yala jeep safari and whale watching boat, included upfront or paid as you go',
          'Meals — how many dinners you want included versus choosing your own restaurants',
        ],
      },
      {
        heading: 'Practical tips for 10 days in Sri Lanka',
        paragraphs: [
          'This is a moving route: eight overnight stops in ten days, so you pack and unpack often. In return you see both ancient capitals, which most 10-day routes drop. Driving in Sri Lanka is slower than the map suggests — outside the expressways, average speeds are low and hill roads wind — so start days early and let your driver handle roads, parking and timing. The one long drive is Hatton to Yala on day 7; we leave after breakfast with stops on the way, so you reach Yala in time for the afternoon safari.',
        ],
        bullets: [
          'Pack light layers: hot and humid in the ancient cities and on the coast, cool mornings in Hatton, and modest clothing for temples (shoulders and knees covered, shoes off at entrances)',
          'Sigiriya is about 1,200 steps — the sunrise climb beats the heat; carry water and take the rest platforms slowly',
          'Train seats on the Kandy to Hatton hill-country line sell out weeks ahead in season; we reserve them for you, and if the railway changes its running, your driver covers the journey by road so the day still works',
          'Whale watching boats leave Mirissa around dawn and the sea can be rough — take motion-sickness tablets the night before if you need them, and keep your flight home for the afternoon or evening of day 10',
          'Keep one small bag for the Yala safari camp night; your main luggage stays safe with your driver',
        ],
      },
      {
        heading: '10 days or 14 days — which suits you?',
        paragraphs: [
          'Choose 10 days if your leave is fixed and you want the greatest hits: both ancient capitals, Sigiriya, Kandy, tea country, Yala, Galle and Mirissa whales, at a steady but moving pace. Choose 14 days if you want the same island unhurried — two- and three-night stays, Ella and the Nine Arch Bridge, a hot air balloon over Sigiriya, and proper slow beach days. With only a week, our 7-day hill country route keeps Kandy, tea country and Ella and drops the ancient cities and safari.',
        ],
        links: [
          { label: 'Sri Lanka Itinerary 14 Days — the full island, unhurried', href: '/itineraries/14-days' },
          { label: 'Sri Lanka Itinerary 7 Days — hill country, culture & coast', href: '/itineraries/7-days' },
        ],
      },
    ],
    enhancedCta: true,
    faqs: [
      {
        question: 'Is 10 days enough for Sri Lanka?',
        answer:
          'Yes — 10 days is enough for the classic first trip: both ancient capitals, Sigiriya, Kandy, tea country, a Yala safari, Galle Fort and Mirissa beach with whale watching. The trade-off is pace: you change hotels most nights. If you want slow two-night stays and Ella as well, choose the 14-day itinerary instead.',
      },
      {
        question: 'When is the best time for this 10-day itinerary?',
        answer:
          'November to April is best for this exact route: dry south coast beaches, calm seas for Mirissa whale watching, and comfortable weather in the ancient cities. From May to September the south-west monsoon brings rain to the coast and hills; the ancient cities and Yala still work, and we can swap the beach days to the east coast.',
      },
      {
        question: 'Can we customise the itinerary?',
        answer:
          'Yes — this is a fully private tailor-made trip. Swap a night, add a cooking class, spend longer in Mirissa or drop an ancient city for a slower pace. Tell us what you like and we rebuild the route around you before you book.',
      },
      {
        question: 'Is a private driver included?',
        answer:
          'Yes. A private vehicle and driver are included for the whole 10 days, from airport pickup to airport drop-off, including meeting you off the train in Hatton with your luggage. The driver comes with the full tour, so there is no separate car hire to arrange.',
      },
      {
        question: 'Where does the tour start and finish?',
        answer:
          'It starts at Bandaranaike International Airport (Colombo), with the first night in nearby Negombo so you can rest after your flight. It finishes on day 10 with a transfer from Mirissa back to the same airport, about 2.5 to 3 hours, after the dawn whale watching — so book an afternoon or evening flight home.',
      },
      {
        question: 'How fit do we need to be?',
        answer:
          'A moderate level is enough. The biggest effort is Sigiriya Rock, about 1,200 steps with rest platforms, plus cycling the flat Polonnaruwa ruins and the Horton Plains walk to World\u2019s End. All three can be softened or swapped — tell us about any mobility limits and we adjust the plan. Children aged 7 and above usually manage the Sigiriya climb well.',
      },
      {
        question: '10 days or 14 days — which should we choose?',
        answer:
          'Choose 10 days for the greatest hits in one loop, including both ancient capitals, at a moving pace. Choose 14 days for the unhurried version: Ella and the Nine Arch Bridge, a Sigiriya hot air balloon, and two- and three-night stays with slow beach days. If your leave allows 14, take it; if not, 10 still covers the island properly.',
      },
      {
        question: 'When is the best time for whale watching off Mirissa?',
        answer:
          'November to April is peak whale-watching season off Mirissa, with December to March usually the calmest seas. Blue whale sightings are very common in season but never guaranteed — they are wild animals. Read our whale watching guide for seasons and practical tips before you travel.',
      },
    ],
    priceNote: 'This 10-day route is tailor-made — price on request. Ask us for a quote for your dates.',
    relatedTours: [
      { label: 'Cultural Classic — the 9-day route this builds on', href: '/tours/cultural-classic' },
      { label: 'Coastal Escape — 5 Days', href: '/tours/coastal-escape' },
      { label: 'Ultimate Safari — 8 Days', href: '/tours/wildlife-safari' },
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
