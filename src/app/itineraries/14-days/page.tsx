import type { Metadata } from 'next'
import { getItineraryById } from '../../data/itineraries'
import ItineraryPage from '../../components/ItineraryPage'
import SEOStructuredData from '../../components/seo/SEOStructuredData'
import { siteUrl } from '../../site-url'

const itinerary = getItineraryById('14-days')!

// Rendered title (layout template appends " | Red Elephant Travels"):
// "Sri Lanka Itinerary 14 Days — Full Island | Red Elephant Travels" (65).
const title = 'Sri Lanka Itinerary 14 Days — Full Island'
const description =
  'Sri Lanka itinerary 14 days with a private driver: Sigiriya balloon, Kandy, Ella train, Yala safari, Mirissa whales and Galle. Route, drive times and FAQs. Price on request.'
const url = `${siteUrl}/itineraries/14-days`

export const metadata: Metadata = {
  alternates: { canonical: '/itineraries/14-days' },
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
    url,
    images: [`${siteUrl}${itinerary.heroImage}`],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`${siteUrl}${itinerary.heroImage}`],
  },
}

export default function FourteenDayItineraryPage() {
  // TouristTrip schema. The itinerary comes from src/app/data/itineraries.ts:
  // the Honeymoon Bliss 12-day route rewritten in neutral general-traveller
  // wording, plus an extra Ella day (Highland Retreat) and an extra beach
  // day (Coastal Escape). No offers block — this tailor-made route has
  // no published price (see the "price on request" note).
  const tripJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: 'Sri Lanka Itinerary 14 Days | The Full Island, Unhurried',
    description,
    url,
    image: `${siteUrl}${itinerary.heroImage}`,
    provider: {
      '@type': 'TravelAgency',
      name: 'Red Elephant Travels & Tours',
      url: siteUrl,
    },
    itinerary: {
      '@type': 'ItemList',
      itemListElement: itinerary.daysList.map((day) => ({
        '@type': 'ListItem',
        position: day.day,
        name: `Day ${day.day}: ${day.title}`,
        description: day.description,
      })),
    },
  }

  // Breadcrumb schema: Home > page. There is no /itineraries hub page,
  // so no middle step is linked (a link to /itineraries would 404).
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: itinerary.title, item: url },
    ],
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: itinerary.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }

  return (
    <>
      <SEOStructuredData data={tripJsonLd} />
      <SEOStructuredData data={breadcrumbJsonLd} />
      <SEOStructuredData data={faqJsonLd} />
      <ItineraryPage itinerary={itinerary} />
    </>
  )
}
