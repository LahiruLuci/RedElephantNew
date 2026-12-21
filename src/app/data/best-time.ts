// Best time to visit Sri Lanka — month data for the interactive guide at
// /blog/best-time-to-visit-sri-lanka (Phase 22, 21 Dec 2026).
// Season patterns cross-checked 21 Dec 2026 against Sri Lanka Department
// of Meteorology four-season summaries and current travel guides:
// south/west coast best Dec–Apr, east coast best May–Sep, hill country
// driest Jan–Apr, Cultural Triangle good most of the year, Oct–Nov the
// unsettled inter-monsoon. Scores are a planning guide (5 = best), not a
// weather guarantee.

export interface MonthGuide {
  name: string
  short: string
  verdict: string
  bestCoast: string
  weather: string
  highlights: string[]
  itinerary: { label: string; href: string }
  scores: { southWest: number; east: number; hills: number; triangle: number }
}

export const MONTHS: MonthGuide[] = [
  {
    name: 'January', short: 'Jan',
    verdict: 'Classic season in full swing',
    bestCoast: 'South & west coast — Galle, Mirissa, Bentota',
    weather: 'Dry and sunny on the south and west coasts with calm seas. Hill country mornings are clear and cool; the east coast is still wet.',
    highlights: ['Blue whales off Mirissa (peak season)', 'Calm south-coast beaches', 'Clear Sigiriya and tea-country mornings', 'Adam’s Peak pilgrimage season'],
    itinerary: { label: 'Sri Lanka itinerary 14 days', href: '/itineraries/14-days' },
    scores: { southWest: 5, east: 2, hills: 4, triangle: 4 },
  },
  {
    name: 'February', short: 'Feb',
    verdict: 'Often the best single month',
    bestCoast: 'South & west coast — and almost everywhere else',
    weather: 'The driest, clearest month for most of the island: south coast, hills and Cultural Triangle all shine. East-coast rain is tailing off.',
    highlights: ['Whale watching at its peak in Mirissa', 'Yala dry season begins — animals gather at waterholes', 'Clearest hill-country views', 'Sigiriya at sunrise, golden light'],
    itinerary: { label: 'Sri Lanka itinerary 14 days', href: '/itineraries/14-days' },
    scores: { southWest: 5, east: 3, hills: 5, triangle: 5 },
  },
  {
    name: 'March', short: 'Mar',
    verdict: 'Hot, bright and still dry',
    bestCoast: 'South & west coast; east coast opening up',
    weather: 'Mostly dry everywhere, with heat and humidity building. Afternoon thunderstorms begin inland late in the month.',
    highlights: ['Last peak whale weeks in Mirissa', 'Both coasts possible in one trip', 'Yala leopard season building', 'Warm, calm beach days'],
    itinerary: { label: 'Sri Lanka itinerary 10 days', href: '/itineraries/10-days' },
    scores: { southWest: 5, east: 4, hills: 5, triangle: 5 },
  },
  {
    name: 'April', short: 'Apr',
    verdict: 'Shoulder month — hot, with storms',
    bestCoast: 'Either coast, with flexibility',
    weather: 'One of the hottest months. South coast good to mid-month, east coast season under way, afternoon thunderstorms inland. Sinhala & Tamil New Year (mid-April) is busy and festive.',
    highlights: ['New Year celebrations island-wide', 'East coast beaches opening', 'Tea country at its warmest', 'Fewer crowds than February'],
    itinerary: { label: 'Sri Lanka itinerary 10 days', href: '/itineraries/10-days' },
    scores: { southWest: 4, east: 4, hills: 4, triangle: 4 },
  },
  {
    name: 'May', short: 'May',
    verdict: 'The island swaps coasts',
    bestCoast: 'East coast — Trincomalee, Pasikudah, Arugam Bay',
    weather: 'The south-west monsoon arrives: rough seas and rain on the south and west coasts, while the east turns dry and sunny. Ella side of the hills stays drier than the west.',
    highlights: ['East-coast beach season begins', 'Trincomalee whale season starting', 'Arugam Bay surf season opens', 'Cultural Triangle dry and quiet'],
    itinerary: { label: 'Sri Lanka itinerary 10 days', href: '/itineraries/10-days' },
    scores: { southWest: 2, east: 5, hills: 3, triangle: 4 },
  },
  {
    name: 'June', short: 'Jun',
    verdict: 'East coast summer',
    bestCoast: 'East coast — Trincomalee to Arugam Bay',
    weather: 'South and west coasts wet with rough seas. The east is dry with calm, clear water; the Cultural Triangle is hot and dry.',
    highlights: ['Calm east-coast swimming and snorkelling', 'Arugam Bay surf in full swing', 'Yala dry — strong leopard chances', 'Quiet ancient cities'],
    itinerary: { label: 'Sri Lanka itinerary 7 days', href: '/itineraries/7-days' },
    scores: { southWest: 2, east: 5, hills: 3, triangle: 4 },
  },
  {
    name: 'July', short: 'Jul',
    verdict: 'East coast + festival season',
    bestCoast: 'East coast; Kandy for the Perahera',
    weather: 'East coast dry and sunny. South coast seas rough. Kandy’s Esala Perahera usually falls in July or August — dates change yearly, check before booking.',
    highlights: ['Kandy Esala Perahera (July/August)', 'East-coast beaches and surf', 'Minneriya elephant gathering building', 'Yala at its driest'],
    itinerary: { label: 'Sri Lanka itinerary 10 days', href: '/itineraries/10-days' },
    scores: { southWest: 2, east: 5, hills: 3, triangle: 4 },
  },
  {
    name: 'August', short: 'Aug',
    verdict: 'Festivals, elephants, east beaches',
    bestCoast: 'East coast; Kandy for the Perahera',
    weather: 'East coast still in season. The Perahera often runs into August. South coast remains rough; Ella side of the hills is workable.',
    highlights: ['Kandy Esala Perahera (July/August)', 'Minneriya elephant gathering', 'Arugam Bay surf peak', 'Trincomalee whales and dolphins'],
    itinerary: { label: 'Sri Lanka itinerary 14 days', href: '/itineraries/14-days' },
    scores: { southWest: 2, east: 5, hills: 3, triangle: 4 },
  },
  {
    name: 'September', short: 'Sep',
    verdict: 'Quiet shoulder — check Yala first',
    bestCoast: 'East coast, early in the month',
    weather: 'East coast season winding down but often still good. South coast slowly calming. Yala’s main blocks usually close for several weeks around September–October — we confirm before you book.',
    highlights: ['Fewer crowds, softer prices', 'Elephant gathering still possible', 'East beaches before the rains', 'Flexible routes win this month'],
    itinerary: { label: 'Sri Lanka itinerary 7 days', href: '/itineraries/7-days' },
    scores: { southWest: 3, east: 4, hills: 3, triangle: 4 },
  },
  {
    name: 'October', short: 'Oct',
    verdict: 'The unsettled month — stay flexible',
    bestCoast: 'No coast is guaranteed; inland between storms',
    weather: 'Inter-monsoon: short, intense rain can fall almost anywhere, and both coasts can be rough. Yala’s main blocks are usually still closed for part of the month.',
    highlights: ['Green, lush landscapes', 'Quiet sights, soft prices', 'Cultural Triangle between showers', 'Private driver flexibility matters most now'],
    itinerary: { label: 'Sri Lanka itinerary 7 days', href: '/itineraries/7-days' },
    scores: { southWest: 2, east: 2, hills: 2, triangle: 3 },
  },
  {
    name: 'November', short: 'Nov',
    verdict: 'South coast waking up',
    bestCoast: 'South & west coast, improving through the month',
    weather: 'Inter-monsoon showers ease as the month goes on. The south coast season and Mirissa whale boats return; the east turns wet.',
    highlights: ['First Mirissa whale trips of the season', 'South beaches calming down', 'Green hills after the rains', 'Before December crowds and prices'],
    itinerary: { label: 'Sri Lanka itinerary 10 days', href: '/itineraries/10-days' },
    scores: { southWest: 3, east: 2, hills: 3, triangle: 3 },
  },
  {
    name: 'December', short: 'Dec',
    verdict: 'Festive classic season returns',
    bestCoast: 'South & west coast — Galle, Mirissa, Bentota',
    weather: 'South and west coasts dry with calm seas; the east and north are wet. Christmas and New Year are the busiest, priciest weeks — book early.',
    highlights: ['Whale season in Mirissa', 'Festive south-coast beaches', 'Cool, clear hill mornings', 'Adam’s Peak season begins'],
    itinerary: { label: 'Sri Lanka itinerary 14 days', href: '/itineraries/14-days' },
    scores: { southWest: 5, east: 1, hills: 4, triangle: 3 },
  },
]

export const BEST_TIME_FAQS: { question: string; answer: string }[] = [
  {
    question: 'What is the best time to visit Sri Lanka?',
    answer: 'For the classic route — Cultural Triangle, hill country and the south coast — December to March is best, with February often the finest single month. From May to September, choose the east coast instead: Trincomalee, Pasikudah and Arugam Bay are dry while the south coast is in monsoon.',
  },
  {
    question: 'When is the rainy season in Sri Lanka?',
    answer: 'Sri Lanka has two monsoons. The south-west monsoon brings rain to the west and south coasts and western hills from about May to September. The north-east monsoon wets the east and north from about December to February. October and November are the unsettled inter-monsoon weeks, when rain can fall almost anywhere.',
  },
  {
    question: 'Can I visit Sri Lanka in June, July or August?',
    answer: 'Yes — just choose the right coast. June to August is east-coast season: Trincomalee, Pasikudah and Arugam Bay are dry and sunny, the Cultural Triangle is hot and dry, and Kandy’s Esala Perahera festival usually falls in July or August. Avoid south-coast swimming then; the sea is rough.',
  },
  {
    question: 'When is whale watching season in Sri Lanka?',
    answer: 'From Mirissa on the south coast, November to April with December to March the peak. From about May to August, go to Trincomalee on the east coast instead. Sightings are never guaranteed — whales are wild animals — but in season your chances are very good.',
  },
  {
    question: 'When is the best time for a Yala safari?',
    answer: 'February to July is the dry season, when shrinking waterholes bring leopards and elephants into the open. Yala’s most visited blocks usually close for several weeks around September to October, and exact dates change every year — we confirm the park’s status before you book.',
  },
  {
    question: 'What is the cheapest time to visit Sri Lanka?',
    answer: 'Prices follow the seasons rather than a fixed calendar: December to March on the south coast and the Christmas–New Year weeks are the most expensive and busiest. Shoulder months such as April, September and November usually mean softer hotel prices and quieter sights, with more flexible weather. Tell us your dates and we quote honestly for that season.',
  },
  {
    question: 'When should I visit Sigiriya and the Cultural Triangle?',
    answer: 'The Cultural Triangle is in the dry zone and works most of the year; January to April is driest, and climbing early in the morning avoids both heat and crowds in any month. October to December is its wettest stretch.',
  },
  {
    question: 'How many days do I need, and does the season change that?',
    answer: 'Seven days suits the hill country or one coast, 10 days covers the classic first trip, and 14 days gives the whole island without rushing. The season changes the route more than the length: in May to September we swap the south coast for the east, and in October to November we keep the plan flexible. Every tour is private with your own vehicle and driver, so the route bends around your dates.',
  },
]
