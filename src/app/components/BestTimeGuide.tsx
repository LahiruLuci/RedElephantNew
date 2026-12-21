'use client'

// Phase 22: Best time to visit Sri Lanka guide — next-level design in the
// site's established language (Scroll Cinema hero, Day Chapters scenes,
// Choose Your Days panels): cinematic photo hero with parallax, an
// interactive month explorer with animated season meters, a season-at-a-
// glance table (all month facts server-rendered for SEO), experience
// photo cards, FAQ accordion, enquiry band and sticky mobile CTA bar.
// Brand colours only. Content stays visible if JS/animation fails.
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { MONTHS, BEST_TIME_FAQS } from '../data/best-time'

const WA = 'https://wa.me/94773157171?text=' + encodeURIComponent('Hi Red Elephant! I would like help choosing the best time for my Sri Lanka trip.')

const CSS = `
.bt{--crimson:#C41E3A;--gold:#C9A96E;--dark:#0A0A0F;--ink:#1A1714;--ivory:#F8F5F0;--muted:#8A8074;background:var(--ivory);color:var(--ink);overflow-x:hidden}
.bt *{box-sizing:border-box}
.bt-hero{position:relative;min-height:100svh;display:flex;align-items:flex-end;overflow:hidden;background:var(--dark)}
.bt-hero-img{position:absolute;inset:-12% 0;will-change:transform}
.bt-hero-img img{object-fit:cover}
.bt-hero-shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(10,10,15,.96) 0%,rgba(10,10,15,.45) 45%,rgba(10,10,15,.25) 75%,rgba(10,10,15,.55) 100%)}
.bt-hero-glow{position:absolute;left:50%;bottom:-30%;width:120vw;height:60vh;transform:translateX(-50%);background:radial-gradient(ellipse at center,rgba(196,30,58,.35),transparent 65%);pointer-events:none}
.bt-hero-in{position:relative;z-index:2;width:100%;max-width:1180px;margin:0 auto;padding:130px clamp(20px,5vw,56px) 56px;color:#fff}
.bt-eyebrow{display:flex;align-items:center;gap:12px;font-family:var(--font-accent);font-size:.82rem;font-weight:700;letter-spacing:.28em;text-transform:uppercase;color:var(--gold)}
.bt-eyebrow::before{content:"";width:44px;height:2px;background:var(--crimson)}
.bt h1{font-family:var(--font-heading);font-weight:600;font-size:clamp(2.7rem,7.5vw,5.6rem);line-height:1.02;letter-spacing:-.01em;margin:18px 0 0;max-width:12ch}
.bt h1 em{font-style:italic;color:var(--gold)}
.bt-answer{margin-top:26px;max-width:680px;background:rgba(10,10,15,.55);border:1px solid rgba(201,169,110,.4);border-radius:20px;padding:22px 24px;backdrop-filter:blur(10px);font-family:var(--font-body);font-size:1.08rem;line-height:1.75;color:rgba(255,255,255,.92)}
.bt-answer strong{color:#fff}
.bt-chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.bt-chip{font-family:var(--font-accent);font-size:.8rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:50px;padding:9px 16px;background:rgba(10,10,15,.35)}
.bt-chip b{color:var(--gold)}
.bt-scroll{margin-top:34px;font-family:var(--font-accent);font-size:.78rem;letter-spacing:.3em;text-transform:uppercase;color:rgba(255,255,255,.65);display:flex;align-items:center;gap:12px}
.bt-scroll::after{content:"";width:52px;height:1px;background:linear-gradient(90deg,var(--gold),transparent);animation:btLine 2.2s ease-in-out infinite}
@keyframes btLine{0%,100%{transform:scaleX(.4);transform-origin:left;opacity:.4}50%{transform:scaleX(1);opacity:1}}
.bt-sec{max-width:1180px;margin:0 auto;padding:clamp(56px,9vw,104px) clamp(20px,5vw,56px)}
.bt-kick{font-family:var(--font-accent);font-size:.82rem;font-weight:700;letter-spacing:.28em;text-transform:uppercase;color:var(--crimson);display:flex;align-items:center;gap:12px}
.bt-kick::before{content:"";width:44px;height:2px;background:var(--gold)}
.bt h2{font-family:var(--font-heading);font-weight:600;font-size:clamp(2rem,4.6vw,3.4rem);line-height:1.08;margin:16px 0 0;letter-spacing:-.01em}
.bt h2 em{font-style:italic;color:var(--crimson)}
.bt-lead{font-family:var(--font-body);font-size:1.12rem;line-height:1.8;color:#4a4238;max-width:760px;margin:20px 0 0}
.bt-dark{background:var(--dark);color:#fff;position:relative}
.bt-dark .bt-lead{color:rgba(255,255,255,.72)}
.bt-dark h2 em{color:var(--gold)}
.bt-months{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-top:40px}
.bt-month{appearance:none;border:1px solid rgba(201,169,110,.35);background:rgba(255,255,255,.04);color:#fff;border-radius:16px;padding:16px 6px 13px;cursor:pointer;font-family:var(--font-accent);transition:all .35s cubic-bezier(.22,1,.36,1);min-height:64px}
.bt-month b{display:block;font-size:1.02rem;letter-spacing:.14em;text-transform:uppercase}
.bt-month span{display:block;margin-top:5px;font-size:.68rem;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.55)}
.bt-month:hover{border-color:var(--gold);transform:translateY(-3px)}
.bt-month.on{background:linear-gradient(150deg,var(--crimson),#8B0000);border-color:transparent;box-shadow:0 14px 34px rgba(196,30,58,.4);transform:translateY(-3px)}
.bt-month.on span{color:rgba(255,255,255,.8)}
.bt-month:focus-visible,.bt a:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.bt-panel{margin-top:26px;border:1px solid rgba(201,169,110,.35);border-radius:28px;padding:clamp(24px,4.5vw,48px);background:linear-gradient(160deg,rgba(255,255,255,.06),rgba(255,255,255,.015));animation:btIn .55s cubic-bezier(.22,1,.36,1)}
@keyframes btIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
.bt-panel-top{display:flex;flex-wrap:wrap;align-items:baseline;gap:14px 22px}
.bt-panel h3{font-family:var(--font-heading);font-size:clamp(2.2rem,5vw,3.6rem);font-weight:600;margin:0;line-height:1}
.bt-verdict{font-family:var(--font-heading);font-style:italic;font-size:clamp(1.15rem,2.4vw,1.5rem);color:var(--gold)}
.bt-coast{margin-top:18px;font-family:var(--font-accent);font-weight:700;letter-spacing:.1em;text-transform:uppercase;font-size:.86rem;color:#fff}
.bt-coast b{color:var(--gold)}
.bt-weather{font-family:var(--font-body);font-size:1.08rem;line-height:1.8;color:rgba(255,255,255,.82);max-width:780px;margin:12px 0 0}
.bt-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:clamp(24px,4vw,52px);margin-top:30px}
.bt-hl{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.bt-hl li{font-family:var(--font-body);font-size:1.04rem;line-height:1.6;color:rgba(255,255,255,.88);padding-left:26px;position:relative}
.bt-hl li::before{content:"";position:absolute;left:0;top:.52em;width:14px;height:2px;background:var(--crimson)}
.bt-meters{display:grid;gap:16px;align-content:start}
.bt-meter{font-family:var(--font-accent);font-size:.78rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.75)}
.bt-meter-row{display:flex;justify-content:space-between;margin-bottom:7px}
.bt-meter-row b{color:var(--gold)}
.bt-track{height:7px;border-radius:50px;background:rgba(255,255,255,.12);overflow:hidden}
.bt-fill{height:100%;border-radius:50px;background:linear-gradient(90deg,var(--crimson),var(--gold));transition:width .8s cubic-bezier(.22,1,.36,1)}
.bt-cta-row{display:flex;flex-wrap:wrap;gap:14px;margin-top:34px}
.bt-btn{display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:var(--font-accent);font-size:.86rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;padding:16px 30px;border-radius:50px;transition:transform .3s,box-shadow .3s;min-height:52px}
.bt-btn:hover{transform:translateY(-2px)}
.bt-btn-crimson{background:linear-gradient(135deg,var(--crimson),#8B0000);color:#fff;box-shadow:0 12px 30px rgba(196,30,58,.35)}
.bt-btn-gold{background:linear-gradient(135deg,var(--gold),#a9853f);color:#1A1714}
.bt-btn-ghost{border:1px solid rgba(255,255,255,.4);color:#fff}
.bt-table-wrap{margin-top:40px;overflow-x:auto;border-radius:24px;border:1px solid rgba(26,23,20,.12);background:#fff;box-shadow:0 18px 50px rgba(26,23,20,.08);-webkit-overflow-scrolling:touch}
.bt table{border-collapse:collapse;width:100%;min-width:760px;font-family:var(--font-body)}
.bt th,.bt td{padding:15px 18px;text-align:left;font-size:.98rem;line-height:1.55;border-bottom:1px solid rgba(26,23,20,.08);vertical-align:top}
.bt thead th{font-family:var(--font-accent);font-size:.76rem;letter-spacing:.16em;text-transform:uppercase;background:var(--ink);color:#fff}
.bt thead th:first-child{border-top-left-radius:24px}.bt thead th:last-child{border-top-right-radius:24px}
.bt tbody th{font-family:var(--font-heading);font-size:1.12rem;font-weight:600;white-space:nowrap}
.bt tbody tr{transition:background .3s}.bt tbody tr:hover{background:#FBF6EC}
.bt-dots{color:var(--crimson);letter-spacing:3px;font-size:.8rem;white-space:nowrap}
.bt-dots i{color:rgba(26,23,20,.18);font-style:normal}
.bt-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:44px}
.bt-card{position:relative;border-radius:26px;overflow:hidden;min-height:380px;display:flex;align-items:flex-end;text-decoration:none;color:#fff;isolation:isolate}
.bt-card img{object-fit:cover;transition:transform 1.1s cubic-bezier(.22,1,.36,1);z-index:-2}
.bt-card::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(10,10,15,.94) 0%,rgba(10,10,15,.35) 55%,transparent 80%);z-index:-1}
.bt-card:hover img{transform:scale(1.07)}
.bt-card-in{padding:26px}
.bt-card .when{font-family:var(--font-accent);font-size:.74rem;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--gold)}
.bt-card h3{font-family:var(--font-heading);font-size:1.7rem;font-weight:600;margin:8px 0 8px;line-height:1.12}
.bt-card p{font-family:var(--font-body);font-size:.99rem;line-height:1.65;color:rgba(255,255,255,.85);margin:0}
.bt-note{margin-top:44px;border-radius:26px;background:linear-gradient(140deg,#241016,#0A0A0F 60%);color:#fff;padding:clamp(28px,5vw,52px);display:grid;grid-template-columns:1.2fr .8fr;gap:28px;align-items:center}
.bt-note h3{font-family:var(--font-heading);font-size:clamp(1.7rem,3.4vw,2.5rem);font-weight:600;margin:0;line-height:1.15}
.bt-note h3 em{font-style:italic;color:var(--gold)}
.bt-note p{font-family:var(--font-body);line-height:1.8;color:rgba(255,255,255,.8);margin:16px 0 0;font-size:1.05rem}
.bt-faq{margin-top:40px;display:grid;gap:14px}
.bt-faq details{background:#fff;border:1px solid rgba(26,23,20,.1);border-radius:20px;padding:6px 24px;transition:border-color .3s}
.bt-faq details[open]{border-color:rgba(196,30,58,.45)}
.bt-faq summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:18px;padding:18px 0;font-family:var(--font-heading);font-size:1.22rem;font-weight:600;min-height:52px}
.bt-faq summary::-webkit-details-marker{display:none}
.bt-faq summary::after{content:"+";font-family:var(--font-body);font-size:1.6rem;color:var(--crimson);transition:transform .35s;flex-shrink:0}
.bt-faq details[open] summary::after{transform:rotate(45deg)}
.bt-faq p{font-family:var(--font-body);line-height:1.8;color:#4a4238;margin:0 0 20px;font-size:1.04rem}
.bt-band{position:relative;overflow:hidden;color:#fff;text-align:center}
.bt-band img{object-fit:cover}
.bt-band-shade{position:absolute;inset:0;background:linear-gradient(rgba(10,10,15,.62),rgba(10,10,15,.88))}
.bt-band-in{position:relative;z-index:2;max-width:820px;margin:0 auto;padding:clamp(72px,11vw,130px) 22px}
.bt-band h2{color:#fff}.bt-band h2 em{color:var(--gold)}
.bt-band p{font-family:var(--font-body);font-size:1.12rem;line-height:1.8;color:rgba(255,255,255,.88);margin:20px auto 0;max-width:640px}
.bt-band .bt-cta-row{justify-content:center}
.bt-rel{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:30px}
.bt-rel a{font-family:var(--font-accent);font-size:.8rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.4);padding:11px 18px;border-radius:50px;background:rgba(10,10,15,.35);transition:all .3s}
.bt-rel a:hover{border-color:var(--gold);color:var(--gold)}
.bt-sticky{display:none}
.bt-progress{position:fixed;top:0;left:0;height:4px;background:linear-gradient(90deg,var(--crimson),var(--gold));z-index:60;width:0}
.bt-reveal{opacity:0;transform:translateY(30px);transition:opacity .9s cubic-bezier(.22,1,.36,1),transform .9s cubic-bezier(.22,1,.36,1)}
.bt-reveal.in{opacity:1;transform:none}
@media (max-width:900px){.bt-cards{grid-template-columns:1fr 1fr}.bt-grid{grid-template-columns:1fr}.bt-note{grid-template-columns:1fr}}
@media (max-width:680px){
.bt-hero-in{padding:110px 20px 96px}
.bt-answer{padding:18px 20px;font-size:1.02rem}
.bt-months{grid-template-columns:repeat(4,1fr);gap:8px}
.bt-month{min-height:60px;padding:13px 2px 11px}
.bt-cards{grid-template-columns:1fr}
.bt-card{min-height:320px}
.bt-cta-row .bt-btn{flex:1;justify-content:center}
.bt-sticky{display:flex;position:fixed;left:12px;right:12px;bottom:12px;z-index:55;gap:10px;background:rgba(10,10,15,.88);backdrop-filter:blur(12px);border:1px solid rgba(201,169,110,.4);border-radius:50px;padding:8px}
.bt-sticky a{flex:1;text-align:center;text-decoration:none;font-family:var(--font-accent);font-size:.82rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;padding:15px 8px;border-radius:50px;min-height:50px;display:flex;align-items:center;justify-content:center}
.bt-sticky .p{background:linear-gradient(135deg,var(--crimson),#8B0000);color:#fff}
.bt-sticky .w{background:linear-gradient(135deg,var(--gold),#a9853f);color:#1A1714}
.bt-band-in{padding-bottom:130px}
}
@media (prefers-reduced-motion:reduce){
.bt *, .bt *::before, .bt *::after{animation:none!important;transition:none!important}
.bt-reveal{opacity:1;transform:none}
}
`

const EXPERIENCES = [
  { when: 'Nov – Apr · peak Dec – Mar', title: 'Blue whales, Mirissa', text: 'Calm south-coast seas bring the largest animal on Earth close to shore. From May to August, the whales — and you — move to Trincomalee.', img: '/assets/tour-package-images/blue-whale-watching.webp', alt: 'Blue whale surfacing off the Sri Lanka coast', href: '/blog/whales' },
  { when: 'Feb – Jul · check Sep – Oct', title: 'Leopards in Yala', text: 'Dry-season waterholes pull leopards and elephants into the open. The main blocks usually close for several weeks around September–October — we confirm before you book.', img: '/assets/tour-package-images/Yala-Luxury-Safari-Glamping.webp', alt: 'Elephants on safari in Yala National Park, Sri Lanka', href: '/tours/wildlife-safari' },
  { when: 'Jan – Apr driest', title: 'Sigiriya at sunrise', text: 'The Cultural Triangle sits in the dry zone and works most of the year. Climb before 7 AM for golden light, cool air and an empty summit.', img: '/assets/culture-package/sigiriya.webp', alt: 'Sigiriya rock fortress rising above the Sri Lanka plains', href: '/blog/sigiriya' },
  { when: 'Dec – Apr clearest', title: 'Tea country mornings', text: 'Nuwara Eliya and Ella are cool all year. The clearest views come December to April; walk early, as mist rolls in by afternoon.', img: '/assets/tour-package-images/nine-arch-with-train.webp', alt: 'Train crossing the Nine Arch Bridge in Ella, Sri Lanka', href: '/blog/tea' },
  { when: 'May – Sep', title: 'East-coast beaches', text: 'While the south coast is in monsoon, Trincomalee, Pasikudah and Arugam Bay are dry — calm swimming, snorkelling and surf season.', img: '/assets/arugam-bay-1.webp', alt: 'Fishing boats on the beach at Arugam Bay, Sri Lanka', href: '/packages' },
  { when: 'Jul or Aug · dates change yearly', title: 'Kandy Esala Perahera', text: 'Ten nights of drummers, dancers, fire and caparisoned elephants honouring the Sacred Tooth Relic. Book Kandy early — the city fills completely.', img: '/assets/kandy-asela-perahera.webp', alt: 'Kandy Esala Perahera procession in Sri Lanka', href: '/itineraries/10-days' },
]

function Dots({ score }: { score: number }) {
  return (
    <span className="bt-dots" aria-label={`${score} out of 5`}>
      {'●'.repeat(score)}<i>{'●'.repeat(5 - score)}</i>
    </span>
  )
}

export default function BestTimeGuide() {
  const [month, setMonth] = useState(1) // February — the classic answer
  const heroImg = useRef<HTMLDivElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const m = MONTHS[month]

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const onScroll = () => {
      const y = window.scrollY
      if (progress.current) {
        const h = document.documentElement.scrollHeight - window.innerHeight
        progress.current.style.width = h > 0 ? `${Math.min(100, (y / h) * 100)}%` : '0'
      }
      if (!reduced && heroImg.current && y < window.innerHeight * 1.2) {
        heroImg.current.style.transform = `translateY(${y * 0.28}px) scale(1.06)`
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const els = root.current?.querySelectorAll('.bt-reveal')
    let io: IntersectionObserver | undefined
    if (els && 'IntersectionObserver' in window && !reduced) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io?.unobserve(e.target) } })
      }, { threshold: 0.12 })
      els.forEach((el) => io?.observe(el))
    } else {
      els?.forEach((el) => el.classList.add('in'))
    }
    return () => { window.removeEventListener('scroll', onScroll); io?.disconnect() }
  }, [])

  const meters: [string, number][] = [
    ['South & west coast', m.scores.southWest],
    ['East coast', m.scores.east],
    ['Hill country', m.scores.hills],
    ['Cultural Triangle', m.scores.triangle],
  ]

  return (
    <div className="bt" ref={root}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="bt-progress" ref={progress} aria-hidden="true" />

      {/* ── Cinematic hero ── */}
      <header className="bt-hero">
        <div className="bt-hero-img" ref={heroImg}>
          <Image src="/assets/beach-sunset.webp" alt="Sunset over the ocean on Sri Lanka's south coast" fill priority sizes="100vw" />
        </div>
        <div className="bt-hero-shade" />
        <div className="bt-hero-glow" />
        <div className="bt-hero-in">
          <div className="bt-eyebrow">Sri Lanka Travel Guide</div>
          <h1>Best Time to Visit <em>Sri Lanka</em></h1>
          <div className="bt-answer">
            <strong>The short answer:</strong> December to March is best for the classic route — ancient cities,
            tea country and the south coast, with February often the finest month of all. Travelling May to
            September? The east coast is dry and sunny instead. Sri Lanka has two monsoons, so{' '}
            <strong>somewhere on the island is in season every month</strong> — this guide shows you where.
          </div>
          <div className="bt-chips">
            <span className="bt-chip"><b>Dec – Mar</b>&nbsp; South coast classic</span>
            <span className="bt-chip"><b>May – Sep</b>&nbsp; East coast season</span>
            <span className="bt-chip"><b>Oct – Nov</b>&nbsp; Stay flexible</span>
          </div>
          <div className="bt-scroll">Tap your month below</div>
        </div>
      </header>

      {/* ── Interactive month explorer ── */}
      <section className="bt-dark">
        <div className="bt-sec">
          <div className="bt-kick bt-reveal">Month Explorer</div>
          <h2 className="bt-reveal">When are <em>you</em> travelling?</h2>
          <p className="bt-lead bt-reveal">
            Tap a month. We will show you the right coast, the weather to expect, what is in season —
            and the itinerary that fits.
          </p>
          <div className="bt-months" role="tablist" aria-label="Choose your travel month">
            {MONTHS.map((mo, i) => (
              <button
                key={mo.name}
                type="button"
                role="tab"
                aria-selected={month === i}
                className={`bt-month${month === i ? ' on' : ''}`}
                onClick={() => setMonth(i)}
              >
                <b>{mo.short}</b>
                <span>{mo.scores.southWest >= 4 ? 'South coast' : mo.scores.east >= 4 ? 'East coast' : 'Flexible'}</span>
              </button>
            ))}
          </div>

          <div className="bt-panel" key={m.name}>
            <div className="bt-panel-top">
              <h3>{m.name}</h3>
              <span className="bt-verdict">{m.verdict}</span>
            </div>
            <div className="bt-coast">Go to: <b>{m.bestCoast}</b></div>
            <p className="bt-weather">{m.weather}</p>
            <div className="bt-grid">
              <ul className="bt-hl">
                {m.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <div className="bt-meters" aria-label={`${m.name} season scores by region`}>
                {meters.map(([label, score]) => (
                  <div className="bt-meter" key={label}>
                    <div className="bt-meter-row"><span>{label}</span><b>{score}/5</b></div>
                    <div className="bt-track"><div className="bt-fill" style={{ width: `${score * 20}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bt-cta-row">
              <Link className="bt-btn bt-btn-crimson" href={m.itinerary.href}>See the {m.itinerary.label.replace('Sri Lanka itinerary ', '')} route →</Link>
              <a className="bt-btn bt-btn-ghost" href={WA} target="_blank" rel="noopener noreferrer">WhatsApp us your dates</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Season at a glance (server-rendered facts) ── */}
      <section>
        <div className="bt-sec">
          <div className="bt-kick bt-reveal">Season at a Glance</div>
          <h2 className="bt-reveal">Two monsoons, <em>one island</em></h2>
          <p className="bt-lead bt-reveal">
            The south-west monsoon (about May to September) rains on the west and south coasts and the western
            hills. The north-east monsoon (about December to February) wets the east and north. Between them,
            March–April and October–November are inter-monsoon weeks with afternoon storms. Scores below are a
            planning guide from local experience — never a weather guarantee.
          </p>
          <div className="bt-table-wrap bt-reveal">
            <table>
              <thead>
                <tr><th>Month</th><th>South &amp; west coast</th><th>East coast</th><th>Hill country</th><th>Cultural Triangle</th><th>Where to focus</th></tr>
              </thead>
              <tbody>
                {MONTHS.map((mo) => (
                  <tr key={mo.name}>
                    <th scope="row">{mo.name}</th>
                    <td><Dots score={mo.scores.southWest} /></td>
                    <td><Dots score={mo.scores.east} /></td>
                    <td><Dots score={mo.scores.hills} /></td>
                    <td><Dots score={mo.scores.triangle} /></td>
                    <td>{mo.bestCoast}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── By experience ── */}
      <section style={{ background: '#fff' }}>
        <div className="bt-sec">
          <div className="bt-kick bt-reveal">By Experience</div>
          <h2 className="bt-reveal">Time it for what <em>you love</em></h2>
          <div className="bt-cards">
            {EXPERIENCES.map((x) => (
              <Link key={x.title} href={x.href} className="bt-card bt-reveal">
                <Image src={x.img} alt={x.alt} fill sizes="(max-width:680px) 100vw, (max-width:900px) 50vw, 33vw" />
                <div className="bt-card-in">
                  <div className="when">{x.when}</div>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="bt-note bt-reveal">
            <div>
              <h3>Crowds &amp; prices follow <em>the season</em></h3>
              <p>
                December to March on the south coast — and Christmas to New Year above all — is the busiest and
                most expensive window; the best hotels and whale boats book out. April, September and November
                usually mean softer prices and quieter sights, traded against more flexible weather. We quote
                honestly for your exact dates, price on request, with your own private vehicle and driver for
                the whole tour.
              </p>
            </div>
            <div className="bt-cta-row" style={{ marginTop: 0 }}>
              <Link className="bt-btn bt-btn-crimson" href="/#contact">Plan My Trip</Link>
              <Link className="bt-btn bt-btn-ghost" href="/packages">See tour packages</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section>
        <div className="bt-sec">
          <div className="bt-kick bt-reveal">Questions</div>
          <h2 className="bt-reveal">Before <em>you ask</em></h2>
          <div className="bt-faq">
            {BEST_TIME_FAQS.map((f) => (
              <details key={f.question}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Enquiry band ── */}
      <section className="bt-band">
        <Image src="/assets/mirissa-home-page-hero.webp" alt="Coconut palms above the ocean at Mirissa, Sri Lanka" fill sizes="100vw" />
        <div className="bt-band-shade" />
        <div className="bt-band-in">
          <h2>Tell us your dates.<br /><em>We pick the right coast.</em></h2>
          <p>
            Every Red Elephant tour is private and tailor-made, so the route bends around your month —
            south coast in February, east coast in July, flexible in October. Price on request.
          </p>
          <div className="bt-cta-row">
            <Link className="bt-btn bt-btn-crimson" href="/#contact">Plan My Trip</Link>
            <a className="bt-btn bt-btn-gold" href={WA} target="_blank" rel="noopener noreferrer">WhatsApp +94 77 315 71 71</a>
          </div>
          <nav className="bt-rel" aria-label="Related pages">
            <Link href="/itineraries/7-days">7 days</Link>
            <Link href="/itineraries/10-days">10 days</Link>
            <Link href="/itineraries/14-days">14 days</Link>
            <Link href="/packages">Tour packages</Link>
            <Link href="/blog/whales">Whale watching guide</Link>
            <Link href="/blog">All stories</Link>
          </nav>
        </div>
      </section>

      {/* ── Sticky mobile CTA ── */}
      <div className="bt-sticky">
        <Link className="p" href="/#contact">Plan My Trip</Link>
        <a className="w" href={WA} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </div>
  )
}
