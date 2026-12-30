import WhaleArticle from '../../components/WhaleArticle'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { blogPosts, getBlogPostById } from '../../data/blog'
import BlogArticleBody from '../../components/BlogArticleBody'
import SEOStructuredData from '../../components/seo/SEOStructuredData'
import { siteUrl } from '../../site-url'

const crimson = '#C41E3A'
const dark = '#1A1714'
const muted = '#8A8074'
const gold = '#C9A96E'

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  // The best-time guide has its own dedicated interactive route
  // (src/app/blog/best-time-to-visit-sri-lanka) — exclude it here so the
  // generic article template does not also generate that URL.
  return blogPosts
    .filter(({ id }) => id !== 'best-time-to-visit-sri-lanka')
    .map(({ id }) => ({ slug: id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostById(slug)

  if (!post) {
    return { title: 'Story Not Found | Red Elephant Travels' }
  }

  // Title goes through the layout template, which appends
  // " | Red Elephant Travels" — e.g. the Sigiriya article renders as
  // "Climbing Sigiriya: The Complete Traveller's Guide | Red Elephant Travels".
  // Description is the post's own excerpt, as on the homepage blog section.
  const description = post.id === 'whales' ? post.excerpt : `${post.excerpt} | Red Elephant Travels`

  return {
    alternates: { canonical: `/blog/${post.id}` },
    title: post.id === 'whales' ? { absolute: post.title } : post.title,
    description,
    openGraph: {
      title: post.title,
      description,
      type: 'article',
      url: `${siteUrl}/blog/${post.id}`,
      images: [`${siteUrl}${post.image}`],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
      images: [`${siteUrl}${post.image}`],
    },
  }
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPostById(slug)

  if (!post) {
    notFound()
  }

  const url = `${siteUrl}/blog/${post.id}`

  // BlogPosting schema. Every field comes from src/app/data/blog.ts:
  // title, excerpt, author, datePublished (ISO form of the post's own
  // stated date), image and tour link.
  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `${siteUrl}${post.image}`,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'TravelAgency',
      name: 'Red Elephant Travels & Tours',
      url: siteUrl,
    },
    datePublished: post.datePublished,
    dateModified: post.dateModified ?? post.datePublished,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    url,
  }

  // Breadcrumb schema: Home > Blog > article.
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  }

  // FAQ schema, only for articles that carry a real FAQ section in the
  // data (Phase 13: the whales guide). Questions/answers match the page.
  const faqJsonLd = post.faq && post.faq.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  } : null

  return (
    <>
      <SEOStructuredData data={blogJsonLd} />
      <SEOStructuredData data={breadcrumbJsonLd} />
      {faqJsonLd && <SEOStructuredData data={faqJsonLd} />}
      {post.id === 'whales' ? <WhaleArticle post={post} /> : (
      <main style={{ background: '#FDFCFA', minHeight: '100vh', paddingBottom: 80 }}>
        {/* Hero image — same treatment as the homepage article overlay */}
        <div style={{ position: 'relative', height: 'clamp(240px, 45vw, 420px)', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', inset: '-10%',
            backgroundImage: `url(${post.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 35%',
            filter: 'brightness(0.7)',
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, #FDFCFA 0%, rgba(253,252,250,0.4) 40%, transparent 80%)',
          }} />
          <div style={{ position: 'absolute', top: 22, left: 24, display: 'flex', gap: 10, alignItems: 'center' }}>
            <span style={{
              background: post.categoryColor,
              color: 'white',
              fontFamily: 'var(--font-accent)',
              fontSize: '0.84rem', fontWeight: 800,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              padding: '5px 14px', borderRadius: 50,
            }}>{post.category}</span>
            <span style={{
              background: 'rgba(0,0,0,0.4)',
              color: 'rgba(255,255,255,0.85)',
              fontFamily: 'var(--font-accent)',
              fontSize: '0.84rem', fontWeight: 700,
              padding: '5px 12px', borderRadius: 50,
            }}>{post.readTime} read</span>
          </div>
        </div>

        <div style={{ maxWidth: 640, margin: '-40px auto 0', padding: '0 clamp(24px, 6vw, 60px) 80px', position: 'relative' }}>
          <Link href="/blog" style={{ fontFamily: 'var(--font-accent)', fontSize: '0.94rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: crimson, textDecoration: 'none' }}>← All stories</Link>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.7rem, 4vw, 2.6rem)',
            fontWeight: 800,
            color: dark,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            margin: '20px 0',
          }}>
            {post.title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: `linear-gradient(135deg, ${post.categoryColor}, ${gold})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-heading)',
              fontSize: '0.97rem', fontWeight: 700, color: 'white',
            }}>{post.author.charAt(0)}</div>
            <div>
              <div style={{ fontFamily: 'var(--font-accent)', fontSize: '1rem', fontWeight: 700, color: dark }}>{post.author}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.94rem', color: muted }}>{post.date}</div>
            </div>
          </div>

          <div style={{ height: 2, background: post.categoryColor, opacity: 0.3, marginBottom: 36 }} />

          <BlogArticleBody post={post} />

          {/* Bottom CTA — same as the homepage article overlay */}
          <div style={{ marginTop: 48, padding: '32px', background: `linear-gradient(135deg, ${dark} 0%, #2C1A10 100%)`, borderRadius: 20, textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 700, color: 'white', marginBottom: 8 }}>Ready to experience this yourself?</div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.14rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, margin: '0 0 20px' }}>Let our team craft a personalised journey that brings this story to life.</p>
            <Link
              href={post.tourLink}
              style={{
                display: 'inline-block',
                background: `linear-gradient(135deg, ${crimson}, #E8344A)`,
                color: 'white',
                textDecoration: 'none',
                fontFamily: 'var(--font-accent)',
                fontSize: '0.94rem', fontWeight: 700,
                letterSpacing: '0.14em', textTransform: 'uppercase',
                padding: '14px 32px', borderRadius: 50,
              }}
            >
              Plan My Journey
            </Link>
            <div style={{ marginTop: 16 }}>
              <Link href="/#contact" style={{ fontFamily: 'var(--font-accent)', fontSize: '0.94rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)', textDecoration: 'underline' }}>
                Plan My Trip — tell us your dates →
              </Link>
            </div>
          </div>
        </div>
      </main>
      )}
    </>
  )
}
