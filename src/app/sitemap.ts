import type { MetadataRoute } from 'next'
import { packages } from './data/packages'
import { destinations } from './data/destinations'
import { blogPosts } from './data/blog'
import { siteUrl } from './site-url'

type SitemapEntry = MetadataRoute.Sitemap[number]

// Last-modified dates. The repo's git history starts with a single initial
// commit (2026-12-06) and one SEO Phase 1 commit (2026-12-07), so those are
// the only two dates git can support:
//   - 2026-12-07: pages whose metadata changed in Phase 1, or whose metadata
//     changed in Phase 2 (removal of the ignored meta field), or pages created in Phase 2.
//     Phase 3 pages (itineraries) are also dated 2026-12-07, their creation date.
//   - 2026-12-06: pages untouched since the initial commit. For the blog
//     articles this is the last change to the article text itself, which lives
//     in src/app/components/TravelBlog.tsx (last committed 2026-12-06).
// A few entries keep the older dates that were already in this sitemap before
// Phase 2 (2026-03-20, 2026-04-23, 2026-05-26). They predate the repo's git
// history, so they could not be re-verified — they were kept rather than
// replaced with a date we cannot support.
const phase1Date = '2026-12-07'
const initialCommitDate = '2026-12-06'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: (Omit<SitemapEntry, 'url'> & { path: string })[] = [
    { path: '/', lastModified: phase1Date, changeFrequency: 'weekly', priority: 1 },
    { path: '/about', lastModified: phase1Date },
    { path: '/booking-policy', lastModified: initialCommitDate },
    { path: '/contact', lastModified: phase1Date, changeFrequency: 'monthly', priority: 0.5 },
    { path: '/faq', lastModified: phase1Date },
    { path: '/packages', lastModified: phase1Date, changeFrequency: 'weekly', priority: 0.8 },
    { path: '/privacy-policy', lastModified: '2026-05-26' },
    { path: '/site-map', lastModified: initialCommitDate },
    { path: '/terms-and-conditions', lastModified: '2026-03-20' },
    { path: '/weddings', lastModified: phase1Date },
    { path: '/wellness', lastModified: phase1Date },
    { path: '/itineraries/7-days', lastModified: phase1Date, changeFrequency: 'weekly', priority: 0.8 },
    { path: '/itineraries/10-days', lastModified: phase1Date, changeFrequency: 'weekly', priority: 0.8 },
    { path: '/itineraries/14-days', lastModified: phase1Date, changeFrequency: 'weekly', priority: 0.8 },
    { path: '/destinations/air-sea-ports', lastModified: initialCommitDate },
    { path: '/destinations/airports', lastModified: initialCommitDate },
    { path: '/destinations/all-ports', lastModified: initialCommitDate },
    { path: '/destinations/beaches', lastModified: phase1Date },
    { path: '/destinations/cultural', lastModified: phase1Date },
    { path: '/destinations/heritage', lastModified: phase1Date },
    { path: '/destinations/hillcountry', lastModified: phase1Date },
    { path: '/destinations/seaports', lastModified: '2026-04-23' },
    { path: '/destinations/wildlife', lastModified: phase1Date },
  ]

  const tourPages: MetadataRoute.Sitemap = packages.map(({ id }) => ({
    url: new URL(`/tours/${id}`, siteUrl).href,
    lastModified: phase1Date,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const destinationPages: MetadataRoute.Sitemap = Object.keys(destinations).map((id) => ({
    url: new URL(`/destinations/${id}`, siteUrl).href,
    lastModified: phase1Date,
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
