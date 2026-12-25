import type { Metadata } from 'next'
import { getItineraryById } from '../../data/itineraries'
import ItineraryPage from '../../components/ItineraryPage'
import SEOStructuredData from '../../components/seo/SEOStructuredData'
import { siteUrl } from '../../site-url'

const itinerary = getItineraryById('10-days')!

const title = '10-Day Sri Lanka Itinerary with a Driver'
const description =
  'Follow a private 10-day route from Negombo through Sigiriya and Kandy to Yala, Galle and Mirissa. Check daily drive times and get a quote for your dates.'
const url = `${siteUrl}/itineraries/10-days`

export const metadata: Metadata = {
  alternates: { canonical: '/itineraries/10-days' },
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

export default function TenDayItineraryPage() {
  // TouristTrip schema. The itinerary comes from src/app/data/itineraries.ts:
  // Cultural Classic days 1–8 verbatim plus two Mirissa beach days built
  // from Coastal Escape's own text. No offers block — this tailor-made
  // route has no published price (see the "price on request" note).
  const tripJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: 'Sri Lanka Itinerary 10 Days | The Classic First-Timer Route',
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
