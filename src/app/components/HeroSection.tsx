'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

/* ═══════════════════════════════════════════════════════════════════
   SCROLL CINEMA — homepage hero (Phase 7).
   Replaces the old auto-advancing 5-slide slideshow. The hero is a
   500vh scroll track; as the visitor scrolls, the hero stays pinned and
   five chapters crossfade with a slow zoom, a giant outline word and the
   slide's real headline + caption. CTAs arrive in the final chapter.
   No scroll-jacking: native scrolling only, progress read passively.

   Why NOT position: sticky: the homepage <main> has overflow-x hidden,
   which makes it a scroll container in Chrome/Firefox and breaks sticky
   for descendants. The hero is therefore position: fixed while the
   visitor is inside the track, and absolute at the track's top/bottom
   at the ends — the two positions coincide exactly at the switch points,
   so the swap is seamless.
   ═══════════════════════════════════════════════════════════════════ */

/* ─── Chapter data: the 5 existing hero slides, in their real order.
       Each chapter gets one giant outline word; the word fits the photo:
       emerald hills (train) / wild jungle (adventure) / gentle shores
       (Mirissa) / ancient kings (Sigiriya) / endless comfort (luxury). */
const slides = [
    {
        src: '/assets/home-page-hero-image.jpg',
        alt: "Luxury scenic train journey across Nine Arches Bridge Sri Lanka",
        label: "Iconic Experiences",
        headline: ["Scenic", "Journey"],
        sub: "Journey through Sri Lanka’s emerald hills, where every rail tells a timeless story.",
        word: 'EMERALD',
        posD: 'center center',
        posM: '65% center', /* Focus on people/pathway on mobile */
    },
    {
        src: '/assets/tour-category/adventure.webp',
        alt: 'Sri Lanka Adventure Exploration',
        label: 'Spirit of Adventure',
        headline: ['Epic', 'Journeys'],
        sub: 'From Misty Peaks to Wild Jungles, Discover the Heart of Adventure',
        word: 'WILD',
        posD: 'center center',
        posM: '70% center', /* Keep subject more centered for adventure vibe */
    },
    {
        src: '/assets/mirissa-home-page-hero.webp',
        alt: 'Luxury Blue Whale Watching and Pristine Beaches in Mirissa, Sri Lanka',
        label: 'Coastal Majesty',
        headline: ['Oceanic', 'Wonders'],
        sub: 'Sail the sapphire waters of Mirissa. Where majestic blue whales dance and golden shores invite pure, sun-kissed luxury.',
        word: 'GENTLE',
        posD: 'center center',
        posM: 'center center',
    },
    {
        src: '/assets/home-hero-section-sigiriya.webp',
        alt: 'Sigiriya Rock Fortress Sri Lanka',
        label: 'Ancient Wonders',
        headline: ['Rise of', 'Sigiriya'],
        sub: 'Ascend the Legendary Lion Rock — A UNESCO Wonder Carved by Ancient Kings',
        word: 'ANCIENT',
        posD: 'center center',
        posM: 'center center',
    },
    {
        src: '/assets/new-hero-img.webp',
        alt: 'Sri Lanka Luxury Retreat',
        label: 'Luxury Escapes',
        headline: ['Refined', 'Luxury'],
        sub: 'Experience Unparalleled Comfort in the Island\'s Most Exquisite Hideaways',
        word: 'ENDLESS',
        posD: 'center center',
        posM: 'center center',
    },
];

const CHAPTERS = slides.length; /* 5 */
const TRACK_VH = 500; /* scroll length of the pinned hero */
/* CTAs fade in over the last stretch of the track (progress 0.86 → 0.96). */
const CTA_START = 0.86;
const CTA_END = 0.96;

const STATS = [
    { value: '20+', label: 'Years Experience' },
    { value: '4.9★', label: 'Guest Rating' },
    { value: '3,000+', label: 'Happy Travellers' },
    { value: '50+', label: 'Curated Routes' },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/* smoothstep between a and b, clamped to [0, 1] */
const smooth = (a: number, b: number, x: number) => {
    const t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
};

/* Opacity of chapter i at scroll position `float` (0..5). Each chapter
   fades in over the last 35% of the previous chapter's span and fades
   out over the last 35% of its own span, so neighbours crossfade. */
const chapterOpacity = (i: number, float: number) => {
    const local = float - i;
    const fadeIn = smooth(-0.35, 0, local);
    const fadeOut = i === CHAPTERS - 1 ? 1 : 1 - smooth(0.65, 1, local);
    return fadeIn * fadeOut;
};

export default function HeroSection() {
    const trackRef = useRef<HTMLDivElement>(null);
    const [progress, setProgress] = useState(0);
    /* Lazy initialisers: reading window during render on the client is
       fine here (the component is client-only); it avoids a setState
       call inside an effect and keeps first paint correct. */
    const [isMobile, setIsMobile] = useState(
        () => typeof window !== 'undefined' && window.innerWidth < 768
    );
    const [reducedMotion, setReducedMotion] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    /* Chapters mount progressively: chapter 1 is in the first paint;
       each next chapter mounts about one chapter before its fade-in,
       so it is loaded by the time it appears. Mounted chapters stay. */
    const [mountedUpTo, setMountedUpTo] = useState(1);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mq.addEventListener('change', onMq);
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => {
            mq.removeEventListener('change', onMq);
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    /* Passive scroll progress, rAF-throttled. No scroll-jacking. */
    useEffect(() => {
        if (reducedMotion) return;
        let raf = 0;
        let ticking = false;
        const update = () => {
            ticking = false;
            const el = trackRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const vh = window.innerHeight;
            const total = rect.height - vh;
            const p = total > 0 ? clamp01(-rect.top / total) : 0;
            setProgress(p);
            const float = p * CHAPTERS;
            setMountedUpTo(prev => Math.max(prev, Math.min(CHAPTERS, Math.ceil(float + 1))));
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

    const goToChapter = (i: number) => {
        const el = trackRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const top = window.scrollY + rect.top;
        const total = rect.height - window.innerHeight;
        if (total <= 0) return;
        const target = top + ((i + 0.05) / CHAPTERS) * total;
        window.scrollTo({ top: target, behavior: 'smooth' });
    };

    /* ─── Derived state ─── */
    const float = reducedMotion ? 0 : progress * CHAPTERS;
    /* The text swaps when the incoming chapter's image overtakes the
       outgoing one (float = i + 0.825), so the swap is invisible. */
    const display = Math.min(CHAPTERS - 1, Math.floor(float + 0.175));
    const textOpacity = chapterOpacity(display, float);
    const textY = (1 - smooth(-0.35, 0, float - display)) * 18;
    const ctaT = reducedMotion ? 1 : smooth(CTA_START, CTA_END, progress);
    const hintOpacity = reducedMotion ? 0 : 1 - smooth(0, 0.06, progress);
    const slide = slides[display];

    /* Fixed while inside the track; absolute at the ends. The positions
       coincide exactly at progress 0 and 1, so the swap is seamless. */
    const heroPosition: CSSProperties =
        reducedMotion || progress <= 0
            ? { position: 'absolute', top: 0 }
            : progress >= 1
                ? { position: 'absolute', top: 'auto', bottom: 0 }
                : { position: 'fixed', top: 0 };

    return (
        <div
            ref={trackRef}
            style={{
                position: 'relative',
                height: reducedMotion ? '100dvh' : `${TRACK_VH}vh`,
            }}
        >
            <section
                id="hero"
                aria-label="Sri Lanka in five chapters — scroll to explore"
                style={{
                    ...heroPosition,
                    left: 0,
                    right: 0,
                    width: '100%',
                    height: '100dvh',
                    minHeight: 600,
                    overflow: 'hidden',
                    background: '#0A0A0F',
                    zIndex: 20,
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                {/* ══ CHAPTER LAYERS — full-bleed photos, crossfade + slow zoom ══ */}
                {slides.map((s, i) => {
                    const op = chapterOpacity(i, float);
                    const scale = 1 + 0.08 * clamp01(float - i);
                    return (
                        <div
                            key={s.src}
                            aria-hidden={i !== display}
                            style={{
                                position: 'absolute', inset: 0, zIndex: 1,
                                opacity: op, willChange: 'opacity',
                                pointerEvents: 'none',
                            }}
                        >
                            {i < mountedUpTo && (
                                <Image
                                    src={s.src}
                                    alt={s.alt}
                                    fill
                                    priority={i === 0}
                                    /* Phase 5: hero is full-viewport-width, so
                                       sizes="100vw", quality 75. The 1920w cap
                                       lives in next.config.ts deviceSizes. */
                                    sizes="100vw"
                                    quality={75}
                                    style={{
                                        objectFit: 'cover',
                                        objectPosition: isMobile ? s.posM : s.posD,
                                        transform: `scale(${scale})`,
                                        willChange: 'transform',
                                    }}
                                />
                            )}
                        </div>
                    );
                })}

                {/* ══ SCRIMS — keep text readable, photos still raw ══ */}
                <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(135deg,rgba(0,0,0,.35) 0%,rgba(0,0,0,0) 55%,rgba(0,0,0,.12) 100%)', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(to top,rgba(0,0,0,.55) 0%,rgba(0,0,0,0) 30%)', pointerEvents: 'none' }} />

                {/* ══ GIANT MORPHING WORDS — one stacked layer per chapter,
                       crossfading with its photo. Decorative, aria-hidden.
                       (Stacked layers, not a text swap, so the morph is a
                       true crossfade — and all five words are in the HTML.) ══ */}
                <div
                    className="sc-word"
                    aria-hidden="true"
                    style={{
                        position: 'absolute', inset: 0, zIndex: 3,
                        pointerEvents: 'none',
                    }}
                >
                    {slides.map((s, i) => (
                        <span
                            key={s.word}
                            style={{
                                position: 'absolute', inset: 0,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontFamily: 'var(--font-heading)', fontWeight: 900,
                                fontSize: 'clamp(3rem, 15vw, 12rem)',
                                letterSpacing: '.02em', lineHeight: 1,
                                WebkitTextStroke: '1.5px rgba(255,255,255,.5)',
                                WebkitTextFillColor: 'transparent',
                                color: 'transparent',
                                whiteSpace: 'nowrap',
                                opacity: chapterOpacity(i, float),
                                transform: `translateY(${(1 - smooth(-0.35, 0, float - i)) * 18}px)`,
                                willChange: 'opacity, transform',
                            }}
                        >
                            {s.word}
                        </span>
                    ))}
                </div>

                {/* ══ MAIN CONTENT ══ */}
                <div style={{
                    position: 'relative', zIndex: 10,
                    flex: 1,
                    display: 'flex',
                    alignItems: 'flex-start',
                    padding: 'clamp(88px,13vh,160px) clamp(20px,6vw,80px) 24px',
                    boxSizing: 'border-box',
                }}>
                    <div style={{
                        maxWidth: 720, width: '100%', flexShrink: 0, position: 'relative',
                        opacity: textOpacity,
                        transform: `translateY(${textY}px)`,
                        willChange: 'opacity, transform',
                    }}>
                        {/* Soft diffuse shadow behind the text — no hard edges */}
                        <div style={{
                            position: 'absolute',
                            top: '-100px', bottom: '-100px', left: '-100px', right: '-50px',
                            background: 'radial-gradient(ellipse at 30% 50%, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 60%)',
                            zIndex: -1,
                            pointerEvents: 'none',
                        }} />

                        {/* Eyebrow pill */}
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            background: 'rgba(255,255,255,.1)', backdropFilter: 'blur(12px)',
                            border: '1px solid rgba(212,175,55,.5)',
                            borderRadius: 50, padding: '6px 16px', marginBottom: 20,
                        }}>
                            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#D4AF37', animation: 'pulse-dot 2s ease-in-out infinite' }} />
                            <span style={{ fontFamily: 'var(--font-accent)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '.2em', textTransform: 'uppercase', color: '#D4AF37' }}>
                                {slide.label} · Red Elephant Travels
                            </span>
                        </div>

                        {/* Headline — the page's one h1, wording from the slides */}
                        <h1 style={{
                            fontFamily: 'var(--font-heading)', fontWeight: 900,
                            lineHeight: 0.92, letterSpacing: '-0.03em',
                            margin: '0 0 18px',
                            fontSize: 'clamp(2.8rem, 8vw, 7rem)',
                            textShadow: '0 10px 40px rgba(0,0,0,0.4), 0 2px 10px rgba(0,0,0,0.5)',
                        }}>
                            <span style={{ display: 'block', color: 'white' }}>
                                {slide.headline[0]}
                            </span>
                            <span style={{
                                display: 'block',
                                WebkitTextStroke: '2px rgba(255,255,255,.85)',
                                WebkitTextFillColor: 'transparent',
                                color: 'transparent',
                            }}>
                                {slide.headline[1]}
                            </span>
                        </h1>

                        {/* Sub-text */}
                        <p className="sc-sub" style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 'clamp(.85rem, 1.6vw, 1.05rem)',
                            color: 'rgba(255,255,255,.72)',
                            lineHeight: 1.65, marginBottom: 28,
                            maxWidth: 420,
                        }}>
                            {slide.sub}
                        </p>

                        {/* CTA buttons — arrive in the final chapter */}
                        <div style={{
                            display: 'flex', gap: 12, flexWrap: 'wrap',
                            opacity: ctaT,
                            transform: `translateY(${(1 - ctaT) * 14}px)`,
                            pointerEvents: ctaT > 0.1 ? 'auto' : 'none',
                        }}>
                            <Link
                                href="/#contact"
                                style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 10,
                                    background: '#C41E3A', color: 'white', textDecoration: 'none',
                                    fontFamily: 'var(--font-accent)', fontSize: '0.82rem', fontWeight: 800,
                                    letterSpacing: '.12em', textTransform: 'uppercase',
                                    padding: '13px 28px', borderRadius: 50,
                                    boxShadow: '0 8px 30px rgba(196,30,58,.55)',
                                    transition: 'transform .25s, box-shadow .25s, background .25s',
                                    whiteSpace: 'nowrap',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 14px 44px rgba(196,30,58,.7)'; e.currentTarget.style.background = '#8B0000'; }}
                                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 30px rgba(196,30,58,.55)'; e.currentTarget.style.background = '#C41E3A'; }}
                            >
                                Plan My Trip
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                            </Link>
                            <Link href="/packages" style={{
                                display: 'inline-flex', alignItems: 'center', gap: 10,
                                background: 'rgba(255,255,255,.1)', backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255,255,255,.22)',
                                color: 'white', textDecoration: 'none',
                                fontFamily: 'var(--font-accent)', fontSize: '0.82rem', fontWeight: 700,
                                letterSpacing: '.12em', textTransform: 'uppercase',
                                padding: '13px 28px', borderRadius: 50,
                                transition: 'background .25s',
                                whiteSpace: 'nowrap',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,.18)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,.1)'; }}
                            >
                                Explore Tours
                            </Link>
                        </div>
                    </div>
                </div>

                {/* ══ BOTTOM STRIP: stats + counter — always visible ══ */}
                <div className="bottom-strip" style={{
                    position: 'relative', zIndex: 10,
                    flexShrink: 0,
                    padding: '0 clamp(20px,5vw,64px)',
                    paddingBottom: 'max(14px, env(safe-area-inset-bottom, 14px))',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                }}>
                    {/* Stats bar */}
                    <div className="stats-bar" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(var(--stats-cols, 4), 1fr)',
                        background: 'rgba(8,8,8,.65)', backdropFilter: 'blur(24px) saturate(1.6)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        borderRadius: 16,
                        overflow: 'hidden',
                        boxShadow: '0 8px 40px rgba(0,0,0,.55)',
                    }}>
                        {STATS.map((s, i) => (
                            <div key={i} className="stat-item" style={{
                                padding: 'clamp(10px,1.5vh,18px) 12px',
                                textAlign: 'center',
                                borderRight: (i + 1) % 4 === 0 ? 'none' : '1px solid rgba(255,255,255,.08)',
                                minWidth: 0,
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                            }}>
                                <div style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: 'clamp(1rem,2.2vw,1.4rem)',
                                    fontWeight: 900, color: 'white',
                                    letterSpacing: '-.01em', lineHeight: 1,
                                    whiteSpace: 'nowrap',
                                }}>{s.value}</div>
                                <div className="stat-label" style={{
                                    fontFamily: 'var(--font-accent)',
                                    fontSize: 'clamp(.44rem,.95vw,.58rem)',
                                    fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase',
                                    color: 'rgba(255,255,255,.45)', marginTop: 5,
                                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                                }}>{s.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Dots + counter row — mobile only (desktop uses the side rail) */}
                    {!reducedMotion && (
                        <div className="sc-dots" style={{
                            alignItems: 'center', justifyContent: 'center', gap: 10,
                            paddingBottom: 6,
                        }}>
                            {slides.map((s, i) => (
                                <button
                                    key={i}
                                    onClick={() => goToChapter(i)}
                                    aria-label={`Chapter ${i + 1}: ${s.label}`}
                                    style={{
                                        width: i === display ? 26 : 8, height: 8,
                                        borderRadius: 4, border: 'none', cursor: 'pointer', padding: 0,
                                        background: i === display ? '#D4AF37' : 'rgba(255,255,255,.3)',
                                        transition: 'all .4s cubic-bezier(.4,0,.2,1)',
                                        boxShadow: i === display ? '0 0 12px rgba(212,175,55,.6)' : 'none',
                                        flexShrink: 0,
                                    }}
                                />
                            ))}
                            <span style={{
                                fontFamily: 'var(--font-accent)', fontSize: '0.72rem', fontWeight: 600,
                                letterSpacing: '.12em', color: 'rgba(255,255,255,.35)', marginLeft: 6,
                                whiteSpace: 'nowrap',
                            }}>
                                {String(display + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                            </span>
                        </div>
                    )}
                </div>

                {/* ══ CHAPTER RAIL (desktop ≥ 960px) ══ */}
                {!reducedMotion && (
                    <div className="sc-rail" style={{
                        position: 'absolute', right: 24, top: '50%',
                        transform: 'translateY(-50%)',
                        zIndex: 12,
                        flexDirection: 'column', gap: 10, alignItems: 'center',
                    }}>
                        {slides.map((s, i) => (
                            <button
                                key={i}
                                onClick={() => goToChapter(i)}
                                aria-label={`Chapter ${i + 1}: ${s.label}`}
                                style={{
                                    width: 8, height: i === display ? 26 : 8,
                                    borderRadius: 4, border: 'none', cursor: 'pointer', padding: 0,
                                    background: i === display ? '#D4AF37' : 'rgba(255,255,255,.3)',
                                    transition: 'all .4s cubic-bezier(.4,0,.2,1)',
                                    boxShadow: i === display ? '0 0 12px rgba(212,175,55,.6)' : 'none',
                                    flexShrink: 0,
                                }}
                            />
                        ))}
                        <span style={{
                            fontFamily: 'var(--font-accent)', fontSize: '0.72rem', fontWeight: 600,
                            letterSpacing: '.12em', color: 'rgba(255,255,255,.35)',
                            marginTop: 6, writingMode: 'vertical-rl',
                            whiteSpace: 'nowrap',
                        }}>
                            {String(display + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                        </span>
                    </div>
                )}

                {/* ══ SCROLL HINT (desktop ≥ 960px) — advances one chapter ══ */}
                {!reducedMotion && (
                    <button
                        onClick={() => goToChapter(Math.min(CHAPTERS - 1, display + 1))}
                        aria-label="Scroll to the next chapter"
                        className="hero-scroll-hint"
                        style={{
                            position: 'absolute', right: 28, bottom: 90,
                            zIndex: 12, background: 'none', border: 'none', cursor: 'pointer',
                            flexDirection: 'column', alignItems: 'center', gap: 6,
                            color: 'rgba(255,255,255,.45)',
                            opacity: hintOpacity,
                            pointerEvents: hintOpacity > 0.1 ? 'auto' : 'none',
                        }}
                    >
                        <div style={{
                            width: 1, height: 44,
                            background: 'linear-gradient(to bottom,transparent,rgba(255,255,255,.45))',
                            animation: 'line-grow 1.8s ease-in-out infinite',
                        }} />
                        <span style={{ fontFamily: 'var(--font-accent)', fontSize: '.46rem', letterSpacing: '.22em', textTransform: 'uppercase', writingMode: 'vertical-rl' }}>
                            Scroll
                        </span>
                    </button>
                )}

                {/* ══ GOLD PROGRESS LINE (very bottom) ══ */}
                {!reducedMotion && (
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: 'rgba(255,255,255,.07)', zIndex: 15 }}>
                        <div style={{
                            height: '100%',
                            width: `${progress * 100}%`,
                            background: 'linear-gradient(90deg,#D4AF37,#F5D76E)',
                        }} />
                    </div>
                )}

                {/* ══ KEYFRAMES + RESPONSIVE RULES ══ */}
                <style>{`
                @keyframes pulse-dot {
                    0%,100% { opacity:1; transform:scale(1); }
                    50%     { opacity:.5; transform:scale(1.5); }
                }
                @keyframes line-grow {
                    0%   { transform:scaleY(0); transform-origin:top; opacity:1; }
                    60%  { transform:scaleY(1); transform-origin:top; opacity:1; }
                    100% { transform:scaleY(1); transform-origin:top; opacity:0; }
                }

                /* ── Chapter rail: desktop only; dots row: mobile/tablet only ── */
                .sc-rail        { display: none;  }
                .sc-dots        { display: none;  }
                .hero-scroll-hint { display: none; }
                @media (min-width: 960px) {
                    .sc-rail          { display: flex !important; }
                    .hero-scroll-hint { display: flex !important; }
                }
                @media (max-width: 959px) {
                    .sc-dots { display: flex !important; }
                }

                /* ── Stats label smaller on very narrow screens ─────────── */
                @media (max-width: 400px) {
                    #hero .stat-label { display: none; }
                }

                /* ── iPhone safe-area bottom ──────────────────────────── */
                @supports (padding-bottom: env(safe-area-inset-bottom)) {
                    #hero .bottom-strip {
                        padding-bottom: calc(18px + env(safe-area-inset-bottom));
                    }
                }

                /* ── Stats Bar Responsiveness ── */
                @media (max-width: 600px) {
                    .stats-bar {
                        --stats-cols: 2;
                        grid-template-rows: repeat(2, 1fr);
                    }
                    .stat-item {
                        border-right: none !important;
                        border-bottom: 1px solid rgba(255,255,255,.08);
                    }
                    .stat-item:nth-child(odd) {
                        border-right: 1px solid rgba(255,255,255,.08) !important;
                    }
                    .stat-item:nth-child(3), .stat-item:nth-child(4) {
                        border-bottom: none !important;
                    }
                }

                /* ── Short viewports (landscape phones): keep it fitting ── */
                @media (max-height: 640px) {
                    .sc-sub  { display: none; }
                    .sc-word { display: none; }
                }
            `}</style>
            </section>
        </div>
    );
}
