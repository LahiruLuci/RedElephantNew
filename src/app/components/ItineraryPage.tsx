// Shared renderer for the itinerary pages (SEO Phase 3). Reuses the blog
// article page's colours and typography — no new design.
import Link from 'next/link'
import type { Itinerary } from '../data/itineraries'

const crimson = '#C41E3A'
const dark = '#1A1714'
const muted = '#8A8074'
const gold = '#C9A96E'

const ALL_ITINERARIES: { id: string; label: string; href: string }[] = [
  { id: '7-days', label: 'Sri Lanka Itinerary 7 Days', href: '/itineraries/7-days' },
  { id: '10-days', label: 'Sri Lanka Itinerary 10 Days', href: '/itineraries/10-days' },
  { id: '14-days', label: 'Sri Lanka Itinerary 14 Days', href: '/itineraries/14-days' },
]

export default function ItineraryPage({ itinerary }: { itinerary: Itinerary }) {
  const siblings = ALL_ITINERARIES.filter((i) => i.id !== itinerary.id)

  return (
    <main style={{ background: '#FDFCFA', minHeight: '100vh', paddingBottom: 80 }}>
      {/* Hero image */}
      <div style={{ position: 'relative', height: 'clamp(240px, 45vw, 420px)', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            inset: '-10%',
            backgroundImage: `url(${itinerary.heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 35%',
            filter: 'brightness(0.7)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, #FDFCFA 0%, rgba(253,252,250,0.4) 40%, transparent 80%)',
          }}
        />
      </div>

      <div style={{ maxWidth: 720, margin: '-40px auto 0', padding: '0 clamp(24px, 6vw, 60px) 80px', position: 'relative' }}>
        <Link
          href="/packages"
          style={{ fontFamily: 'var(--font-accent)', fontSize: '0.94rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: crimson, textDecoration: 'none' }}
        >
          ← All tour packages
        </Link>

        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.7rem, 4vw, 2.6rem)',
            fontWeight: 800,
            color: dark,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            margin: '20px 0 8px',
          }}
        >
          {itinerary.title}
        </h1>
        <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.05rem, 2vw, 1.25rem)', fontStyle: 'italic', color: muted, margin: '0 0 24px' }}>
          {itinerary.tagline}
        </p>

        {/* At a glance */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 12,
            marginBottom: 32,
          }}
        >
          {[
            { label: 'Duration', value: `${itinerary.days} Days` },
            { label: 'Best time', value: itinerary.bestTime },
            { label: 'Departures', value: itinerary.departures },
          ].map((f) => (
            <div key={f.label} style={{ background: 'white', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 14, padding: '14px 16px' }}>
              <div style={{ fontFamily: 'var(--font-accent)', fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: muted, marginBottom: 4 }}>
                {f.label}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 600, color: dark, lineHeight: 1.4 }}>{f.value}</div>
            </div>
          ))}
        </div>

        <div style={{ fontFamily: 'var(--font-accent)', fontSize: '0.94rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: crimson, marginBottom: 24 }}>
          Route: {itinerary.route}
        </div>

        {itinerary.intro.split('\n\n').map((para, i) => (
          <p key={i} style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(1.05rem, 2vw, 1.15rem)', lineHeight: 1.85, color: '#3A3630', marginBottom: 24 }}>
            {para}
          </p>
        ))}

        <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.02rem', lineHeight: 1.7, color: '#555048', margin: '0 0 32px' }}>
          Every itinerary below travels with a private vehicle and driver throughout — the same way our tours run.
        </p>

        {/* Route at a glance (Phase 14, 14-day page) */}
        {itinerary.routeTable && (
          <>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.35rem, 3vw, 1.8rem)', fontWeight: 800, color: dark, margin: '40px 0 8px', letterSpacing: '-0.01em' }}>
              Route at a glance
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.98rem', lineHeight: 1.7, color: '#555048', margin: '0 0 20px' }}>
              Drive times are approximate and without stops. Sri Lanka roads outside the expressways are slow and winding, so we keep most drives under four hours.
            </p>
            <div style={{ overflowX: 'auto', background: 'white', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 16, boxShadow: '0 3px 18px rgba(0,0,0,0.03)', marginBottom: 8 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)', fontSize: '0.94rem', minWidth: 560 }}>
                <thead>
                  <tr style={{ background: `${gold}1A`, textAlign: 'left' }}>
                    {['Day', 'Overnight', 'Highlights', 'Drive'].map((h) => (
                      <th key={h} style={{ padding: '12px 16px', fontFamily: 'var(--font-accent)', fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: dark }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {itinerary.routeTable.map((row) => (
                    <tr key={row.day} style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                      <td style={{ padding: '12px 16px', fontWeight: 800, color: crimson, whiteSpace: 'nowrap' }}>{row.day}</td>
                      <td style={{ padding: '12px 16px', fontWeight: 700, color: dark, whiteSpace: 'nowrap' }}>{row.base}</td>
                      <td style={{ padding: '12px 16px', color: '#555048', lineHeight: 1.55 }}>{row.highlights}</td>
                      <td style={{ padding: '12px 16px', color: '#555048', lineHeight: 1.55 }}>{row.drive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Day by day */}
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.35rem, 3vw, 1.8rem)', fontWeight: 800, color: dark, margin: '40px 0 20px', letterSpacing: '-0.01em' }}>
          Day by day
        </h2>
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {itinerary.daysList.map((day) => (
            <li
              key={day.day}
              style={{ background: 'white', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 16, padding: '24px 26px', boxShadow: '0 3px 18px rgba(0,0,0,0.03)' }}
            >
              <div style={{ fontFamily: 'var(--font-accent)', fontSize: '0.8rem', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: crimson, marginBottom: 6 }}>
                Day {day.day}
                {day.location ? ` · ${day.location}` : ''}
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700, color: dark, margin: '0 0 10px', letterSpacing: '-0.01em' }}>
                {day.title}
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.75, color: '#555048', margin: '0 0 14px' }}>{day.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {day.highlights.map((h) => (
                  <span
                    key={h}
                    style={{
                      fontFamily: 'var(--font-accent)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: dark,
                      background: `${gold}1A`,
                      border: `1px solid ${gold}55`,
                      padding: '5px 12px',
                      borderRadius: 50,
                    }}
                  >
                    {h}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>

        {/* Guide sections (Phase 14, 14-day page) */}
        {itinerary.guideSections?.map((section) => (
          <section key={section.heading}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.35rem, 3vw, 1.8rem)', fontWeight: 800, color: dark, margin: '48px 0 16px', letterSpacing: '-0.01em' }}>
              {section.heading}
            </h2>
            {section.paragraphs.map((para, i) => (
              <p key={i} style={{ fontFamily: 'var(--font-body)', fontSize: '1.02rem', lineHeight: 1.8, color: '#3A3630', margin: '0 0 16px' }}>
                {para}
              </p>
            ))}
            {section.bullets && (
              <ul style={{ margin: '0 0 8px', paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {section.bullets.map((b) => (
                  <li key={b} style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.7, color: '#555048' }}>
                    {b}
                  </li>
                ))}
              </ul>
            )}
            {section.links && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
                {section.links.map((l) => (
                  <Link key={l.href} href={l.href} style={{ fontFamily: 'var(--font-body)', fontSize: '1.02rem', color: crimson, textDecoration: 'none' }}>
                    {l.label} →
                  </Link>
                ))}
              </div>
            )}
          </section>
        ))}

        {/* FAQ */}
        {itinerary.faqs.length > 0 && (
          <>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.35rem, 3vw, 1.8rem)', fontWeight: 800, color: dark, margin: '48px 0 20px', letterSpacing: '-0.01em' }}>
              Questions about this itinerary
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {itinerary.faqs.map((f) => (
                <div key={f.question} style={{ background: 'white', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 16, padding: '20px 24px' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.08rem', fontWeight: 700, color: dark, margin: '0 0 8px' }}>{f.question}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.98rem', lineHeight: 1.7, color: '#555048', margin: 0 }}>{f.answer}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* CTA — same treatment as the blog article pages */}
        <div style={{ marginTop: 48, padding: '32px', background: `linear-gradient(135deg, ${dark} 0%, #2C1A10 100%)`, borderRadius: 20, textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 700, color: 'white', marginBottom: 8 }}>
            {itinerary.bookableTour ? `Bookable as the ${itinerary.bookableTour.label} tour` : 'Want this itinerary, made yours?'}
          </div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.14rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, margin: '0 0 20px' }}>
            {itinerary.bookableTour
              ? `From $${itinerary.bookableTour.price.toLocaleString()} ${itinerary.bookableTour.priceLabel} — rated ${itinerary.bookableTour.rating} by ${itinerary.bookableTour.reviews} travellers.`
              : itinerary.priceNote}
          </p>
          <Link
            href={itinerary.bookableTour ? itinerary.bookableTour.href : itinerary.enhancedCta ? '/#contact' : '/contact'}
            style={{
              display: 'inline-block',
              background: `linear-gradient(135deg, ${crimson}, #E8344A)`,
              color: 'white',
              textDecoration: 'none',
              fontFamily: 'var(--font-accent)',
              fontSize: '0.94rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              padding: '14px 32px',
              borderRadius: 50,
            }}
          >
            {itinerary.bookableTour ? 'View the tour' : itinerary.enhancedCta ? 'Plan My Trip' : 'Ask us for a quote'}
          </Link>
          {itinerary.enhancedCta && (
            <a
              href={`https://wa.me/94773157171?text=${encodeURIComponent(`Hello Red Elephant, I would like a quote for the ${itinerary.days}-day Sri Lanka itinerary.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                marginLeft: 12,
                background: 'transparent',
                color: 'white',
                textDecoration: 'none',
                fontFamily: 'var(--font-accent)',
                fontSize: '0.94rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                padding: '13px 32px',
                borderRadius: 50,
                border: '1px solid rgba(255,255,255,0.45)',
              }}
            >
              WhatsApp us
            </a>
          )}
        </div>

        {/* Related links */}
        <div style={{ marginTop: 48 }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700, color: dark, margin: '0 0 16px' }}>Keep exploring</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {siblings.map((s) => (
              <Link key={s.id} href={s.href} style={{ fontFamily: 'var(--font-body)', fontSize: '1.02rem', color: crimson, textDecoration: 'none' }}>
                {s.label} →
              </Link>
            ))}
            {itinerary.relatedTours.map((t) => (
              <Link key={t.href} href={t.href} style={{ fontFamily: 'var(--font-body)', fontSize: '1.02rem', color: crimson, textDecoration: 'none' }}>
                {t.label} →
              </Link>
            ))}
            {itinerary.relatedArticles?.map((a) => (
              <Link key={a.href} href={a.href} style={{ fontFamily: 'var(--font-body)', fontSize: '1.02rem', color: crimson, textDecoration: 'none' }}>
                {a.label} →
              </Link>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 20 }}>
            {itinerary.relatedDestinations.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: dark,
                  background: 'white',
                  border: '1px solid rgba(0,0,0,0.1)',
                  padding: '7px 14px',
                  borderRadius: 50,
                  textDecoration: 'none',
                }}
              >
                {d.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
