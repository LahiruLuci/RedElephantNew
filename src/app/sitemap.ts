import type { MetadataRoute } from 'next'
import { packages } from './data/packages'
import { destinations } from './data/destinations'
import { siteUrl } from './site-url'

type SitemapEntry = MetadataRoute.Sitemap[number]

// Record dates for known content updates. Omit lastmod when the date is unknown.
const tourLastModified: Partial<Record<string, string>> = {
  'adventure-rush': '2026-04-22',
  'honeymoon-bliss': '2026-04-22',
}

const destinationLastModified: Partial<Record<string, string>> = {
  ella: '2026-04-23',
  nuwaraeliya: '2026-04-23',
  udawalawe: '2026-04-23',
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: (Omit<SitemapEntry, 'url'> & { path: string })[] = [
    { path: '/', lastModified: '2026-05-26', changeFrequency: 'weekly', priority: 1 },
    { path: '/about', lastModified: '2026-05-09' },
    { path: '/booking-policy' },
    { path: '/contact', lastModified: '2026-05-26', changeFrequency: 'monthly', priority: 0.5 },
    { path: '/faq' },
    { path: '/packages', lastModified: '2026-05-09', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/privacy-policy', lastModified: '2026-05-26' },
    { path: '/site-map' },
    { path: '/terms-and-conditions', lastModified: '2026-03-20' },
    { path: '/weddings', lastModified: '2026-05-26' },
    { path: '/wellness', lastModified: '2026-05-26' },
    { path: '/destinations/air-sea-ports' },
    { path: '/destinations/airports' },
    { path: '/destinations/all-ports' },
    { path: '/destinations/beaches' },
    { path: '/destinations/cultural' },
    { path: '/destinations/heritage' },
    { path: '/destinations/hillcountry', lastModified: '2026-12-06' },
    { path: '/destinations/seaports', lastModified: '2026-04-23' },
    { path: '/destinations/wildlife' },
  ]

  const tourPages: MetadataRoute.Sitemap = packages.map(({ id }) => ({
    url: new URL(`/tours/${id}`, siteUrl).href,
    lastModified: tourLastModified[id],
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const destinationPages: MetadataRoute.Sitemap = Object.keys(destinations).map((id) => ({
    url: new URL(`/destinations/${id}`, siteUrl).href,
    lastModified: destinationLastModified[id],
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  return [
    ...staticPages.map(({ path, ...entry }) => ({
      // Next.js renders the homepage canonical as the bare origin.
      url: path === '/' ? siteUrl : new URL(path, siteUrl).href,
      ...entry,
    })),
    ...tourPages,
    ...destinationPages,
  ]
}
