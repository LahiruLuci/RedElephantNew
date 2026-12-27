import type { MetadataRoute } from 'next'
import { itineraries } from './data/itineraries'
import { packages } from './data/packages'
import { destinations } from './data/destinations'
import { blogPosts } from './data/blog'
import { siteUrl } from './site-url'

type SitemapEntry = MetadataRoute.Sitemap[number]

// Dates reflect substantive page edits, independent of the build date.
const routeReviewDate = '2026-12-25'
const phase1Date = '2026-12-07'
const initialCommitDate = '2026-12-06'

export default function sitemap(): MetadataRoute.Sitemap {
  // Catch missing or duplicate day numbers while generating the static site.
  for (const trip of [...packages, ...Object.values(itineraries)]) {
    const days = 'daysList' in trip ? trip.daysList : trip.itinerary
    if (days.length !== trip.days || days.some((entry, index) => entry.day !== index + 1)) {
      throw new Error(`Invalid day sequence in ${trip.id}. Expected days 1 to ${trip.days}.`)
    }
  }

  const staticPages: (Omit<SitemapEntry, 'url'> & { path: string })[] = [
    { path: '/', lastModified: routeReviewDate, changeFrequency: 'weekly', priority: 1 },
    { path: '/about', lastModified: routeReviewDate },
    { path: '/booking-policy', lastModified: initialCommitDate },
    { path: '/contact', lastModified: routeReviewDate, changeFrequency: 'monthly', priority: 0.5 },
    { path: '/faq', lastModified: phase1Date },
    { path: '/packages', lastModified: routeReviewDate, changeFrequency: 'weekly', priority: 0.8 },
    { path: '/family-tours', lastModified: '2026-12-27' },
    { path: '/privacy-policy', lastModified: '2026-05-26' },
    { path: '/site-map', lastModified: initialCommitDate },
    { path: '/terms-and-conditions', lastModified: '2026-03-20' },
    { path: '/weddings', lastModified: phase1Date },
    { path: '/wellness', lastModified: phase1Date },
    { path: '/itineraries/7-days', lastModified: routeReviewDate, changeFrequency: 'weekly', priority: 0.8 },
    { path: '/itineraries/10-days', lastModified: routeReviewDate, changeFrequency: 'weekly', priority: 0.8 },
    { path: '/itineraries/14-days', lastModified: routeReviewDate, changeFrequency: 'weekly', priority: 0.8 },
    { path: '/destinations/air-sea-ports', lastModified: initialCommitDate },
    { path: '/destinations/airports', lastModified: initialCommitDate },
    { path: '/destinations/all-ports', lastModified: initialCommitDate },
    { path: '/destinations/beaches', lastModified: routeReviewDate },
    { path: '/destinations/cultural', lastModified: phase1Date },
    { path: '/destinations/heritage', lastModified: phase1Date },
    { path: '/destinations/hillcountry', lastModified: phase1Date },
    { path: '/destinations/seaports', lastModified: '2026-04-23' },
    { path: '/destinations/wildlife', lastModified: routeReviewDate },
  ]

  const tourPages: MetadataRoute.Sitemap = packages.map(({ id }) => ({
    url: new URL(`/tours/${id}`, siteUrl).href,
    lastModified: id === "honeymoon-bliss" ? "2026-12-27" : routeReviewDate,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const destinationPages: MetadataRoute.Sitemap = Object.keys(destinations).map((id) => ({
    url: new URL(`/destinations/${id}`, siteUrl).href,
    lastModified: id === 'udawalawe' ? routeReviewDate : phase1Date,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  const blogPages: MetadataRoute.Sitemap = [
    {
      url: new URL('/blog', siteUrl).href,
      lastModified: phase1Date,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    ...blogPosts.map(({ id, dateModified }): SitemapEntry => ({
      url: new URL(`/blog/${id}`, siteUrl).href,
      lastModified: dateModified ?? initialCommitDate,
      changeFrequency: 'weekly',
      priority: 0.6,
    })),
  ]

  return [
    ...staticPages.map(({ path, ...entry }) => ({
      // Next.js renders the homepage canonical as the bare origin.
      url: path === '/' ? siteUrl : new URL(path, siteUrl).href,
      ...entry,
    })),
    ...tourPages,
    ...destinationPages,
    ...blogPages,
  ]
}
