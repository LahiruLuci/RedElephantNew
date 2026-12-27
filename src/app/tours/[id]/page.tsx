import Honeymoon from './Honeymoon'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPackageById, packages } from '../../data/packages'
import TourDetailClient from './TourDetailClient'
import SEOStructuredData from '../../components/seo/SEOStructuredData'
import { siteUrl } from '../../site-url'

interface Props {
  params: Promise<{ id: string }>
}

// Phase 13: only the real tour ids exist. With dynamicParams off, any
// other /tours/<id> returns a real 404 at the routing level. (Calling
// notFound() in the page alone was not enough: loading.tsx streams a
// shell first, which commits HTTP 200 before the page can 404.)
export function generateStaticParams() {
  return packages.map(({ id }) => ({ id }))
}

export const dynamicParams = false

// Primary keyword per tour. The string is used as the metadata title, so the
// layout template appends " | Red Elephant Travels" (rendered 55-66 chars).
// The full primary is also used verbatim as the TouristTrip name below, so
// the "Kandy to Ella Train" phrase still appears in full in the schema even
// though the rendered title for highland-retreat is shortened for length.
const tourSeo: Record<string, { title: string; description: string }> = {
  'cultural-classic': {
    title: 'Sri Lanka Cultural Tour — 9 Days',
    description:
      'Take a 9-day Sri Lanka cultural tour with a private driver — Dambulla, Sigiriya, Kandy and Yala. Plan your trip with Red Elephant.',
  },
  'coastal-escape': {
    title: 'Sri Lanka Beach Holiday Package — 5 Days',
    description:
      'A 5-day Sri Lanka beach holiday package with whale watching in Mirissa, snorkelling in Hikkaduwa and Galle Fort. Book your coastal escape today.',
  },
  'wildlife-safari': {
    title: 'Yala Leopard Safari Tour Sri Lanka — 8 Days',
    description:
      'Explore Wilpattu, Minneriya, Gal Oya, Udawalawe and Yala on an 8-day Sri Lanka wildlife safari with a final morning in Mirissa.',
  },
  'highland-retreat': {
    title: 'Sri Lanka Hill Country Tour — 7 Days',
    description:
      'A 7-day Sri Lanka hill country tour from Kandy via Nuwara Eliya and Horton Plains, with a train ride to Ella. Plan your scenic rail journey today.',
  },
  'adventure-rush': {
    title: 'Sri Lanka Adventure Tour — 8 Days',
    description:
      'An 8-day Sri Lanka adventure tour — white-water rafting in Kitulgala, climbing in Ella and surfing in Weligama. Book your adrenaline trip.',
  },
  'honeymoon-bliss': {
    title: '12-Day Sri Lanka Honeymoon Package for Two',
    description:
      'Plan a private 12-day Sri Lanka honeymoon with a driver, two nights in Ella, a Yala safari and three nights on the south coast. Get a quote for two.',
  },
}

// Full primary keyword per tour, used as the TouristTrip name (no title-length limit there).
const tourPrimaryName: Record<string, string> = {
  'cultural-classic': 'Sri Lanka Cultural Tour — 9 Days',
  'coastal-escape': 'Sri Lanka Beach Holiday Package — 5 Days',
  'wildlife-safari': 'Yala Leopard Safari Tour Sri Lanka — 8 Days',
  'highland-retreat': 'Sri Lanka Hill Country Tour | Kandy to Ella Train',
  'adventure-rush': 'Sri Lanka Adventure Tour — 8 Days',
  'honeymoon-bliss': '12-Day Sri Lanka Honeymoon Package for Two',
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const pkg = getPackageById(id)

  if (!pkg) {
    return {
      title: 'Tour Not Found | Red Elephant Travels',
    }
  }

  const seo = tourSeo[pkg.id] ?? {
    title: `${pkg.title} | ${pkg.duration} Sri Lanka Tour`,
    description: pkg.tagline,
  }

  return {
    alternates: { canonical: `/tours/${pkg.id}` },
    title: seo.title,
    description: seo.description,
    openGraph: {
      title: seo.title,
      description: seo.description,
      images: [pkg.heroImage],
    },
  }
}

export default async function TourDetailPage({ params }: Props) {
  const { id } = await params
  const pkg = getPackageById(id)

  // Phase 13: unknown tour ids must return a real 404. This used to render
  // a styled "404" page with HTTP 200 (soft 404), which Google indexed.
  if (!pkg) {
    notFound()
  }

  const seo = tourSeo[pkg.id] ?? { title: pkg.title, description: pkg.tagline }

  // TouristTrip schema. Every field comes from src/app/data/packages.ts:
  // price / priceLabel, duration and the day-by-day itinerary.
  const tourJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tourPrimaryName[pkg.id] ?? pkg.title,
    description: seo.description,
    url: `${siteUrl}/tours/${pkg.id}`,
    image: `${siteUrl}${pkg.heroImage}`,
    provider: {
      '@type': 'TravelAgency',
      name: 'Red Elephant Travels & Tours',
      url: siteUrl,
    },
    offers: pkg.id === 'honeymoon-bliss' ? undefined : {
      '@type': 'Offer',
      price: pkg.price,
      priceCurrency: 'USD',
      description: pkg.priceLabel,
      availability: 'https://schema.org/InStock',
      url: `${siteUrl}/tours/${pkg.id}`,
    },
    itinerary: {
      '@type': 'ItemList',
      itemListElement: pkg.itinerary.map((day) => ({
        '@type': 'ListItem',
        position: day.day,
        name: `Day ${day.day}: ${day.title}`,
        description: day.description,
      })),
    },
  }

  // Breadcrumb schema. There is no /tours index route (the tour listing is
  // /packages), so the middle step points there rather than at a 404.
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Tours', item: `${siteUrl}/packages` },
      { '@type': 'ListItem', position: 3, name: tourPrimaryName[pkg.id] ?? pkg.title, item: `${siteUrl}/tours/${pkg.id}` },
    ],
  }

  return (
    <>
      <SEOStructuredData data={tourJsonLd} />
      <SEOStructuredData data={breadcrumbJsonLd} />
      {pkg.id === 'honeymoon-bliss' ? <Honeymoon pkg={pkg} /> : <TourDetailClient pkg={pkg} />}
    </>
  )
}
