'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/* ═══════════════════════════════════════════════════════════════════
   JOURNEY LINE — "Why Choose Us" section (Phase 8).
   Replaces the old 6-card grid. A gold route line draws itself down
   the page as the visitor scrolls (same scroll language as the Scroll
   Cinema hero above it), lighting up a photo stop for each of the 6
   real features in sequence. No scroll-jacking: native scrolling only,
   progress read passively. Content (titles, descriptions, numbers,
   labels, badges, CTA) is unchanged from the old section.
   ═══════════════════════════════════════════════════════════════════ */

/* ─── Features: verbatim copy from the old section, plus one photo
       each — all photos already on the site, no new images. ─── */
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
        photo: '/assets/guide.jpg',
        alt: 'Red Elephant local guide in Sri Lanka',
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
    const [hovered, setHovered] = useState<number | null>(null);
    /* Lazy initialiser: reading window during render on the client is
       fine here (the component is client-only). */
    const [reducedMotion, setReducedMotion] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    /* Scroll progress through the journey line, 0 → 1. The line starts
       drawing when its top reaches 85% of the viewport and finishes
       when its bottom is near the bottom of the viewport. */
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
            const start = vh * 0.85;
            const total = Math.max(1, rect.height - vh * 0.25);
            setProgress(clamp01((start - rect.top) / total));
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
    const isLit = (i: number) => effectiveProgress >= (i + 0.5) / features.length;

    return (
        <section
            ref={ref}
            id="why-choose-us"
            style={{
                position: 'relative',
                padding: 'clamp(72px,9vw,120px) 0',
                background: '#F8F5F0',
                overflow: 'hidden',
            }}
        >
            <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none',
                backgroundImage: `radial-gradient(circle at 20% 20%, rgba(196,30,58,0.04) 0%, transparent 50%),
                          radial-gradient(circle at 80% 80%, rgba(196,30,58,0.03) 0%, transparent 50%)`,
            }} />

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(20px,5vw,56px)' }}>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    marginBottom: 'clamp(52px,7vw,80px)',
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translateY(0)' : 'translateY(28px)',
                    transition: 'opacity 0.7s ease, transform 0.7s ease',
                }}>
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
                </div>

                {/* ══ JOURNEY LINE ══ */}
                <div
                    ref={lineRef}
                    className="jl-stops"
                    style={{ position: 'relative' }}
                >
                    {/* Track + gold fill that draws itself as you scroll */}
                    <div
                        aria-hidden="true"
                        className="jl-track"
                        style={{
                            position: 'absolute', top: 0, bottom: 0, width: '2px',
                            background: 'rgba(28,26,24,0.10)',
                        }}
                    />
                    <div
                        aria-hidden="true"
                        className="jl-fill"
                        style={{
                            position: 'absolute', top: 0, width: '2px',
                            height: `${effectiveProgress * 100}%`,
                            background: 'linear-gradient(180deg, #F5D76E, #D4AF37 60%, #C41E3A)',
                            boxShadow: '0 0 12px rgba(212,175,55,0.55)',
                        }}
                    />
                    {/* Leading dot — the traveller on the line */}
                    {!reducedMotion && effectiveProgress > 0 && effectiveProgress < 1 && (
                        <div
                            aria-hidden="true"
                            className="jl-dot"
                            style={{
                                position: 'absolute',
                                top: `${effectiveProgress * 100}%`,
                                width: '14px', height: '14px', borderRadius: '50%',
                                background: '#D4AF37',
                                border: '3px solid #FFFFFF',
                                boxShadow: '0 0 0 3px rgba(212,175,55,0.35), 0 0 16px rgba(212,175,55,0.8)',
                                transform: 'translate(-50%, -50%)',
                                zIndex: 3,
                            }}
                        />
                    )}

                    {features.map((f, i) => {
                        const lit = isLit(i);
                        const active = hovered === i;
                        const leftSide = i % 2 === 0;
                        return (
                            <div
                                key={i}
                                className="jl-stop"
                                style={{
                                    position: 'relative',
                                    alignItems: 'center',
                                    opacity: lit ? 1 : 0,
                                    transform: lit ? 'translateY(0)' : 'translateY(24px)',
                                    transition: 'opacity 0.6s ease, transform 0.6s ease',
                                }}
                            >
                                {/* Photo disc on the line */}
                                <div
                                    className="jl-disc"
                                    style={{
                                        position: 'relative',
                                        borderRadius: '50%',
                                        overflow: 'hidden',
                                        flexShrink: 0,
                                        border: `3px solid ${lit ? '#D4AF37' : 'rgba(28,26,24,0.14)'}`,
                                        boxShadow: lit
                                            ? '0 0 0 5px rgba(212,175,55,0.18), 0 10px 32px rgba(0,0,0,0.22)'
                                            : '0 4px 16px rgba(0,0,0,0.10)',
                                        filter: lit ? 'grayscale(0) brightness(1)' : 'grayscale(1) brightness(0.72)',
                                        transition: 'border-color 0.6s ease, box-shadow 0.6s ease, filter 0.6s ease',
                                        zIndex: 2,
                                    }}
                                >
                                    <Image
                                        src={f.photo}
                                        alt={f.alt}
                                        fill
                                        sizes="(max-width: 959px) 76px, 132px"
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
                                        position: 'relative',
                                        background: '#FFFFFF',
                                        borderRadius: '18px',
                                        padding: '32px 28px 28px',
                                        border: `1.5px solid ${active ? '#C41E3A' : lit ? 'rgba(196,30,58,0.25)' : 'rgba(0,0,0,0.06)'}`,
                                        boxShadow: active
                                            ? '0 16px 48px rgba(196,30,58,0.1), 0 4px 16px rgba(0,0,0,0.06)'
                                            : '0 2px 16px rgba(0,0,0,0.05)',
                                        transition: 'border-color 0.3s ease, box-shadow 0.35s ease, transform 0.35s ease',
                                        transform: active ? 'translateY(-5px)' : 'translateY(0)',
                                        cursor: 'default',
                                        overflow: 'hidden',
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

                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                                        <div style={{
                                            width: '52px', height: '52px', borderRadius: '14px',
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
                                            fontSize: '1.9rem',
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
                                        marginBottom: '10px',
                                    }}>
                                        {f.label}
                                    </div>

                                    <h3 style={{
                                        fontFamily: 'var(--font-heading)',
                                        fontSize: '1.28rem', fontWeight: 700,
                                        color: '#1C1A18',
                                        margin: '0 0 10px',
                                        letterSpacing: '-0.01em',
                                    }}>
                                        {f.title}
                                    </h3>

                                    <p style={{
                                        fontFamily: 'var(--font-body)',
                                        fontSize: '0.98rem',
                                        color: lit || active ? '#5A5040' : '#9A9080',
                                        lineHeight: 1.78,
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

                <div style={{
                    marginTop: 'clamp(52px,7vw,84px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 'clamp(12px,2vw,28px)',
                    flexWrap: 'wrap',
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translateY(0)' : 'translateY(20px)',
                    transition: 'opacity 0.7s ease 0.5s, transform 0.7s ease 0.5s',
                }}>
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

            {/* ══ KEYFRAMES + RESPONSIVE RULES ══ */}
            <style>{`
                /* ── Journey line: centre on desktop, straight left rail on mobile ── */
                .jl-stops {
                    display: flex;
                    flex-direction: column;
                    gap: clamp(36px, 5vw, 72px);
                    padding: 12px 0;
                }
                .jl-track, .jl-fill { left: 50%; transform: translateX(-50%); }
                .jl-dot { left: 50%; }
                .jl-stop {
                    display: grid;
                    grid-template-columns: 1fr 168px 1fr;
                }
                .jl-disc {
                    grid-column: 2;
                    grid-row: 1;
                    justify-self: center;
                    width: 132px;
                    height: 132px;
                }
                .jl-card-left  { grid-column: 1; grid-row: 1; }
                .jl-card-right { grid-column: 3; grid-row: 1; }

                @media (max-width: 959px) {
                    .jl-track, .jl-fill { left: 42px; transform: translateX(-50%); }
                    .jl-dot { left: 42px; }
                    .jl-stop {
                        grid-template-columns: 84px 1fr;
                        column-gap: 18px;
                    }
                    .jl-disc {
                        grid-column: 1;
                        grid-row: 1;
                        width: 76px;
                        height: 76px;
                    }
                    .jl-card-left, .jl-card-right { grid-column: 2; grid-row: 1; min-width: 0; }
                }

                /* ── Very narrow screens: smaller disc, tighter card ── */
                @media (max-width: 400px) {
                    .jl-track, .jl-fill { left: 34px; }
                    .jl-dot { left: 34px; }
                    .jl-stop {
                        grid-template-columns: 68px 1fr;
                        column-gap: 12px;
                    }
                    .jl-disc { width: 60px; height: 60px; }
                }
            `}</style>
        </section>
    );
}
