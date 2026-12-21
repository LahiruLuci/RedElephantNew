'use client';

/* Phase 21: India section added after the six tour cards (Tom approved
   19 Dec 2026; Search Console shows India is the top country). Existing
   hero/panels/cards/trust/CTA, metadata and link destinations unchanged.
   Phase 17: Packages page redesign — Design 1 "Choose Your Days"
   (approved design space: red-elephant-packages-page-designs, Concept 1).
   Design only: navigation, footer, metadata (packages/layout.tsx) and all
   existing link destinations are unchanged. Tour/itinerary buttons keep
   pointing at the existing /tours/<id>, /itineraries/<id>, /#contact and
   WhatsApp destinations.
   Phase 18 small fixes (Tom): itinerary panels and tour cards fully
   clickable (stretched-link pattern, buttons keep their destinations),
   hero background photo, card "Enquire" buttons renamed "More Details". */

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { packages } from '../data/packages';

const WA = 'https://wa.me/94773157171';
const waLink = (msg: string) => `${WA}?text=${encodeURIComponent(msg)}`;

/* ── Day panels (approved design copy; links = existing itinerary pages) ── */
const PANELS = [
  {
    days: 7,
    name: 'Highland Retreat Route',
    route: ['Negombo', 'Kandy', 'Nuwara Eliya', 'Ella'],
    href: '/itineraries/7-days',
    img: '/assets/horton-plains-1.webp',
    alt: 'Horton Plains highlands in Sri Lanka',
    badge: null as string | null,
    waMsg: 'Hi Red Elephant! Please tell me more about your 7-day itinerary.',
  },
  {
    days: 10,
    name: 'Culture & Coast',
    route: ['Negombo', 'Sigiriya', 'Kandy', 'Ella', 'Mirissa'],
    href: '/itineraries/10-days',
    img: '/assets/mirissa-home-page-hero.webp',
    alt: "Mirissa beach on Sri Lanka's south coast",
    badge: 'The Classic Route',
    waMsg: 'Hi Red Elephant! Please tell me more about your 10-day itinerary.',
  },
  {
    days: 14,
    name: 'The Full Island',
    route: ['Negombo', 'Sigiriya', 'Kandy', 'Ella', 'Yala', 'Mirissa', 'Galle'],
    href: '/itineraries/14-days',
    /* Design mock used hero-sl-leopard.jpg, which actually shows stone
       stupas (not Sri Lanka). Replaced with the real Yala safari photo
       already used as the Ultimate Safari hero image. */
    img: '/assets/tour-package-images/Yala-Luxury-Safari-Glamping.webp',
    alt: 'Elephants on a Yala safari track, Sri Lanka',
    badge: null as string | null,
    waMsg: 'Hi Red Elephant! Please tell me more about your 14-day itinerary.',
  },
];

/* ── Signature tours (approved design order/routes/photos;
      names, days and ratings come from src/app/data/packages.ts) ── */
const TOUR_CARDS = [
  { id: 'cultural-classic', route: ['Negombo', 'Sigiriya', 'Dambulla', 'Kandy'], img: '/assets/culture-package/sigiriya.webp', alt: 'Sigiriya rock fortress, Sri Lanka' },
  { id: 'coastal-escape', route: ['Negombo', 'Hikkaduwa', 'Galle', 'Mirissa'], img: '/assets/hikkaduwa-beach-1.webp', alt: 'Hikkaduwa beach, Sri Lanka' },
  { id: 'wildlife-safari', route: ['Sigiriya', 'Kandy', 'Yala'], img: '/assets/yala-national-park-1.webp', alt: 'Yala National Park, Sri Lanka' },
  { id: 'highland-retreat', route: ['Kandy', 'Nuwara Eliya', 'Ella'], img: '/assets/travel-in-Sri-Lanka.webp', alt: 'Nine Arch Bridge in Ella, Sri Lanka' },
  { id: 'adventure-rush', route: ['Kitulgala', 'Ella', 'Yala'], img: '/assets/kitulgala-1.webp', alt: 'Kitulgala adventure activities, Sri Lanka' },
  { id: 'honeymoon-bliss', route: ['Sigiriya', 'Kandy', 'Ella', 'Mirissa'], img: '/assets/honeymoon-in-beach.webp', alt: 'Couple on a Sri Lanka beach at sunset' },
];

const TRUST = [
  { head: 'Private vehicle + driver', sub: 'Included with every full tour — your own car, your own pace' },
  { head: 'Tailor-made for you', sub: 'Every route adjusted to your days, hotels and interests' },
  { head: 'Price on request', sub: 'One honest quote on WhatsApp — no shop checkout, no surprises' },
  { head: 'Local Sri Lanka team', sub: 'Real people in Sri Lanka planning your journey with you' },
];

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function RouteLine({ stops, className }: { stops: string[]; className: string }) {
  return (
    <p className={className}>
      {stops.map((s, i) => (
        <span key={s}>
          {i > 0 && <span className="cyd-arrow"> → </span>}
          {s}
        </span>
      ))}
    </p>
  );
}

const CSS = `
  .cyd { background:#F8F5F0; overflow-x:hidden; }
  .cyd *, .cyd *::before, .cyd *::after { box-sizing:border-box; }
  .cyd-wrap { max-width:1180px; margin:0 auto; }

  /* Buttons */
  .cyd-btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:44px; padding:10px 20px; border-radius:999px; font-family:var(--font-body); font-size:14px; font-weight:800; text-decoration:none; transition:background .25s ease, transform .25s ease; white-space:nowrap; }
  .cyd-btn:active { transform:scale(.98); }
  .cyd-btn-crimson { background:#C41E3A; color:#fff; box-shadow:0 12px 30px rgba(196,30,58,.35); }
  .cyd-btn-crimson:hover { background:#9E1830; }
  .cyd-btn-gold { background:linear-gradient(135deg,#D4AF37,#C9A96E); color:#241a05; }
  .cyd-btn-gold:hover { background:linear-gradient(135deg,#C9A96E,#D4AF37); }
  .cyd-btn-sm { min-height:44px; padding:10px 16px; font-size:13px; }

  .cyd-eyebrow { font-family:var(--font-accent); font-size:11px; font-weight:600; letter-spacing:.34em; text-transform:uppercase; }
  .cyd-arrow { color:#C41E3A; font-weight:700; }
  .cyd-sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }

  /* Hero */
  .cyd-hero { position:relative; background:#0A0A0F; color:#F8F5F0; padding-top:72px; overflow:hidden; }
  .cyd-hero-bg { object-fit:cover; object-position:center 38%; }
  .cyd-hero-overlay { position:absolute; inset:0; background:linear-gradient(180deg, rgba(10,10,15,.78) 0%, rgba(10,10,15,.58) 42%, rgba(10,10,15,.9) 100%); pointer-events:none; }
  .cyd-hero::before { content:''; position:absolute; z-index:1; inset:auto -20% -55% -20%; height:75%; background:radial-gradient(ellipse at center, rgba(196,30,58,.4), transparent 65%); pointer-events:none; }
  .cyd-hero .cyd-wrap { position:relative; z-index:2; }
  .cyd-hero-head { position:relative; text-align:center; padding:clamp(18px,4vw,42px) 20px 26px; }
  .cyd-hero-head .cyd-eyebrow { color:#C9A96E; display:block; }
  .cyd-h1 { margin:0; font-weight:600; }
  .cyd-h1-big { display:block; font-family:var(--font-heading); font-weight:600; font-size:clamp(40px,7.5vw,76px); line-height:1.02; color:#F8F5F0; margin-top:14px; }
  .cyd-h1-big em { font-style:italic; color:#C9A96E; }
  .cyd-hero-sub { font-family:var(--font-body); font-size:15px; line-height:1.65; color:#e6dac4; max-width:560px; margin:18px auto 0; }

  /* Day panels */
  .cyd-panels { position:relative; display:flex; gap:12px; padding:0 clamp(12px,3vw,36px) clamp(28px,4vw,44px); height:min(560px,78vw); min-height:440px; }
  .cyd-panel { position:relative; flex:1 1 0; border-radius:20px; overflow:hidden; cursor:pointer; transition:flex .65s cubic-bezier(.22,1,.36,1); outline-offset:3px; }
  .cyd-panel.active { flex:2.6 1 0; }
  .cyd-panel-img { object-fit:cover; transition:transform 1.2s ease; }
  .cyd-panel.active .cyd-panel-img { transform:scale(1.06); }
  .cyd-panel-overlay { position:absolute; inset:0; background:linear-gradient(180deg, rgba(10,10,15,.08) 30%, rgba(10,10,15,.55) 62%, rgba(10,10,15,.92)); }
  /* Whole panel clickable: stretched link under the buttons (valid HTML,
     no nested links; buttons keep their own destinations). */
  .cyd-panel-link { position:absolute; inset:0; z-index:1; border-radius:20px; }
  .cyd-panel-link:focus-visible { outline:3px solid #D4AF37; outline-offset:-3px; }
  .cyd-panel-badge { position:absolute; top:16px; left:16px; z-index:2; background:#D4AF37; color:#241a05; font-family:var(--font-body); font-size:10.5px; font-weight:800; letter-spacing:.12em; text-transform:uppercase; padding:6px 12px; border-radius:999px; pointer-events:none; }
  .cyd-panel-plus { position:absolute; top:16px; right:16px; z-index:2; width:38px; height:38px; border-radius:50%; border:1px solid rgba(248,245,240,.7); background:rgba(10,10,15,.3); color:#F8F5F0; display:flex; align-items:center; justify-content:center; font-size:18px; line-height:1; transition:transform .45s ease, background .45s ease, border-color .45s ease; pointer-events:none; }
  .cyd-panel.active .cyd-panel-plus { background:#C41E3A; border-color:#C41E3A; transform:rotate(45deg); }
  .cyd-panel-body { position:absolute; left:0; right:0; bottom:0; z-index:2; padding:20px; color:#F8F5F0; pointer-events:none; }
  .cyd-panel-ctas a { pointer-events:auto; }
  .cyd-panel-num { font-family:var(--font-heading); font-weight:700; font-size:clamp(52px,7vw,84px); line-height:.9; }
  .cyd-panel-days { font-family:var(--font-accent); font-size:12px; font-weight:600; letter-spacing:.34em; text-transform:uppercase; color:#C9A96E; margin-top:6px; }
  .cyd-panel-name { font-family:var(--font-heading); font-weight:600; font-size:clamp(20px,2.6vw,30px); line-height:1.12; margin:10px 0 0; }
  .cyd-panel-route { font-family:var(--font-body); font-size:13px; font-weight:600; color:#f0e6d4; margin:10px 0 0; opacity:0; max-height:0; overflow:hidden; transition:opacity .5s ease .1s, max-height .5s ease .1s; }
  .cyd-panel.active .cyd-panel-route { opacity:1; max-height:60px; }
  .cyd-panel-ctas { display:flex; flex-wrap:wrap; gap:10px; margin-top:16px; }
  .cyd-panel-ctas .cyd-active-only { display:none; }
  .cyd-panel.active .cyd-panel-ctas .cyd-active-only { display:inline-flex; animation:cydRise .45s ease both; }
  .cyd-panel.active .cyd-panel-ctas .cyd-inactive-only { display:none; }
  @keyframes cydRise { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }

  /* Signature tours */
  .cyd-tours-head { text-align:center; padding:clamp(40px,6vw,64px) clamp(16px,4vw,44px) 8px; }
  .cyd-tours-head .cyd-eyebrow { color:#C41E3A; }
  .cyd-tours-title { font-family:var(--font-heading); font-weight:600; font-size:clamp(32px,5vw,50px); line-height:1.05; color:#241d16; margin:12px 0 0; }
  .cyd-tours-sub { font-family:var(--font-body); font-size:14.5px; line-height:1.65; color:#6f6252; max-width:560px; margin:14px auto 0; }
  .cyd-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; padding:26px clamp(16px,4vw,44px) 10px; }
  .cyd-card { position:relative; background:#fff; border-radius:20px; overflow:hidden; box-shadow:0 14px 36px rgba(36,29,22,.1); display:flex; flex-direction:column; transition:transform .35s ease, box-shadow .35s ease; }
  .cyd-card:hover { transform:translateY(-6px); box-shadow:0 26px 50px rgba(36,29,22,.16); }
  /* Whole card clickable: stretched link under the card body content. */
  .cyd-card-link { position:absolute; inset:0; z-index:1; border-radius:20px; }
  .cyd-card-link:focus-visible { outline:3px solid #C41E3A; outline-offset:-3px; }
  .cyd-card-photo { position:relative; height:190px; overflow:hidden; }
  .cyd-card-img { object-fit:cover; transition:transform .9s ease; }
  .cyd-card:hover .cyd-card-img { transform:scale(1.08); }
  .cyd-card-pill { position:absolute; top:14px; left:14px; z-index:2; background:rgba(10,10,15,.72); backdrop-filter:blur(6px); color:#C9A96E; font-family:var(--font-body); font-size:12px; font-weight:700; padding:6px 12px; border-radius:999px; pointer-events:none; }
  .cyd-card-body { position:relative; z-index:2; padding:18px; display:flex; flex-direction:column; gap:8px; flex:1; pointer-events:none; }
  .cyd-card-body a { pointer-events:auto; }
  .cyd-stars { font-family:var(--font-body); font-size:13px; color:#241d16; }
  .cyd-stars .cyd-star-glyphs { color:#b98a1e; letter-spacing:2px; margin-right:6px; }
  .cyd-stars strong { font-weight:800; }
  .cyd-card-name { font-family:var(--font-heading); font-weight:700; font-size:26px; line-height:1.05; color:#241d16; margin:0; }
  .cyd-card-route { font-family:var(--font-body); font-size:12.5px; font-weight:600; line-height:1.7; color:#6f6252; margin:0; }
  .cyd-card-foot { margin-top:auto; padding-top:12px; border-top:1px solid #EFE7DA; display:flex; align-items:center; justify-content:space-between; gap:12px; }
  .cyd-price-small { font-family:var(--font-body); font-size:12.5px; font-weight:700; color:#6f6252; }
  .cyd-price-big { font-family:var(--font-body); font-size:13.5px; font-weight:800; color:#241d16; }

  /* India section (Phase 21) */
  .cyd-india { padding:clamp(40px,6vw,64px) clamp(16px,4vw,44px) 6px; }
  .cyd-india-top { display:grid; grid-template-columns:1fr 1.15fr; gap:clamp(20px,4vw,44px); align-items:center; }
  .cyd-india-photo { position:relative; height:340px; border-radius:20px; overflow:hidden; box-shadow:0 18px 42px rgba(36,29,22,.16); }
  .cyd-india-img { object-fit:cover; }
  .cyd-india-copy .cyd-eyebrow { color:#C41E3A; }
  .cyd-india-title { font-family:var(--font-heading); font-weight:600; font-size:clamp(30px,4.6vw,46px); line-height:1.06; color:#241d16; margin:12px 0 0; }
  .cyd-india-title em { font-style:italic; color:#C41E3A; }
  .cyd-india-text { font-family:var(--font-body); font-size:14.5px; line-height:1.7; color:#6f6252; margin:16px 0 0; }
  .cyd-india-text strong { color:#241d16; }
  .cyd-india-cards { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; margin-top:26px; }
  .cyd-india-card { background:#fff; border-radius:20px; padding:22px; box-shadow:0 14px 36px rgba(36,29,22,.1); display:flex; flex-direction:column; gap:8px; border-top:3px solid #C9A96E; transition:transform .35s ease, box-shadow .35s ease; }
  .cyd-india-card:hover { transform:translateY(-6px); box-shadow:0 26px 50px rgba(36,29,22,.16); }
  .cyd-india-card-days { font-family:var(--font-accent); font-size:11px; font-weight:600; letter-spacing:.3em; text-transform:uppercase; color:#C41E3A; }
  .cyd-india-card-name { font-family:var(--font-heading); font-weight:700; font-size:25px; line-height:1.08; color:#241d16; margin:0; }
  .cyd-india-card-text { font-family:var(--font-body); font-size:13.5px; line-height:1.65; color:#6f6252; margin:0; }
  .cyd-india-card-links { margin-top:auto; padding-top:14px; display:flex; flex-wrap:wrap; gap:10px; }
  .cyd-india-ctas { display:flex; flex-wrap:wrap; gap:12px; justify-content:center; margin-top:28px; }
  .cyd-india-ctas .cyd-btn { min-height:48px; padding:12px 24px; }

  /* Trust strip */
  .cyd-trust { background:#1A1714; color:#F8F5F0; margin-top:44px; }
  .cyd-trust-grid { display:grid; grid-template-columns:repeat(4,1fr); }
  .cyd-trust-cell { padding:22px 18px; text-align:center; }
  .cyd-trust-cell + .cyd-trust-cell { border-left:1px solid rgba(201,169,110,.25); }
  .cyd-trust-head { font-family:var(--font-heading); font-weight:700; font-size:21px; line-height:1.15; color:#C9A96E; margin:0 0 4px; }
  .cyd-trust-sub { font-family:var(--font-body); font-size:12.5px; line-height:1.5; opacity:.8; margin:0; }

  /* CTA band */
  .cyd-cta { position:relative; overflow:hidden; }
  .cyd-cta-img { object-fit:cover; }
  .cyd-cta-overlay { position:absolute; inset:0; background:linear-gradient(180deg, rgba(10,10,15,.45), rgba(10,10,15,.8)); }
  .cyd-cta-body { position:relative; z-index:2; text-align:center; padding:clamp(48px,8vw,84px) 22px; color:#F8F5F0; }
  .cyd-cta-body .cyd-eyebrow { color:#C9A96E; }
  .cyd-cta-title { font-family:var(--font-heading); font-weight:600; font-size:clamp(34px,6vw,56px); line-height:1.05; max-width:640px; margin:14px auto 0; }
  .cyd-cta-sub { font-family:var(--font-body); font-size:15px; line-height:1.65; color:#f0e6d4; max-width:520px; margin:16px auto 24px; }
  .cyd-cta-btns { display:flex; flex-wrap:wrap; gap:12px; justify-content:center; }
  .cyd-cta-btns .cyd-btn { min-height:48px; padding:12px 24px; }

  /* Sticky bar (phone only, as approved design) */
  .cyd-sticky { display:none; }

  /* Scroll reveal (rise only; content visible if JS fails) */
  .cyd-reveal.will-reveal { transform:translateY(16px); }
  .cyd-reveal.in { transform:none; transition:transform .7s cubic-bezier(.22,1,.36,1); }

  /* Phone layout — approved phone view */
  @media (max-width:680px) {
    .cyd-panels { flex-direction:column; height:auto; min-height:0; padding:0 14px 26px; }
    .cyd-panel { flex:none; height:190px; transition:height .55s cubic-bezier(.22,1,.36,1); }
    .cyd-panel.active { flex:none; height:340px; }
    .cyd-grid { grid-template-columns:1fr; padding:20px 16px 4px; }
    .cyd-card-photo { height:210px; }
    .cyd-india { padding:36px 16px 2px; }
    .cyd-india-top { grid-template-columns:1fr; gap:18px; }
    .cyd-india-photo { height:220px; }
    .cyd-india-cards { grid-template-columns:1fr; }
    .cyd-india-ctas .cyd-btn { flex:1 1 100%; }
    .cyd-trust-grid { grid-template-columns:1fr 1fr; }
    .cyd-trust-cell { padding:18px 12px; }
    .cyd-trust-cell + .cyd-trust-cell { border-left:none; }
    .cyd-cta-btns .cyd-btn { flex:1 1 100%; }
    .cyd-sticky { display:block; position:sticky; bottom:12px; z-index:40; margin:14px 12px 12px; }
    .cyd-sticky-inner { display:flex; gap:10px; background:rgba(26,23,20,.95); border:1px solid rgba(201,169,110,.45); border-radius:999px; padding:8px; box-shadow:0 22px 44px rgba(0,0,0,.4); }
    .cyd-sticky-inner .cyd-btn { flex:1; min-height:50px; padding:10px 12px; }
    /* The site-wide floating WhatsApp circle would sit on top of this
       page's sticky bar on phones; the bar already has WhatsApp, so hide
       the circle on this page at phone width only. Other pages unchanged. */
    a[aria-label="Chat with us on WhatsApp"] { display:none !important; }
  }

  @media (prefers-reduced-motion: reduce) {
    .cyd *, .cyd *::before, .cyd *::after { animation:none !important; transition:none !important; }
    .cyd-reveal.will-reveal { transform:none; }
  }
`;

export default function PackagesPage() {
  const [active, setActive] = useState(1); // 10-day panel active by default

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.cyd-reveal'));
    els.forEach((el) => el.classList.add('will-reveal'));
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          obs.unobserve(e.target);
        }
      }),
      { threshold: 0.08 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="cyd">
      <style>{CSS}</style>

      {/* ── Hero: Choose Your Days ── */}
      <section className="cyd-hero">
        {/* Background photo (Phase 18, Tom's request): sunset palms over an
            infinity pool — same image as the homepage hero, verified real.
            Decorative behind the dark overlay, so alt is empty. */}
        <Image
          src="/assets/new-hero-img.webp"
          alt=""
          fill
          sizes="100vw"
          priority
          className="cyd-hero-bg"
        />
        <div className="cyd-hero-overlay" />
        <div className="cyd-wrap">
          <div className="cyd-hero-head">
            <h1 className="cyd-h1">
              <span className="cyd-eyebrow">Sri Lanka Tour Packages</span>
              <span className="cyd-h1-big">
                How many days
                <br />
                do you <em>have?</em>
              </span>
            </h1>
            <p className="cyd-hero-sub">
              Pick your days — we do the rest. Private vehicle and driver included with every tour. Tap a panel to explore each route.
            </p>
          </div>

          <div className="cyd-panels">
            {PANELS.map((p, i) => (
              <div
                key={p.days}
                className={`cyd-panel${active === i ? ' active' : ''}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <Image
                  src={p.img}
                  alt={p.alt}
                  fill
                  sizes="(max-width:680px) 100vw, 60vw"
                  className="cyd-panel-img"
                  priority={i === 1}
                />
                <div className="cyd-panel-overlay" />
                {/* Whole panel clickable. Desktop: hover already expanded
                    the panel, so a click navigates straight away. Touch:
                    first tap on a closed panel only expands it (read the
                    route), tapping the open panel opens the itinerary.
                    Buttons sit above this link and keep their destinations. */}
                <Link
                  href={p.href}
                  className="cyd-panel-link"
                  onClick={(e) => {
                    if (
                      active !== i &&
                      e.button === 0 &&
                      !e.metaKey &&
                      !e.ctrlKey &&
                      !e.shiftKey &&
                      !e.altKey
                    ) {
                      e.preventDefault();
                      setActive(i);
                    }
                  }}
                >
                  <span className="cyd-sr-only">
                    View the {p.days}-day itinerary — {p.name}
                  </span>
                </Link>
                {p.badge && <span className="cyd-panel-badge">{p.badge}</span>}
                <span className="cyd-panel-plus" aria-hidden="true">+</span>
                <div className="cyd-panel-body">
                  <div className="cyd-panel-num">{p.days}</div>
                  <div className="cyd-panel-days">Days</div>
                  <h2 className="cyd-panel-name">{p.name}</h2>
                  <RouteLine stops={p.route} className="cyd-panel-route" />
                  <div className="cyd-panel-ctas">
                    <Link href={p.href} className="cyd-btn cyd-btn-sm cyd-btn-gold cyd-inactive-only">
                      More Details
                    </Link>
                    <Link href={p.href} className="cyd-btn cyd-btn-sm cyd-btn-crimson cyd-active-only">
                      Plan My {p.days} Days
                    </Link>
                    <a
                      href={waLink(p.waMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cyd-btn cyd-btn-sm cyd-btn-gold cyd-active-only"
                    >
                      <WhatsAppIcon />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Six signature tours ── */}
      <section>
        <div className="cyd-wrap">
          <div className="cyd-tours-head cyd-reveal">
            <span className="cyd-eyebrow">Or Choose By Mood</span>
            <h2 className="cyd-tours-title">Six signature tours</h2>
            <p className="cyd-tours-sub">
              Every tour is private and tailor-made. Prices are on request — one WhatsApp message gets you an honest quote.
            </p>
          </div>

          <div className="cyd-grid">
            {TOUR_CARDS.map((card) => {
              const tour = packages.find((t) => t.id === card.id);
              if (!tour) return null;
              return (
                <article key={card.id} className="cyd-card cyd-reveal">
                  {/* Whole card clickable; the More Details button above it
                      keeps the same destination. */}
                  <Link href={`/tours/${tour.id}`} className="cyd-card-link">
                    <span className="cyd-sr-only">{tour.title} — more details</span>
                  </Link>
                  <div className="cyd-card-photo">
                    <Image
                      src={card.img}
                      alt={card.alt}
                      fill
                      sizes="(max-width:680px) 100vw, 33vw"
                      className="cyd-card-img"
                    />
                    <span className="cyd-card-pill">{tour.days} days</span>
                  </div>
                  <div className="cyd-card-body">
                    <div className="cyd-stars">
                      <span className="cyd-star-glyphs" aria-hidden="true">★★★★★</span>
                      <strong>{tour.rating.toFixed(1)}</strong>
                    </div>
                    <h3 className="cyd-card-name">{tour.title}</h3>
                    <RouteLine stops={card.route} className="cyd-card-route" />
                    <div className="cyd-card-foot">
                      <div>
                        <div className="cyd-price-small">Private tour</div>
                        <div className="cyd-price-big">Price on request</div>
                      </div>
                      <Link
                        href={`/tours/${tour.id}`}
                        className="cyd-btn cyd-btn-sm cyd-btn-crimson"
                        aria-label={`More details about ${tour.title}`}
                      >
                        More Details
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── India section (Phase 21) ── */}
      <section className="cyd-india">
        <div className="cyd-wrap">
          <div className="cyd-india-top cyd-reveal">
            <div className="cyd-india-photo">
              <Image
                src="/assets/kandy-asela-perahera.webp"
                alt="Kandy Esala Perahera festival procession in Sri Lanka"
                fill
                sizes="(max-width:680px) 100vw, 45vw"
                className="cyd-india-img"
              />
            </div>
            <div className="cyd-india-copy">
              <span className="cyd-eyebrow">Travelling From India?</span>
              <h2 className="cyd-india-title">
                Sri Lanka tour packages <em>from India</em>
              </h2>
              <p className="cyd-india-text">
                Sri Lanka is closer than most domestic trips — direct flights to Colombo take
                <strong> about 1 hour 20 minutes from Chennai</strong>, about 1 hour 30 minutes
                from Bengaluru, about 2 hours 30 minutes from Mumbai and about 3 hours 30
                minutes from Delhi (approximate; schedules vary by airline and season).
              </p>
              <p className="cyd-india-text">
                Good news on the visa: since 25 May 2026 the 30-day tourist ETA is
                <strong> free for Indian passport holders</strong> — you still apply online
                before you fly at the official eta.gov.lk. Please check that site for the
                latest rules before you travel.
              </p>
              <p className="cyd-india-text">
                We meet you at Colombo airport, and your private vehicle and driver stay with
                you for the whole tour. Vegetarian or Jain food? Tell us when you enquire and
                we will plan your hotels and stops around it. Price on request — one WhatsApp
                message gets your quote.
              </p>
            </div>
          </div>

          <div className="cyd-india-cards">
            <article className="cyd-india-card cyd-reveal">
              <span className="cyd-india-card-days">5 Days</span>
              <h3 className="cyd-india-card-name">The short escape</h3>
              <p className="cyd-india-card-text">
                A long weekend done properly: south-coast beaches, Galle Fort and whale
                watching from Mirissa, at an easy pace with your own driver.
              </p>
              <div className="cyd-india-card-links">
                <Link href="/tours/coastal-escape" className="cyd-btn cyd-btn-sm cyd-btn-crimson">
                  More Details
                </Link>
              </div>
            </article>

            <article className="cyd-india-card cyd-reveal">
              <span className="cyd-india-card-days">7 Days</span>
              <h3 className="cyd-india-card-name">The classic first trip</h3>
              <p className="cyd-india-card-text">
                Kandy and the Temple of the Tooth, tea country, the famous hill-country train
                and Ella — the Sri Lanka most first-time visitors from India ask for.
              </p>
              <div className="cyd-india-card-links">
                <Link href="/itineraries/7-days" className="cyd-btn cyd-btn-sm cyd-btn-crimson">
                  More Details
                </Link>
              </div>
            </article>

            <article className="cyd-india-card cyd-reveal">
              <span className="cyd-india-card-days">Family &amp; Honeymoon</span>
              <h3 className="cyd-india-card-name">Made for your people</h3>
              <p className="cyd-india-card-text">
                Slower days, family rooms and safe beaches for the kids — or a private
                honeymoon route through Sigiriya, Kandy, Ella and Mirissa. Tell us who is
                travelling and we shape the route around you.
              </p>
              <div className="cyd-india-card-links">
                <Link href="/tours/honeymoon-bliss" className="cyd-btn cyd-btn-sm cyd-btn-crimson">
                  Honeymoon Bliss
                </Link>
                <Link href="/tours/cultural-classic" className="cyd-btn cyd-btn-sm cyd-btn-gold">
                  Cultural Classic
                </Link>
              </div>
            </article>
          </div>

          <div className="cyd-india-ctas cyd-reveal">
            <Link href="/#contact" className="cyd-btn cyd-btn-crimson">
              Plan My Trip
            </Link>
            <a
              href={waLink('Hi Red Elephant! I am travelling from India and would like a Sri Lanka tour package quote.')}
              target="_blank"
              rel="noopener noreferrer"
              className="cyd-btn cyd-btn-gold"
            >
              <WhatsAppIcon />
              WhatsApp +94 77 315 71 71
            </a>
          </div>
        </div>
      </section>

      {/* ── Trust strip ── */}
      <section className="cyd-trust cyd-reveal">
        <div className="cyd-wrap cyd-trust-grid">
          {TRUST.map((t) => (
            <div key={t.head} className="cyd-trust-cell">
              <h3 className="cyd-trust-head">{t.head}</h3>
              <p className="cyd-trust-sub">{t.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA band ── */}
      <section className="cyd-cta">
        <Image
          src="/assets/beach-sunset.webp"
          alt="Sunset over a Sri Lanka beach"
          fill
          sizes="100vw"
          className="cyd-cta-img"
        />
        <div className="cyd-cta-overlay" />
        <div className="cyd-cta-body">
          <span className="cyd-eyebrow">Not Sure Which One?</span>
          <h2 className="cyd-cta-title">
            Tell us your days.
            <br />
            We will shape the journey.
          </h2>
          <p className="cyd-cta-sub">
            Send one message with your travel dates and how many days you have. We reply on WhatsApp with a route and a price — free, no obligation.
          </p>
          <div className="cyd-cta-btns">
            <Link href="/#contact" className="cyd-btn cyd-btn-crimson">
              Plan My Trip
            </Link>
            <a
              href={waLink('Hi Red Elephant! I have a question about your Sri Lanka tours.')}
              target="_blank"
              rel="noopener noreferrer"
              className="cyd-btn cyd-btn-gold"
            >
              <WhatsAppIcon />
              WhatsApp +94 77 315 71 71
            </a>
          </div>
        </div>
      </section>

      {/* ── Sticky bar (phone only) ── */}
      <div className="cyd-sticky">
        <div className="cyd-sticky-inner">
          <Link href="/#contact" className="cyd-btn cyd-btn-crimson">
            Plan My Trip
          </Link>
          <a
            href={waLink('Hi Red Elephant! I have a question about your Sri Lanka tours.')}
            target="_blank"
            rel="noopener noreferrer"
            className="cyd-btn cyd-btn-gold"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
