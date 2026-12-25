'use client'

// Shared renderer for the itinerary pages — Phase 19 redesign:
// Design 2 "Day Chapters" from the approved design space
// (red-elephant-itinerary-page-designs), ported exactly: dark cinematic
// hero, route overview, sticky full-screen chapter scenes with a route
// rail, guide cards, FAQ accordion, related tours, enquiry band, fixed
// Plan My Trip / WhatsApp bar and scroll progress bar.
// All SEO content from src/app/data/itineraries.ts is preserved verbatim
// (intro, route-table bases/highlights/drive times inside the day cards,
// every day title/description/highlights, guide sections, FAQs matching
// the FAQPage schema, related links, price-on-request wording).
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Itinerary } from '../data/itineraries'

const ALL_ITINERARIES: { id: string; label: string; href: string }[] = [
  { id: '7-days', label: 'Sri Lanka Itinerary 7 Days', href: '/itineraries/7-days' },
  { id: '10-days', label: 'Sri Lanka Itinerary 10 Days', href: '/itineraries/10-days' },
  { id: '14-days', label: 'Sri Lanka Itinerary 14 Days', href: '/itineraries/14-days' },
]

// Related-tour card photos (mock mapping; every file opened and verified
// as genuine Sri Lanka before use).
const TOUR_IMAGES: Record<string, string> = {
  '/tours/honeymoon-bliss': '/assets/mirissa-home-page-hero.webp',
  '/tours/cultural-classic': '/assets/culture-package/sigiriya.webp',
  '/tours/highland-retreat': '/assets/tour-package-images/nuwara-eliya.webp',
  '/tours/coastal-escape': '/assets/beach-sunset.webp',
  '/tours/wildlife-safari': '/assets/tour-package-images/Yala-Luxury-Safari-Glamping.webp',
  '/tours/adventure-rush': '/assets/kitulgala-1.webp',
}

interface Chapter {
  title: string
  intro: string
  image: string
  alt: string
  days: number[]
}

interface PageDesign {
  heroImage: string
  heroAlt: string
  overviewHeading: string
  chips: string[]
  facts: { title: string; sub: string }[]
  chapters: Chapter[]
}

// Presentation mapping only — chapter groupings, mood lines and photos.
// 14-day chapters/copy are the approved mock verbatim; 7/10-day groupings
// follow the same pattern (the mock only specified 14-day content).
const DESIGN: Record<Itinerary['id'], PageDesign> = {
  '14-days': {
    heroImage: '/assets/mirissa-home-page-hero.webp',
    heroAlt: 'Coconut palms above the ocean at Mirissa, Sri Lanka',
    overviewHeading: 'Three nights in Ella and three by the sea',
    chips: ['14 days · fully private', 'Private vehicle + driver', 'Best Nov – Apr', 'Any start date', 'Price on request'],
    facts: [
      { title: '14 days', sub: 'Airport to airport, first night Negombo' },
      { title: '8 bases', sub: 'Three nights each in Ella and Mirissa' },
      { title: 'Private', sub: 'Your vehicle, your driver, your pace' },
      { title: 'Nov – Apr', sub: '' },
    ],
    chapters: [
      { title: 'Arrival', intro: 'Arrive, breathe out, and let the island come to you — a gentle first night by the sea.', image: '/assets/negombo-1.webp', alt: 'Fishing boat on Negombo beach at sunset', days: [1] },
      { title: 'Cultural Triangle', intro: 'The road turns green as you leave the coast for ancient rock country.', image: '/assets/tour-package-images/hot-air-ballonning.webp', alt: 'Hot air balloon over the Cultural Triangle at sunrise', days: [2, 3] },
      { title: 'Sacred Kandy', intro: 'Drums, incense and lamplight at Sri Lanka’s most sacred temple.', image: '/assets/kandy-asela-perahera.webp', alt: 'Esala Perahera procession in Kandy at night', days: [4] },
      { title: 'Tea Country', intro: 'Cool air, emerald tea gardens and old-world high tea.', image: '/assets/tour-package-images/nuwara-eliya.webp', alt: 'Tea estates around Nuwara Eliya', days: [5] },
      { title: 'Ella, Slowly', intro: 'One of the world’s great train rides, through cloud forest and tea.', image: '/assets/tour-package-images/nine-arch-with-train.webp', alt: 'Train crossing the Nine Arch Bridge in Ella', days: [6, 7, 8] },
      { title: 'Leopard Country', intro: 'Into leopard country — elephants, crocodiles and, with luck, a leopard.', image: '/assets/tour-package-images/Yala-Luxury-Safari-Glamping.webp', alt: 'Elephants on safari in Yala National Park', days: [9] },
      { title: 'The South Coast', intro: 'Swap safari dust for sea breeze and bare feet on warm sand.', image: '/assets/tour-package-images/blue-whale-watching.webp', alt: 'Blue whale tails off Mirissa', days: [10, 11, 12] },
      { title: 'Galle & Farewell', intro: 'Walk 400-year-old ramparts as the sun drops into the Indian Ocean.', image: '/assets/galle-1.webp', alt: 'Galle Fort lighthouse and ramparts', days: [13, 14] },
    ],
  },
  '10-days': {
    heroImage: '/assets/culture-package/sigiriya.webp',
    heroAlt: 'Sigiriya Rock Fortress above the jungle',
    overviewHeading: 'Ancient cities, a Yala safari and the south coast',
    chips: ['10 days · fully private', 'Private vehicle + driver', 'Best Oct – Apr', 'Daily departures', 'Price on request'],
    facts: [
      { title: '10 days', sub: 'Airport to airport, first night Negombo' },
      { title: '9 bases', sub: 'A moving route — the greatest hits in one loop' },
      { title: 'Private', sub: 'Your vehicle, your driver, your pace' },
      { title: 'Oct – Apr', sub: '' },
    ],
    chapters: [
      { title: 'Arrival', intro: 'Arrive, breathe out, and let the island come to you — a gentle first night by the sea.', image: '/assets/negombo-1.webp', alt: 'Fishing boat on Negombo beach at sunset', days: [1] },
      { title: 'Ancient Capitals', intro: 'White stupas, painted caves and a fortress in the sky — Sri Lanka’s first kingdoms.', image: '/assets/anuradhapura/ruwanweliseya-anuradhapura-gallery-1.webp', alt: 'Ruwanwelisaya stupa in Anuradhapura', days: [2, 3, 4] },
      { title: 'Sacred Kandy', intro: 'Drums, incense and lamplight at Sri Lanka’s most sacred temple.', image: '/assets/kandy-asela-perahera.webp', alt: 'Esala Perahera procession in Kandy at night', days: [5] },
      { title: 'Tea Country', intro: 'Cool air, emerald tea gardens and the cloud forest of Horton Plains.', image: '/assets/hatton/hatton-1.webp', alt: 'Misty tea hills and lake near Hatton', days: [6] },
      { title: 'Leopard Country', intro: 'Into leopard country — elephants, crocodiles and, with luck, a leopard.', image: '/assets/tour-package-images/Yala-Luxury-Safari-Glamping.webp', alt: 'Elephants on safari in Yala National Park', days: [7] },
      { title: 'Galle & the South Coast', intro: 'Fort ramparts, golden sand and whales at dawn to finish.', image: '/assets/galle-1.webp', alt: 'Galle Fort lighthouse and ramparts', days: [8, 9, 10] },
    ],
  },
  '7-days': {
    heroImage: '/assets/horton-plains-1.webp',
    heroAlt: 'Sambar deer on Horton Plains',
    overviewHeading: 'Kandy to Ella, the slow way',
    chips: ['7 days · fully private', 'Private vehicle + driver', 'Best Jan – Apr', 'Daily departures', 'Bookable as Highland Retreat'],
    facts: [
      { title: '7 days', sub: 'Kandy to Colombo, airport finish' },
      { title: '4 bases', sub: 'Slow hill-country stays, less packing' },
      { title: 'Private', sub: 'Your vehicle, your driver, your pace' },
      { title: 'Jan – Apr', sub: '' },
    ],
    chapters: [
      { title: 'Sacred Kandy', intro: 'Drums, incense and lamplight at Sri Lanka’s most sacred temple.', image: '/assets/kandy-asela-perahera.webp', alt: 'Esala Perahera procession in Kandy at night', days: [1] },
      { title: 'Tea Country', intro: 'Cool air, emerald tea gardens and the cloud forest of Horton Plains.', image: '/assets/tour-package-images/nuwara-eliya.webp', alt: 'Tea estates around Nuwara Eliya', days: [2, 3] },
      { title: 'Ella, Slowly', intro: 'One of the world’s great train rides, through cloud forest and tea.', image: '/assets/tour-package-images/nine-arch-with-train.webp', alt: 'Train crossing the Nine Arch Bridge in Ella', days: [4, 5] },
      { title: 'Colombo & Farewell', intro: 'Down from the hills to the capital, and one last night by the sea.', image: '/assets/tour-package-images/colombo-night-view.webp', alt: 'Colombo skyline and Lotus Tower at night', days: [6, 7] },
    ],
  },
}

const CSS = `
  .dc { --crimson:#C41E3A; --gold:#C9A96E; --gold2:#D4AF37; --dark:#1A1714; --ink:#0A0A0F; --ivory:#F8F5F0; --line:rgba(201,169,110,.35);
    background:var(--ink); color:var(--ivory); font-family:var(--font-body); overflow-x:hidden; }
  .dc *, .dc *::before, .dc *::after { box-sizing:border-box; }
  .dc h1, .dc h2, .dc h3 { font-family:var(--font-heading); font-weight:600; line-height:1.02; margin:0; }
  .dc img { object-fit:cover; }
  .dc a:focus-visible, .dc summary:focus-visible { outline:2px solid var(--gold2); outline-offset:3px; }
  .dc-kick { font-family:var(--font-accent); font-size:11px; font-weight:700; letter-spacing:.28em; text-transform:uppercase; color:var(--gold2); }
  .dc-btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; border-radius:999px; padding:15px 26px; min-height:52px;
    font-family:var(--font-body); font-size:15px; font-weight:800; text-decoration:none; }
  .dc-btn-red { background:var(--crimson); color:#fff; }
  .dc-btn-ghost { background:rgba(255,255,255,.12); border:1px solid rgba(255,255,255,.6); color:#fff; }
  .dc-btn-gold { background:var(--gold2); color:#1c1505; }
  .dc-cta-row { display:flex; flex-wrap:wrap; gap:12px; margin-top:24px; }
  .dc-section { padding:64px 56px; }
  .dc-inner { max-width:1240px; margin:0 auto; }
  .dc-section h2 { font-size:clamp(34px,4.5vw,52px); margin:8px 0 14px; }
  .dc-lead { font-size:16.5px; line-height:1.7; color:#bdb09a; max-width:760px; margin:0 0 16px; }
  /* Reveal (transform only; content visible without JS) */
  .dc.js .dc-rv { transform:translateY(34px); transition:transform .8s ease; }
  .dc.js .dc-rv.dc-in { transform:none; }
  /* Progress bar */
  .dc-progress { position:fixed; top:0; left:0; height:4px; width:100%; z-index:1100; transform-origin:0 50%; transform:scaleX(0);
    background:linear-gradient(90deg,var(--crimson),var(--gold2)); }
  /* Hero */
  .dc-hero { position:relative; min-height:640px; display:flex; align-items:flex-end; color:#fff; overflow:hidden; }
  .dc-hero-bg { position:absolute; inset:0; }
  .dc-hero-bg img { transform:scale(1.08); }
  .dc-hero::after { content:''; position:absolute; inset:0;
    background:linear-gradient(180deg, rgba(10,10,15,.25), rgba(10,10,15,.08) 40%, rgba(10,10,15,.88)); }
  .dc-hero-in { position:relative; z-index:2; padding:56px; width:100%; max-width:1352px; margin:0 auto; }
  .dc-back { display:inline-block; font-family:var(--font-accent); font-size:12px; font-weight:700; letter-spacing:.18em;
    text-transform:uppercase; color:#f0e3cb; text-decoration:none; margin-bottom:22px; }
  .dc-hero h1 { font-size:clamp(44px,7vw,84px); max-width:760px; }
  .dc-hero h1 em { color:var(--gold2); }
  .dc-tag { font-family:var(--font-heading); font-style:italic; font-size:clamp(22px,3vw,32px); color:#f0e3cb; margin-top:8px; }
  .dc-chips { display:flex; flex-wrap:wrap; gap:8px; margin-top:20px; }
  .dc-chip { border:1px solid rgba(255,255,255,.45); background:rgba(10,10,15,.45); padding:8px 13px; border-radius:999px;
    font-size:13px; font-weight:600; }
  /* Route overview */
  .dc-route-line { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:24px;
    font-family:var(--font-accent); font-weight:700; }
  .dc-route-line span { background:#1b1712; border:1px solid #3a3126; padding:9px 14px; border-radius:999px; }
  .dc-route-line i { color:var(--crimson); font-style:normal; }
  .dc-facts { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-top:28px; }
  .dc-fact { background:#171310; border:1px solid #33291d; border-radius:18px; padding:18px; }
  .dc-fact b { font-family:var(--font-heading); font-size:26px; font-weight:600; display:block; }
  .dc-fact span { color:#b3a58d; font-size:13.5px; line-height:1.5; display:block; margin-top:4px; }
  .dc-note { font-size:14px; line-height:1.65; color:#bdb09a; margin:20px 0 0; max-width:760px; }
  /* Chapters */
  .dc-chapters { position:relative; }
  .dc-rail { position:sticky; top:50vh; float:right; z-index:5; display:grid; gap:10px; margin-right:18px; }
  .dc-rail i { width:11px; height:11px; border-radius:50%; border:2px solid var(--gold2); transition:.3s; }
  .dc-rail i.dc-on { background:var(--crimson); border-color:#fff; transform:scale(1.35); }
  .dc-chapter { position:relative; min-height:100svh; display:flex; align-items:flex-end; overflow:hidden; border-radius:28px 28px 0 0; }
  .dc-chapter.dc-sticky { position:sticky; }
  .dc-chapter::after { content:''; position:absolute; inset:0;
    background:linear-gradient(90deg, rgba(10,10,15,.88), rgba(10,10,15,.45) 55%, rgba(10,10,15,.05)); }
  .dc-ch-in { position:relative; z-index:2; padding:56px; max-width:640px; width:100%; }
  .dc-ch-in h2 { font-size:clamp(42px,6vw,68px); margin:8px 0; }
  .dc-ch-in > p { color:#e6dbc6; line-height:1.7; margin:0; }
  .dc-days { display:grid; gap:10px; margin-top:20px; }
  .dc-day { background:rgba(10,10,15,.55); border:1px solid rgba(212,175,55,.4); border-radius:16px; padding:14px 16px; }
  .dc-day b { color:var(--gold2); }
  .dc-day h3 { font-size:23px; margin:4px 0 6px; }
  .dc-day p { color:#eee3cd; font-size:14.5px; line-height:1.65; margin:0; }
  .dc-day span { display:block; margin-top:6px; color:#eee3cd; font-size:14px; line-height:1.55; }
  .dc-day .dc-drive { color:var(--gold); font-weight:600; }
  /* Guide */
  .dc-guide { display:grid; grid-template-columns:repeat(auto-fit,minmax(300px,1fr)); gap:16px; margin-top:26px; }
  .dc-gcard { background:#171310; border:1px solid #33291d; border-radius:20px; padding:26px; }
  .dc-gcard h3 { font-size:27px; margin-bottom:10px; }
  .dc-gcard p { color:#bdb09a; font-size:14.5px; line-height:1.75; margin:0 0 12px; }
  .dc-gcard ul { margin:0; padding-left:18px; color:#bdb09a; font-size:14.5px; line-height:1.75; }
  .dc-gcard .dc-glinks { display:flex; flex-direction:column; gap:10px; margin-top:14px; }
  .dc-gcard .dc-glinks a { color:var(--gold2); font-weight:700; text-decoration:none; }
  /* FAQ */
  .dc-faq { border-top:1px solid var(--line); }
  .dc-faq summary { list-style:none; cursor:pointer; padding:20px 4px; display:flex; justify-content:space-between; align-items:center;
    gap:16px; min-height:60px; font-weight:700; font-size:16.5px; }
  .dc-faq summary::-webkit-details-marker { display:none; }
  .dc-faq summary::after { content:'+'; color:var(--crimson); font-size:24px; line-height:1; flex-shrink:0; }
  .dc-faq[open] summary::after { content:'−'; }
  .dc-faq summary h3 { font-family:var(--font-body); font-size:16.5px; font-weight:700; line-height:1.4; }
  .dc-faq p { margin:0 4px 20px; max-width:800px; color:#bdb09a; line-height:1.7; }
  /* Related */
  .dc-related { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:16px; margin-top:26px; }
  .dc-rel-card { position:relative; display:block; height:190px; border-radius:18px; overflow:hidden; text-decoration:none; color:#fff; }
  .dc-rel-card::after { content:''; position:absolute; inset:0;
    background:linear-gradient(180deg, rgba(10,10,15,.05), rgba(10,10,15,.85)); }
  .dc-rel-in { position:absolute; z-index:2; left:18px; right:18px; bottom:16px; }
  .dc-rel-in b { font-family:var(--font-heading); font-size:24px; font-weight:600; display:block; line-height:1.15; }
  .dc-rel-in span { font-size:12.5px; color:#e8dcc2; display:block; margin-top:4px; }
  .dc-pills { display:flex; flex-wrap:wrap; gap:8px; margin-top:22px; }
  .dc-pill { background:#1b1712; border:1px solid #3a3126; color:var(--ivory); padding:9px 14px; border-radius:999px;
    font-size:13.5px; font-weight:600; text-decoration:none; }
  .dc-pill:hover { border-color:var(--gold); }
  /* Enquiry */
  .dc-enquiry { position:relative; color:#fff; padding:84px 56px; overflow:hidden; }
  .dc-enquiry::after { content:''; position:absolute; inset:0;
    background:linear-gradient(90deg, rgba(10,10,15,.9), rgba(10,10,15,.35)); }
  .dc-enquiry-in { position:relative; z-index:2; max-width:640px; margin:0 auto 0 max(0px, calc((100% - 1240px) / 2)); }
  .dc-enquiry h2 { font-size:clamp(38px,5vw,58px); margin:8px 0 14px; }
  .dc-enquiry p { color:#eadfc8; line-height:1.7; margin:0; }
  .dc-spacer { height:96px; }
  /* Sticky bar */
  .dc-stickybar { position:fixed; left:50%; transform:translateX(-50%);
    bottom:calc(14px + env(safe-area-inset-bottom, 0px)); z-index:70; display:flex; gap:10px;
    background:rgba(10,10,15,.92); padding:10px; border-radius:999px; border:1px solid var(--line);
    box-shadow:0 18px 45px rgba(0,0,0,.45); width:min(680px, calc(100vw - 24px)); }
  .dc-stickybar a { flex:1; display:inline-flex; align-items:center; justify-content:center; font-weight:800;
    border-radius:999px; padding:14px 10px; min-height:50px; text-decoration:none; font-size:15px; text-align:center; }
  .dc-stickybar .dc-p { background:var(--crimson); color:#fff; }
  .dc-stickybar .dc-w { background:#f3e9d5; color:#241a08; }
  /* The sticky bar already carries WhatsApp; hide the floating circle here. */
  a[aria-label="Chat with us on WhatsApp"] { display:none !important; }
  @media (max-width:760px) {
    .dc-hero { min-height:600px; }
    .dc-hero-in { padding:34px 22px 120px; }
    .dc-hero h1 { font-size:46px; }
    .dc-section { padding:34px 22px; }
    .dc-facts { grid-template-columns:repeat(2,1fr); }
    .dc-chapter { min-height:640px; }
    .dc-ch-in { padding:30px 22px; }
    .dc-rail { display:none; }
    .dc-guide, .dc-related { grid-template-columns:1fr; }
    .dc-rel-card { height:150px; }
    .dc-enquiry { padding:34px 22px; }
    .dc-cta-row .dc-btn { flex:1 1 140px; padding:15px 12px; }
    a[aria-label="Scroll to top"] { display:none !important; }
  }
  @media (prefers-reduced-motion: reduce) {
    .dc *, .dc *::before, .dc *::after { transition:none !important; animation:none !important; }
    .dc.js .dc-rv { transform:none; }
  }
`

export default function ItineraryPage({ itinerary }: { itinerary: Itinerary }) {
  const rootRef = useRef<HTMLElement>(null)
  const design = DESIGN[itinerary.id]
  const siblings = ALL_ITINERARIES.filter((i) => i.id !== itinerary.id)
  const quoteHref = itinerary.days === 7
    ? '/#contact'
    : '/?package=' + encodeURIComponent(itinerary.days + '-day Sri Lanka itinerary') + '#contact'
  const whatsappHref = `https://wa.me/94773157171?text=${encodeURIComponent(
    `Hello Red Elephant, I would like a quote for the ${itinerary.days}-day Sri Lanka itinerary.`,
  )}`
  const routeStops = itinerary.route.split('→').map((s) => s.trim())
  const dayByNumber = new Map(itinerary.daysList.map((d) => [d.day, d]))
  const routeRowByDay = new Map((itinerary.routeTable ?? []).map((r) => [r.day, r]))
  const titleParts = itinerary.title.split(`${itinerary.days} Days`)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    root.classList.add('js')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const chapters = Array.from(root.querySelectorAll<HTMLElement>('.dc-chapter'))
    const dots = Array.from(root.querySelectorAll<HTMLElement>('.dc-rail i'))
    const progress = root.querySelector<HTMLElement>('.dc-progress')
    const heroImg = root.querySelector<HTMLElement>('.dc-hero-bg img')

    // Sticky stacking: each chapter sticks once fully in view (tall
    // chapters stick by their bottom edge so no day card is ever clipped),
    // then the next chapter scrolls over it. Without JS chapters simply
    // stack in flow and every word stays visible.
    const setStickyTops = () => {
      chapters.forEach((ch) => {
        ch.classList.add('dc-sticky')
        const top = Math.min(72, window.innerHeight - ch.offsetHeight)
        ch.style.top = `${top}px`
      })
    }
    setStickyTops()
    window.addEventListener('resize', setStickyTops)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          if (el.classList.contains('dc-rv')) el.classList.add('dc-in')
          const idx = chapters.indexOf(el)
          if (idx >= 0) dots.forEach((d, i) => d.classList.toggle('dc-on', i === idx))
        })
      },
      { threshold: 0.2 },
    )
    root.querySelectorAll('.dc-rv').forEach((el) => observer.observe(el))
    chapters.forEach((ch) => observer.observe(ch))

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        if (reduced) return
        const y = window.scrollY
        const max = document.documentElement.scrollHeight - window.innerHeight
        if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`
        if (heroImg && y < 900) heroImg.style.transform = `scale(1.08) translateY(${y * 0.12}px)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', setStickyTops)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <main ref={rootRef} className="dc">
      <style>{CSS}</style>
      <div className="dc-progress" aria-hidden="true" />

      {/* Hero */}
      <section className="dc-hero">
        <div className="dc-hero-bg">
          <Image src={design.heroImage} alt={design.heroAlt} fill priority sizes="100vw" />
        </div>
        <div className="dc-hero-in">
          <Link href="/packages" className="dc-back">← All tour packages</Link>
          <div className="dc-kick">Red Elephant · A journey in chapters</div>
          <h1>
            {titleParts[0]}
            <em>{itinerary.days} Days</em>
            {titleParts[1] ?? ''}
          </h1>
          <div className="dc-tag">{itinerary.tagline}</div>
          <div className="dc-chips">
            {design.chips.map((chip) => (
              <span key={chip} className="dc-chip">{chip}</span>
            ))}
          </div>
          <div className="dc-cta-row">
            <Link href={quoteHref} className="dc-btn dc-btn-red">Plan My Trip</Link>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="dc-btn dc-btn-ghost">WhatsApp us</a>
          </div>
        </div>
      </section>

      {/* Route overview */}
      <section className="dc-section dc-rv">
        <div className="dc-inner">
          <div className="dc-kick">The route</div>
          <h2>{design.overviewHeading}</h2>
          {itinerary.intro.split('\n\n').map((para, i) => (
            <p key={i} className="dc-lead">{para}</p>
          ))}
          <p className="dc-lead">
            Every itinerary below travels with a private vehicle and driver throughout — the same way our tours run.
          </p>
          <div className="dc-route-line" aria-label={`Route: ${itinerary.route}`}>
            {routeStops.map((stop, i) => (
              <span key={`${stop}-${i}`} style={{ display: 'contents' }}>
                {i > 0 && <i aria-hidden="true">→</i>}
                <span>{stop}</span>
              </span>
            ))}
          </div>
          <div className="dc-facts">
            {design.facts.map((fact, i) => (
              <div key={fact.title} className="dc-fact">
                <b>{fact.title}</b>
                <span>
                  {i === design.facts.length - 1
                    ? `${itinerary.bestTime} · Departures: ${itinerary.departures}`
                    : fact.sub}
                </span>
              </div>
            ))}
          </div>
          {itinerary.routeTable && (
            <p className="dc-note">
              Drive times are approximate and without stops. Sri Lanka roads outside the expressways are slow and winding, so we keep most drives under four hours.
            </p>
          )}
        </div>
      </section>

      {/* Day chapters */}
      <div className="dc-chapters">
        <div className="dc-rail" aria-hidden="true">
          {design.chapters.map((ch) => (
            <i key={ch.title} />
          ))}
        </div>
        {design.chapters.map((chapter, ci) => (
          <article key={chapter.title} className="dc-chapter">
            <Image src={chapter.image} alt={chapter.alt} fill sizes="100vw" />
            <div className="dc-ch-in">
              <div className="dc-kick">
                Chapter {ci + 1} of {design.chapters.length} ·{' '}
                {chapter.days.length === 1
                  ? `Day ${chapter.days[0]}`
                  : `Days ${chapter.days[0]}–${chapter.days[chapter.days.length - 1]}`}
              </div>
              <h2>{chapter.title}</h2>
              <p>{chapter.intro}</p>
              <div className="dc-days">
                {chapter.days.map((dayNum) => {
                  const day = dayByNumber.get(dayNum)
                  if (!day) return null
                  const row = routeRowByDay.get(dayNum)
                  return (
                    <div key={dayNum} className="dc-day">
                      <b>Day {day.day} · {row?.base ?? day.location ?? ''}</b>
                      <h3>{day.title}</h3>
                      <p>{day.description}</p>
                      {row && <span>{row.highlights}</span>}
                      <span>{day.highlights.join(' · ')}</span>
                      {row && <span className="dc-drive">◷ {row.drive}</span>}
                    </div>
                  )
                })}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Guide sections */}
      {itinerary.guideSections && itinerary.guideSections.length > 0 && (
        <section className="dc-section dc-rv">
          <div className="dc-inner">
            <div className="dc-kick">Good to know</div>
            <h2>Season, cost &amp; practical tips</h2>
            <div className="dc-guide">
              {itinerary.guideSections.map((section) => (
                <div key={section.heading} className="dc-gcard">
                  <h3>{section.heading}</h3>
                  {section.paragraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {section.links && (
                    <div className="dc-glinks">
                      {section.links.map((l) => (
                        <Link key={l.href} href={l.href}>{l.label} →</Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {itinerary.faqs.length > 0 && (
        <section className="dc-section dc-rv">
          <div className="dc-inner">
            <div className="dc-kick">Questions</div>
            <h2>Before you ask</h2>
            <div>
              {itinerary.faqs.map((f) => (
                <details key={f.question} className="dc-faq">
                  <summary>
                    <h3>{f.question}</h3>
                  </summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related */}
      <section className="dc-section dc-rv">
        <div className="dc-inner">
          <div className="dc-kick">Keep exploring</div>
          <h2>Related tours &amp; reading</h2>
          <div className="dc-related">
            {itinerary.relatedTours.map((t) => (
              <Link key={t.href} href={t.href} className="dc-rel-card">
                <Image src={TOUR_IMAGES[t.href] ?? design.heroImage} alt={t.label} fill sizes="(max-width:760px) 100vw, 33vw" />
                <span className="dc-rel-in">
                  <b>{t.label}</b>
                  <span>More details →</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="dc-pills">
            {siblings.map((s) => (
              <Link key={s.id} href={s.href} className="dc-pill">{s.label} →</Link>
            ))}
            {itinerary.relatedArticles?.map((a) => (
              <Link key={a.href} href={a.href} className="dc-pill">{a.label}</Link>
            ))}
            {itinerary.relatedDestinations.map((d) => (
              <Link key={d.href} href={d.href} className="dc-pill">{d.label}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry band */}
      <section className="dc-enquiry">
        <Image src="/assets/beach-sunset.webp" alt="Beach sunset in Sri Lanka" fill sizes="100vw" />
        <div className="dc-enquiry-in dc-rv">
          <div className="dc-kick">Your dates, your pace</div>
          <h2>Tell us when. We’ll shape the {itinerary.days} days around you.</h2>
          <p>
            {itinerary.bookableTour
              ? `Bookable as the ${itinerary.bookableTour.label} tour — from $${itinerary.bookableTour.price.toLocaleString()} ${itinerary.bookableTour.priceLabel}, rated ${itinerary.bookableTour.rating} by ${itinerary.bookableTour.reviews} travellers. Prefer to talk? WhatsApp +94 77 315 71 71.`
              : `${itinerary.priceNote} Prefer to talk? WhatsApp +94 77 315 71 71.`}
          </p>
          <div className="dc-cta-row">
            <Link
              href={itinerary.bookableTour ? itinerary.bookableTour.href : itinerary.enhancedCta ? quoteHref : '/contact'}
              className="dc-btn dc-btn-red"
            >
              {itinerary.bookableTour ? 'View the tour' : itinerary.enhancedCta ? 'Plan My Trip' : 'Ask us for a quote'}
            </Link>
            {/* Phase 20: the 7-day page is bookable, so its primary button
                stays "View the tour"; Plan My Trip joins as a ghost button
                beside WhatsApp, matching the 10/14-day CTA pair. */}
            {itinerary.bookableTour && itinerary.enhancedCta && (
              <Link href={quoteHref} className="dc-btn dc-btn-ghost">
                Plan My Trip
              </Link>
            )}
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="dc-btn dc-btn-gold">
              WhatsApp quote
            </a>
          </div>
        </div>
      </section>
      <div className="dc-spacer" aria-hidden="true" />

      {/* Sticky enquiry bar */}
      <div className="dc-stickybar">
        <Link href={quoteHref} className="dc-p">Plan My Trip</Link>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="dc-w">
          WhatsApp · +94 77 315 71 71
        </a>
      </div>
    </main>
  )
}
