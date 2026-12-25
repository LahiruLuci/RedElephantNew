import Link from 'next/link'
import WhaleTripGuide from './WhaleTripGuide'
import type { BlogPost } from '../data/blog'

// Shared article body renderer for the /blog/[slug] page and the homepage
// TravelBlog overlay, so both show identical content. Styles are copied
// verbatim from the two original renderers; `animate` adds the overlay's
// staggered fade-in (its keyframes live in TravelBlog).
//
// Paragraph/intro text may contain simple internal links written as
// [link text](/some-path). Only site-internal paths are turned into links.

const crimson = '#C41E3A'
const dark = '#1A1714'

export function renderInlineLinks(text: string) {
  const parts = text.split(/\[([^\]]+)\]\((\/[^)]*)\)/g)
  if (parts.length === 1) return text
  const nodes: React.ReactNode[] = []
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) nodes.push(parts[i])
    if (parts[i + 1] && parts[i + 2]) {
      nodes.push(
        <Link key={i} href={parts[i + 2]} style={{ color: crimson, fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3 }}>
          {parts[i + 1]}
        </Link>,
      )
    }
  }
  return nodes
}

export default function BlogArticleBody({ post, animate = false }: { post: BlogPost; animate?: boolean }) {
  return (
    <>
      {post.body.map((block, i) => {
        const delay = 0.55 + i * 0.08
        const fade = (duration: string) =>
          animate ? { animation: `articleFadeIn ${duration} ease ${delay}s both` } : undefined

        if (block.type === 'intro') return (
          <p key={i} style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(1.05rem, 2vw, 1.15rem)', lineHeight: 1.85, color: '#3A3630', marginBottom: 32, ...fade('0.6s') }}>
            {renderInlineLinks(block.text)}
          </p>
        )
        if (block.type === 'heading') return (
          <h2 key={i} style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.2rem, 2.5vw, 1.55rem)', fontWeight: 700, color: dark, margin: '40px 0 14px', letterSpacing: '-0.01em', ...fade('0.5s') }}>
            {block.text}
          </h2>
        )
        if (block.type === 'quote') return (
          <blockquote key={i} style={{ margin: '44px 0', padding: '28px 32px', background: `${post.categoryColor}08`, borderLeft: `4px solid ${post.categoryColor}`, borderRadius: '0 16px 16px 0', fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.05rem, 2vw, 1.2rem)', fontStyle: 'italic', color: '#4A4540', lineHeight: 1.7, ...fade('0.7s') }}>
            &ldquo;{block.text}&rdquo;
          </blockquote>
        )
        if (post.id === 'whales' && block.type === 'table') return (
          <WhaleTripGuide key={i} rows={block.rows.map(([place, months, detail]) => ({ place: renderInlineLinks(place), months, detail }))} />
        )
        if (block.type === 'table') return (
          <div key={i} style={{ overflowX: 'auto', margin: '0 0 28px', ...fade('0.5s') }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)', fontSize: '0.95rem', lineHeight: 1.55, color: '#555048' }}>
              <thead>
                <tr>
                  {block.headers.map((h) => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px 12px', background: `${post.categoryColor}14`, color: dark, fontFamily: 'var(--font-accent)', fontSize: '0.84rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', borderBottom: `2px solid ${post.categoryColor}` }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, r) => (
                  <tr key={r} style={{ background: r % 2 ? '#F8F5F0' : 'transparent' }}>
                    {row.map((cell, c) => (
                      <td key={c} style={{ padding: '10px 12px', borderBottom: '1px solid rgba(0,0,0,0.07)', fontWeight: c === 0 ? 700 : 400, color: c === 0 ? dark : '#555048', verticalAlign: 'top' }}>
                        {renderInlineLinks(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
        return (
          <p key={i} style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(0.98rem, 1.8vw, 1.08rem)', lineHeight: 1.85, color: '#555048', margin: '0 0 24px', ...fade('0.5s') }}>
            {renderInlineLinks(block.text)}
          </p>
        )
      })}

      {post.faq && post.faq.length > 0 && (
        <div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.2rem, 2.5vw, 1.55rem)', fontWeight: 700, color: dark, margin: '40px 0 14px', letterSpacing: '-0.01em' }}>
            Frequently Asked Questions
          </h2>
          {post.faq.map((item) => (
            <div key={item.question} style={{ marginBottom: 22 }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.12rem', fontWeight: 700, color: dark, margin: '0 0 6px' }}>
                {item.question}
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(0.98rem, 1.8vw, 1.08rem)', lineHeight: 1.85, color: '#555048', margin: 0 }}>
                {renderInlineLinks(item.answer)}
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
