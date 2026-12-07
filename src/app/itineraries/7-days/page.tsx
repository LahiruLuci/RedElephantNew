import type { Metadata } from 'next'
import { getItineraryById } from '../../data/itineraries'
import ItineraryPage from '../../components/ItineraryPage'
import SEOStructuredData from '../../components/seo/SEOStructuredData'
import { siteUrl } from '../../site-url'

const itinerary = getItineraryById('7-days')!

// Rendered title (layout template appends " | Red Elephant Travels"):
// "Sri Lanka Itinerary 7 Days — Kandy to Ella | Red Elephant Travels" (67).
const title = 'Sri Lanka Itinerary 7 Days — Kandy to Ella'
const description =
  'A 7-day Sri Lanka itinerary from Kandy through tea country to Ella — Horton Plains, the scenic train and Nine Arch Bridge, with a private driver. Plan your trip.'
const url = `${siteUrl}/itineraries/7-days`

export const metadata: Metadata = {
  alternates: { canonical: '/itineraries/7-days' },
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

export default function SevenDayItineraryPage() {
  // TouristTrip schema. Every field comes from src/app/data/itineraries.ts,
  // which itself is Highland Retreat (packages.ts) verbatim — price,
  // rating, reviews and the day-by-day itinerary.
  const tripJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: 'Sri Lanka Itinerary 7 Days | Hill Country, Culture & Coast',
    description,
    url,
    image: `${siteUrl}${itinerary.heroImage}`,
    provider: {
      '@type': 'TravelAgency',
      name: 'Red Elephant Travels & Tours',
      url: siteUrl,
    },
    offers: {
      '@type': 'Offer',
      price: itinerary.bookableTour!.price,
      priceCurrency: 'USD',
      description: itinerary.bookableTour!.priceLabel,
      availability: 'https://schema.org/InStock',
      url: `${siteUrl}/tours/highland-retreat`,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: itinerary.bookableTour!.rating,
      reviewCount: itinerary.bookableTour!.reviews,
      bestRating: 5,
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
