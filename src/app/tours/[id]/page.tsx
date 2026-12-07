import type { Metadata } from 'next'
import { getPackageById } from '../../data/packages'
import TourDetailClient from './TourDetailClient'
import SEOStructuredData from '../../components/seo/SEOStructuredData'
import { siteUrl } from '../../site-url'

interface Props {
  params: Promise<{ id: string }>
}

// Primary keyword per tour. The string is used as the metadata title, so the
// layout template appends " | Red Elephant Travels" (rendered 55-66 chars).
// The full primary is also used verbatim as the TouristTrip name below, so
// the "Kandy to Ella Train" phrase still appears in full in the schema even
// though the rendered title for highland-retreat is shortened for length.
const tourSeo: Record<string, { title: string; description: string }> = {
  'cultural-classic': {
    title: 'Sri Lanka Cultural Tour — 9 Days',
    description:
      'Take a 9-day Sri Lanka cultural tour with a private driver — Sigiriya, Kandy, Dambulla and Yala. Rated 4.9 by 312 travellers. Plan your trip with Red Elephant.',
  },
  'coastal-escape': {
    title: 'Sri Lanka Beach Holiday Package — 5 Days',
    description:
      'A 5-day Sri Lanka beach holiday package with whale watching in Mirissa, snorkelling in Hikkaduwa and Galle Fort. Rated 4.8. Book your coastal escape today.',
  },
  'wildlife-safari': {
    title: 'Yala Leopard Safari Tour Sri Lanka — 8 Days',
    description:
      'An 8-day Yala leopard safari tour in Sri Lanka with Wilpattu, Minneriya and Udawalawe. Rated 4.9 by 215 travellers. Book your private safari with us.',
  },
  'highland-retreat': {
    title: 'Sri Lanka Hill Country Tour — 7 Days',
    description:
      'A 7-day Sri Lanka hill country tour by train from Kandy to Ella, with tea estates and Horton Plains. Rated 4.8. Plan your scenic rail journey today.',
  },
  'adventure-rush': {
    title: 'Sri Lanka Adventure Tour — 8 Days',
    description:
      'An 8-day Sri Lanka adventure tour — white-water rafting in Kitulgala, climbing in Ella and surfing in Weligama. Rated 4.9. Book your adrenaline trip.',
  },
  'honeymoon-bliss': {
    title: 'Sri Lanka Honeymoon Package — 12 Days',
    description:
      'A 12-day Sri Lanka honeymoon package with private villas, tea-country romance and a Yala safari. Rated 5.0 by 142 couples. Plan your honeymoon with us.',
  },
}

// Full primary keyword per tour, used as the TouristTrip name (no title-length limit there).
const tourPrimaryName: Record<string, string> = {
  'cultural-classic': 'Sri Lanka Cultural Tour — 9 Days',
  'coastal-escape': 'Sri Lanka Beach Holiday Package — 5 Days',
  'wildlife-safari': 'Yala Leopard Safari Tour Sri Lanka — 8 Days',
  'highland-retreat': 'Sri Lanka Hill Country Tour | Kandy to Ella Train',
  'adventure-rush': 'Sri Lanka Adventure Tour — 8 Days',
  'honeymoon-bliss': 'Sri Lanka Honeymoon Package — 12 Days',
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

  if (!pkg) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8F5F0', padding: 24 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', fontWeight: 800, color: '#1A1714', marginBottom: 16 }}>404</div>
          <p style={{ fontFamily: 'var(--font-body)', color: '#8A8074', marginBottom: 24 }}>Tour package not found.</p>
          <a href="/" style={{ background: '#1A1714', color: 'white', padding: '12px 28px', borderRadius: 50, border: 'none', cursor: 'pointer', fontFamily: 'var(--font-accent)', fontSize: '0.84rem', letterSpacing: '.1em', textTransform: 'uppercase', textDecoration: 'none' }}>← Back</a>
        </div>
      </div>
    )
  }

  const seo = tourSeo[pkg.id] ?? { title: pkg.title, description: pkg.tagline }

  // TouristTrip schema. Every field comes from src/app/data/packages.ts:
  // price / priceLabel, rating, reviews, duration and the day-by-day itinerary.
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
    offers: {
      '@type': 'Offer',
      price: pkg.price,
      priceCurrency: 'USD',
      description: pkg.priceLabel,
      availability: 'https://schema.org/InStock',
      url: `${siteUrl}/tours/${pkg.id}`,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: pkg.rating,
      reviewCount: pkg.reviews,
      bestRating: 5,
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
      <TourDetailClient pkg={pkg} />
    </>
  )
}
