import type { Metadata } from 'next'
import Link from 'next/link'
import { blogPosts } from '../data/blog'
import { siteUrl } from '../site-url'

const crimson = '#C41E3A'
const dark = '#1A1714'
const muted = '#8A8074'
const gold = '#C9A96E'

export const metadata: Metadata = {
  alternates: { canonical: '/blog' },
  title: 'Sri Lanka Travel Stories & Guides',
  description:
    'Sri Lanka travel stories and guides from Red Elephant Travels — Sigiriya, whale watching, tea trails and Galle Fort, written by local experts.',
  openGraph: {
    title: 'Sri Lanka Travel Stories & Guides',
    description:
      'Sri Lanka travel stories and guides from Red Elephant Travels — Sigiriya, whale watching, tea trails and Galle Fort, written by local experts.',
    type: 'website',
    url: `${siteUrl}/blog`,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sri Lanka Travel Stories & Guides',
    description:
      'Sri Lanka travel stories and guides from Red Elephant Travels — Sigiriya, whale watching, tea trails and Galle Fort, written by local experts.',
  },
}

export default function BlogIndexPage() {
  return (
    <main style={{ background: '#F0EDE7', padding: '100px 0 110px', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(20px,4vw,48px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
          <div style={{ width: '28px', height: '2px', background: crimson }} />
          <span style={{ fontFamily: 'var(--font-accent)', fontSize: '1rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: crimson }}>Travel Stories</span>
        </div>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 800, color: dark, margin: '0 0 16px', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
          Sri Lanka Travel Stories &amp; Guides
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.14rem', color: muted, lineHeight: 1.7, margin: '0 0 52px', maxWidth: 720 }}>
          Field notes from our local experts — ancient cities, whale watching, tea country and the old Dutch fort, with the tours that bring each story to life.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '28px', alignItems: 'start' }}>
          {blogPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`} style={{ textDecoration: 'none', borderRadius: '24px', overflow: 'hidden', background: 'white', boxShadow: '0 6px 28px rgba(0,0,0,0.07)', display: 'block' }}>
              <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${post.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ position: 'absolute', top: '16px', left: '16px', background: post.categoryColor, color: 'white', fontFamily: 'var(--font-accent)', fontSize: '0.84rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '5px 12px', borderRadius: '50px' }}>{post.category}</div>
              </div>
              <div style={{ padding: '26px' }}>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 800, color: dark, margin: '0 0 10px', letterSpacing: '-0.01em', lineHeight: 1.2 }}>{post.title}</h2>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.14rem', color: muted, lineHeight: 1.7, margin: '0 0 18px' }}>{post.excerpt}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: `linear-gradient(135deg,${crimson},${gold})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-heading)', fontSize: '0.94rem', fontWeight: 700, color: 'white' }}>{post.author.charAt(0)}</div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-accent)', fontSize: '0.94rem', fontWeight: 700, color: dark }}>{post.author}</div>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.94rem', color: muted }}>{post.date} · {post.readTime} read</div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
