'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/* ═══════════════════════════════════════════════════════════════════
   JOURNEY LINE — "Why Choose Us" section (Phase 8b).
   Replaces the Phase 8 straight centre line with the S-curve from the
   design board (Concept 1, "The Journey Line"), exactly as boarded:
   one continuous gold route that weaves around the photo stops as you
   scroll, lighting each stop up in turn. Same scroll language as the
   Scroll Cinema hero above it. No scroll-jacking: native scrolling
   only, progress read passively. Content (titles, descriptions,
   numbers, labels, badges, CTA) is unchanged from the old section.

   CURVE GEOMETRY — the board's path was drawn for 218px stops
   (viewBox 0 0 1000 1440). The section is now shorter (180px stops),
   so the path's Y coordinates are rebuilt from the actual stop
   rhythm — 6 stops of 180px + 24px gaps = 1200 units — keeping the
   board's exact X geometry (bulges to x=720 right / x=280 left,
   joints on the centre x=500, control points at lobe-centre ±20).
   Copying the 1440-unit Y values verbatim would drift the bottom
   lobes ~65px away from their discs; rebuilt this way every lobe
   sits beside its disc (within ~15px at any rendered row height,
   because both discs and lobes are uniformly spaced). The curve
   weaves AROUND the discs — it never threads through their centres.
   ═══════════════════════════════════════════════════════════════════ */

/* Board curve, rebuilt for the 180px stop rhythm (see note above).
   Joints at y = 8, 192, 396, 600, 804, 1008, 1184; short tail to 1196. */
const CURVE_PATH =
    'M500,8 C720,80 720,120 500,192 C280,274 280,314 500,396 ' +
    'C720,478 720,518 500,600 C280,682 280,722 500,804 ' +
    'C720,886 720,926 500,1008 C280,1076 280,1116 500,1184 L500,1196';
/* Mobile rail: straight line down the left, as in the board. */
const RAIL_PATH = 'M32,10 L32,1430';

/* ─── Features: verbatim copy from the old section, plus one photo
       each — all photos already on the site, no new images.
       Stop 3 no longer uses /assets/guide.jpg: that file is a grey
       "800 × 450" placeholder, not a real photo. It now uses a real
       photo of a traveller hiking in a green forest. ─── */
const features = [
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <path d="M16 3C8.82 3 3 8.82 3 16s5.82 13 13 13 13-5.82 13-13S23.18 3 16 3Z" stroke="currentColor" strokeWidth="1.6" />
                <path d="M16 9v7l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="16" cy="16" r="2" fill="currentColor" />
            </svg>
        ),
        number: '20+',
        label: 'Years of Expertise',
        title: 'Decades of Mastery',
        desc: 'Over 20 years crafting unforgettable journeys across Sri Lanka. Our deep local roots mean you experience the island through the eyes of a true insider.',
        photo: '/assets/travel-in-Sri-Lanka.webp',
        alt: 'Traveller at the Nine Arch Bridge, Ella',
    },
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <path d="M16 28s-11-7.5-11-15A11 11 0 0 1 27 13c0 7.5-11 15-11 15Z" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="16" cy="13" r="3.5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
        ),
        number: '200+',
        label: 'Destinations',
        title: 'Island-Wide Reach',
        desc: 'From misty Ella peaks to golden Mirissa shores — we know every hidden temple, secret beach, and breathtaking viewpoint across Sri Lanka.',
        photo: '/assets/tour-category/ella-mountain-vistas.webp',
        alt: 'Ella mountain vistas, Sri Lanka hill country',
    },
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <path d="M28 11.5A12 12 0 0 0 5.2 17.8L4 26l8.2-1.2A12 12 0 1 0 28 11.5Z" stroke="currentColor" strokeWidth="1.6" />
                <path d="M12 16h8M16 12v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
        ),
        number: '24/7',
        label: 'Support',
        title: 'Always By Your Side',
        desc: 'Our dedicated team is available around the clock. Whether a last-minute change or a midnight query — we\'re just one call away.',
        photo: '/assets/tour-category/adventure.webp',
        alt: 'Traveller with a backpack hiking through a green forest in Sri Lanka',
    },
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <rect x="4" y="4" width="24" height="24" rx="5" stroke="currentColor" strokeWidth="1.6" />
                <path d="M10 16h12M16 10l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        number: '100%',
        label: 'Tailored Trips',
        title: 'Bespoke by Design',
        desc: 'Every itinerary crafted uniquely for you — your pace, your passions, your budget. No cookie-cutter packages. Just pure personalised travel.',
        photo: '/assets/tour-category/cultural.webp',
        alt: 'Cultural heritage site in Sri Lanka',
    },
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <path d="M16 4l3.09 6.26L26 11.27l-5 4.87 1.18 6.86L16 19.77l-6.18 3.23L11 16.14 6 11.27l6.91-1.01L16 4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
        ),
        number: '5★',
        label: 'Rated by Travellers',
        title: 'Excellence Recognised',
        desc: 'Consistently rated 5 stars by travellers from across the globe. Our commitment to quality and warmth speaks through every single review.',
        photo: '/assets/new-hero-img.webp',
        alt: 'Luxury retreat in Sri Lanka',
    },
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <path d="M8 20c0-4.42 3.58-8 8-8s8 3.58 8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="16" cy="10" r="3" stroke="currentColor" strokeWidth="1.6" />
                <path d="M4 28h24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M4 24c2-2 4-1 6 0s4 2 6 0 4-2 6 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
        ),
        number: '3000+',
        label: 'Happy Travellers',
        title: 'Trust Built on Joy',
        desc: 'More than 3,000 happy travellers from 60+ countries — and counting. Their smiles are our greatest achievement and our strongest motivation.',
        photo: '/assets/mirissa-home-page-hero.webp',
        alt: 'Golden beach in Mirissa, Sri Lanka',
    },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function useInView(threshold = 0.12) {
    const ref = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setInView(true); obs.disconnect(); }
        }, { threshold });
        obs.observe(el);
        return () => obs.disconnect();
    }, [threshold]);
    return { ref, inView };
}

export default function WhyChooseUs() {
    const { ref, inView } = useInView();
    const lineRef = useRef<HTMLDivElement>(null);
    const stopRefs = useRef<Array<HTMLDivElement | null>>([]);
    /* Measured stop-centre fractions (0–1 down the track), refreshed
       on every scroll/resize pass so the light-up stays aligned even
       if cards wrap taller on narrow screens. Kept in state (not a
       ref) because the light-up check reads it during render; the
       updater returns the previous array unchanged when the values
       have not moved, so measuring does not re-render by itself. */
    const [centres, setCentres] = useState<number[]>([]);
    const [hovered, setHovered] = useState<number | null>(null);
    /* Lazy initialiser: reading window during render on the client is
       fine here (the component is client-only). */
    const [reducedMotion, setReducedMotion] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    /* Scroll progress through the journey line, 0 → 1. Board formula:
       the line starts drawing when its top reaches 78% of the
       viewport and finishes when its bottom passes that point. */
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mq.addEventListener('change', onMq);
        return () => mq.removeEventListener('change', onMq);
    }, []);

    /* Passive scroll progress, rAF-throttled. No scroll-jacking. */
    useEffect(() => {
        if (reducedMotion) return;
        let raf = 0;
        let ticking = false;
        const update = () => {
            ticking = false;
            const el = lineRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const vh = window.innerHeight;
            const trackHeight = Math.max(1, rect.height);
            const measured = features.map((_, i) => {
                const s = stopRefs.current[i];
                return s ? (s.offsetTop + s.offsetHeight / 2) / trackHeight : 0;
            });
            setCentres((prev) =>
                prev.length === measured.length &&
                prev.every((v, i) => Math.abs(v - measured[i]) < 0.001)
                    ? prev
                    : measured
            );
            setProgress(clamp01((vh * 0.78 - rect.top) / trackHeight));
        };
        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                raf = requestAnimationFrame(update);
            }
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            cancelAnimationFrame(raf);
        };
    }, [reducedMotion]);

    /* A stop lights up once the gold line has drawn past its centre.
       With reduced motion the line is fully drawn (progress 1) without
       any scroll listener — derived here, never set inside an effect. */
    const effectiveProgress = reducedMotion ? 1 : progress;
    const isLit = (i: number) => {
        if (reducedMotion) return true;
        const threshold =
            centres.length === features.length && centres[i] > 0
                ? centres[i] - 0.02
                : (i + 0.5) / features.length;
        return effectiveProgress >= threshold;
    };
    /* Gold draw amount, shared by the desktop curve and mobile rail. */
    const dashOffset = 100 - effectiveProgress * 100;

    return (
        <section
            ref={ref}
            id="why-choose-us"
            style={{
                position: 'relative',
                padding: 'clamp(72px,9vw,120px) 0',
                background: 'linear-gradient(180deg, #faf4e8, #f4ead6)',
                overflow: 'hidden',
            }}
        >
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(20px,5vw,56px)' }}>
                <div
                    className="jl-header"
                    style={{
                        marginBottom: 'clamp(48px,6vw,72px)',
                        opacity: inView ? 1 : 0,
                        transform: inView ? 'translateY(0)' : 'translateY(28px)',
                        transition: 'opacity 0.7s ease, transform 0.7s ease',
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
                        <div style={{ height: '1px', width: '36px', background: 'linear-gradient(90deg, transparent, #C41E3A)' }} />
                        <span style={{
                            fontFamily: 'var(--font-accent)',
                            fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.3em',
                            textTransform: 'uppercase', color: '#C41E3A',
                        }}>
                            Why Choose Us
                        </span>
                        <div style={{ height: '1px', width: '36px', background: 'linear-gradient(90deg, #C41E3A, transparent)' }} />
                    </div>

                    <h2 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(2rem, 4.5vw, 3.4rem)',
                        fontWeight: 800,
                        color: '#1C1A18',
                        lineHeight: 1.15,
                        margin: '0 0 18px',
                        letterSpacing: '-0.02em',
                    }}>
                        Journeys Crafted With <span style={{ color: '#C41E3A' }}>Heart</span>
                    </h2>

                    <p style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 'clamp(0.9rem, 1.4vw, 1.02rem)',
                        color: '#7A7060',
                        maxWidth: '520px',
                        lineHeight: 1.8,
                        margin: 0,
                    }}>
                        Red Elephant Travels isn&apos;t just a travel company — it&apos;s your gateway to the soul of Sri Lanka, guided by passion, precision, and genuine care.
                    </p>

                    <p style={{
                        fontFamily: 'var(--font-accent)',
                        fontSize: '0.8rem', fontWeight: 700,
                        letterSpacing: '0.28em', textTransform: 'uppercase',
                        color: '#b8892e',
                        margin: '18px 0 0',
                    }}>
                        ↓ Scroll — follow the line ↓
                    </p>
                </div>

                {/* ══ JOURNEY LINE ══ */}
                <div
                    ref={lineRef}
                    className="jl-stops"
                    style={{ position: 'relative', maxWidth: '1040px', margin: '0 auto' }}
                >
                    {/* Desktop S-curve: pale base + gold progress, drawn by scroll */}
                    <svg
                        aria-hidden="true"
                        className="jl-curve"
                        viewBox="0 0 1000 1200"
                        preserveAspectRatio="none"
                    >
                        <path d={CURVE_PATH} fill="none" stroke="#e2d3b4" strokeWidth={3} strokeLinecap="round" />
                        <path d={CURVE_PATH} fill="none" stroke="#b8892e" strokeWidth={3} strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset={dashOffset} />
                    </svg>
                    {/* Mobile straight rail, same draw */}
                    <svg
                        aria-hidden="true"
                        className="jl-rail"
                        viewBox="0 0 64 1440"
                        preserveAspectRatio="none"
                    >
                        <path d={RAIL_PATH} fill="none" stroke="#e2d3b4" strokeWidth={3} strokeLinecap="round" />
                        <path d={RAIL_PATH} fill="none" stroke="#b8892e" strokeWidth={3} strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset={dashOffset} />
                    </svg>

                    {features.map((f, i) => {
                        const lit = isLit(i);
                        const active = hovered === i;
                        const leftSide = i % 2 === 0;
                        return (
                            <div
                                key={i}
                                ref={(el) => { stopRefs.current[i] = el; }}
                                className="jl-stop"
                            >
                                {/* Photo disc on the line */}
                                <div
                                    className="jl-disc"
                                    style={{
                                        borderColor: lit ? '#b8892e' : 'rgba(28,26,24,0.14)',
                                        boxShadow: lit
                                            ? '0 0 0 5px rgba(184,137,46,0.18), 0 10px 32px rgba(0,0,0,0.22)'
                                            : '0 4px 16px rgba(0,0,0,0.10)',
                                        filter: lit ? 'grayscale(0)' : 'grayscale(0.7)',
                                        opacity: lit ? 1 : 0.55,
                                        transform: lit ? 'scale(1)' : 'scale(0.88)',
                                        transition: 'border-color 0.6s ease, box-shadow 0.6s ease, filter 0.6s ease, opacity 0.6s ease, transform 0.6s ease',
                                    }}
                                >
                                    <Image
                                        src={f.photo}
                                        alt={f.alt}
                                        fill
                                        sizes="(max-width: 620px) 52px, 104px"
                                        quality={75}
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>

                                {/* Feature card */}
                                <div
                                    className={leftSide ? 'jl-card jl-card-left' : 'jl-card jl-card-right'}
                                    onMouseEnter={() => setHovered(i)}
                                    onMouseLeave={() => setHovered(null)}
                                    style={{
                                        borderColor: active ? '#C41E3A' : '#eadfc6',
                                        boxShadow: active
                                            ? '0 16px 48px rgba(196,30,58,0.1), 0 4px 16px rgba(0,0,0,0.06)'
                                            : '0 2px 16px rgba(0,0,0,0.05)',
                                        opacity: lit ? 1 : 0.25,
                                        transform: lit ? (active ? 'translateY(-5px)' : 'translateY(0)') : 'translateY(16px)',
                                        transition: 'border-color 0.3s ease, box-shadow 0.35s ease, transform 0.6s ease, opacity 0.6s ease',
                                    }}
                                >
                                    <div style={{
                                        position: 'absolute', top: 0, left: 0, right: 0,
                                        height: '3px',
                                        background: 'linear-gradient(90deg, #8B0000, #C41E3A)',
                                        transform: active ? 'scaleX(1)' : 'scaleX(0)',
                                        transformOrigin: 'left',
                                        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
                                        borderRadius: '18px 18px 0 0',
                                    }} />

                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                                        <div style={{
                                            width: '44px', height: '44px', borderRadius: '12px',
                                            background: lit || active ? 'rgba(196,30,58,0.08)' : '#F5F2EE',
                                            border: `1px solid ${lit || active ? 'rgba(196,30,58,0.2)' : 'rgba(0,0,0,0.05)'}`,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: lit || active ? '#C41E3A' : '#9E9080',
                                            transition: 'all 0.3s ease',
                                            flexShrink: 0,
                                        }}>
                                            {f.icon}
                                        </div>
                                        <div style={{
                                            fontFamily: 'var(--font-heading)',
                                            fontSize: '1.6rem',
                                            fontWeight: 800,
                                            color: lit || active ? '#C41E3A' : '#E8E2DA',
                                            letterSpacing: '-0.03em',
                                            lineHeight: 1,
                                            transition: 'color 0.35s ease',
                                        }}>
                                            {f.number}
                                        </div>
                                    </div>

                                    <div style={{
                                        display: 'inline-block',
                                        fontFamily: 'var(--font-accent)',
                                        fontSize: '0.85rem', fontWeight: 700,
                                        letterSpacing: '0.16em', textTransform: 'uppercase',
                                        color: '#C41E3A',
                                        background: 'rgba(196,30,58,0.07)',
                                        padding: '3px 10px', borderRadius: '50px',
                                        marginBottom: '8px',
                                    }}>
                                        {f.label}
                                    </div>

                                    <h3 style={{
                                        fontFamily: 'var(--font-heading)',
                                        fontSize: '1.15rem', fontWeight: 700,
                                        color: '#1C1A18',
                                        margin: '0 0 6px',
                                        letterSpacing: '-0.01em',
                                    }}>
                                        {f.title}
                                    </h3>

                                    <p style={{
                                        fontFamily: 'var(--font-body)',
                                        fontSize: '0.92rem',
                                        color: lit || active ? '#5A5040' : '#9A9080',
                                        lineHeight: 1.6,
                                        margin: 0,
                                        transition: 'color 0.3s ease',
                                    }}>
                                        {f.desc}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div
                    className="jl-end"
                    style={{
                        marginTop: 'clamp(48px,6vw,72px)',
                        opacity: inView ? 1 : 0,
                        transform: inView ? 'translateY(0)' : 'translateY(20px)',
                        transition: 'opacity 0.7s ease 0.5s, transform 0.7s ease 0.5s',
                    }}
                >
                    {[
                        { text: 'Award-Winning' },
                        { text: 'Secure Bookings' },
                        { text: 'Sustainable Travel' },
                        { text: 'Luxury Options' },
                    ].map(b => (
                        <div key={b.text} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '10px 18px',
                            background: '#FFFFFF',
                            border: '1px solid rgba(0,0,0,0.07)',
                            borderRadius: '50px',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                        }}>
                            <span style={{
                                fontFamily: 'var(--font-accent)',
                                fontSize: '1rem', fontWeight: 600,
                                letterSpacing: '0.07em', textTransform: 'uppercase',
                                color: '#7A7060',
                                whiteSpace: 'nowrap',
                            }}>{b.text}</span>
                        </div>
                    ))}
                    <a href="#contact"
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            background: 'linear-gradient(135deg, #8B0000, #C41E3A)',
                            color: 'white', textDecoration: 'none',
                            fontFamily: 'var(--font-accent)', fontWeight: 700,
                            fontSize: '0.96rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                            padding: '13px 28px', borderRadius: '50px',
                            boxShadow: '0 6px 24px rgba(196,30,58,0.3)',
                            transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        Start Planning
                    </a>
                </div>
            </div>

            {/* ══ LAYOUT + RESPONSIVE RULES ══ */}
            <style>{`
                /* ── Header / end block: centred on desktop ── */
                .jl-header {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                }
                .jl-end {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: clamp(12px, 2vw, 28px);
                    flex-wrap: wrap;
                }

                /* ── Journey line: S-curve on desktop ── */
                .jl-stops {
                    display: flex;
                    flex-direction: column;
                    gap: 24px;
                    padding: 12px 0;
                }
                .jl-curve {
                    display: block;
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                }
                .jl-rail { display: none; }
                .jl-stop {
                    position: relative;
                    display: grid;
                    grid-template-columns: 1fr 120px 1fr;
                    align-items: center;
                    min-height: 180px;
                }
                .jl-disc {
                    grid-column: 2;
                    grid-row: 1;
                    justify-self: center;
                    position: relative;
                    width: 104px;
                    height: 104px;
                    border-radius: 50%;
                    overflow: hidden;
                    flex-shrink: 0;
                    border: 3px solid transparent;
                    z-index: 2;
                }
                .jl-card {
                    position: relative;
                    background: #fffdf7;
                    border: 1px solid #eadfc6;
                    border-radius: 18px;
                    padding: 24px 26px;
                    cursor: default;
                    overflow: hidden;
                    min-width: 0;
                }
                .jl-card-left  { grid-column: 1; grid-row: 1; }
                .jl-card-right { grid-column: 3; grid-row: 1; }

                /* ── Mobile (below ~620px): straight left rail, as in the board ── */
                @media (max-width: 620px) {
                    .jl-curve { display: none; }
                    .jl-rail {
                        display: block;
                        position: absolute;
                        left: 0;
                        top: 0;
                        bottom: 0;
                        width: 64px;
                        height: 100%;
                    }
                    .jl-stops { gap: 0; padding: 0; }
                    .jl-stop {
                        grid-template-columns: 64px 1fr;
                        column-gap: 16px;
                        min-height: 0;
                        padding: 14px 0;
                    }
                    .jl-disc {
                        grid-column: 1;
                        grid-row: 1;
                        width: 52px;
                        height: 52px;
                        border-width: 2px;
                    }
                    .jl-card-left, .jl-card-right { grid-column: 2; grid-row: 1; }
                    .jl-header { align-items: flex-start; text-align: left; }
                    .jl-end { justify-content: flex-start; padding-left: 64px; }
                }
            `}</style>
        </section>
    );
}
