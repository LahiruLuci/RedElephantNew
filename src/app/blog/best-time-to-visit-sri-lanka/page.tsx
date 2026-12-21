import type { Metadata } from 'next'
import BestTimeGuide from '../../components/BestTimeGuide'
import SEOStructuredData from '../../components/seo/SEOStructuredData'
import { BEST_TIME_FAQS } from '../../data/best-time'
import { siteUrl } from '../../site-url'

// Phase 22 (21 Dec 2026): best-time planning guide. A dedicated static
// route (not the generic [slug] article template) because the design is
// an interactive month explorer; the post also lives in src/app/data/blog.ts
// so the blog index, homepage stories and sitemap list it automatically.

const TITLE = 'Best Time to Visit Sri Lanka: Month-by-Month Guide'
const DESCRIPTION =
  'Best time to visit Sri Lanka, month by month: south coast Dec–Mar, east coast May–Sep, whale and Yala seasons, festivals, crowds — tap your month and see where to go.'
const URL = `${siteUrl}/blog/best-time-to-visit-sri-lanka`
const IMAGE = `${siteUrl}/assets/beach-sunset.webp`

export const metadata: Metadata = {
  alternates: { canonical: '/blog/best-time-to-visit-sri-lanka' },
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: URL,
    images: [IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
}

export default function BestTimePage() {
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: TITLE,
    description: DESCRIPTION,
    image: IMAGE,
    author: { '@type': 'Organization', name: 'Red Elephant Travels & Tours' },
    publisher: {
      '@type': 'TravelAgency',
      name: 'Red Elephant Travels & Tours',
      url: siteUrl,
    },
    datePublished: '2026-12-21',
    dateModified: '2026-12-21',
    mainEntityOfPage: { '@type': 'WebPage', '@id': URL },
    url: URL,
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: TITLE, item: URL },
    ],
  }

  // FAQ schema generated from the same data the page renders visibly.
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: BEST_TIME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }

  return (
    <>
      <SEOStructuredData data={articleJsonLd} />
      <SEOStructuredData data={breadcrumbJsonLd} />
      <SEOStructuredData data={faqJsonLd} />
      <main>
        <BestTimeGuide />
      </main>
    </>
  )
}
