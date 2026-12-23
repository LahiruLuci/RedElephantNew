'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import s from './HeroSection.module.css';

const scenes = [
  { id: 'ella', title: 'Hill Country', place: 'Nine Arch Bridge, Ella', focus: '65%' },
  { id: 'wild', title: 'Wildlife', place: 'Sri Lankan leopard', focus: '62%' },
  { id: 'coast', title: 'Coast', place: 'Coconut Tree Hill, Mirissa', focus: '56%' },
  { id: 'rock', title: 'Heritage', place: 'Sigiriya Rock Fortress', focus: '48%' },
];
const base = '/assets/journeys/';

function Arrow() {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 5l7 7-7 7" />
  </svg>;
}

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [requested, setRequested] = useState(0);
  const [loaded, setLoaded] = useState([0]);
  const touch = useRef<{x: number; y: number} | null>(null);
  const select = (index: number) => {
    const next = (index + scenes.length) % scenes.length;
    setRequested(next);
    if (loaded.includes(next)) setActive(next);
  };

  return (
    <section id="hero" className={s.hero} aria-label="Private Sri Lanka tours"
      onTouchStart={e => {
        const point = e.touches[0];
        touch.current = e.touches.length === 1 ? {x: point.clientX, y: point.clientY} : null;
      }}
      onTouchEnd={e => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(dx) > Math.max(55, 2 * Math.abs(dy))) select(requested + (dx < 0 ? 1 : -1));
        touch.current = null;
      }}>
      {scenes.map(({id, focus}, i) => (loaded.includes(i) || requested === i) && (
        <picture key={id} className={s.scene} data-active={active === i}>
          <source media="(max-aspect-ratio: 4/5)" srcSet={base + id + '-portrait.avif'} />
          {/* The two crops are already compressed and sized for their viewports. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src={base + id + '.avif'} style={{objectPosition: focus + ' center'}}
            fetchPriority={i === 0 ? 'high' : 'auto'}
            onLoad={() => {
              if (!loaded.includes(i)) setLoaded(prev => [...prev, i]);
              if (requested === i) setActive(i);
            }}
            onError={() => { if (requested === i) setRequested(active); }} />
        </picture>
      ))}
      <div className={s.copy}>
        <div className={s.kicker}>
          <svg aria-hidden="true" width="54" height="32" viewBox="0 0 54 32" stroke="currentColor" strokeWidth="1.35" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 26 16 15l14 11m-8-6 5-4 12 10m-8-7 5-6 16 13M11 30h31M17 12a10 10 0 0 1 19-1M26 3V1M17 5l-1-2m19 2 1-2m5 7 3-2m-32 2L9 8" />
          </svg>
          Tailor-made private tours
        </div>
        <h1>Sri Lanka,<br/><em>your way.</em></h1>
        <p>Travel at your own pace with a private driver and an itinerary crafted by local experts.</p>
        <div className={s.actions}>
          <Link href="/#contact">Plan my trip</Link>
          <Link href="/packages">Explore tours</Link>
        </div>
      </div>
      <div role="group" aria-label="Explore Sri Lanka in photos" className={s.controls}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            select(requested + (e.key === 'ArrowRight' ? 1 : -1));
          }
        }}>
        <div className={s.navigator}>
          <button aria-label="Previous photo" onClick={() => select(requested - 1)}><Arrow /></button>
          <button aria-label="Next photo" onClick={() => select(requested + 1)}><Arrow /></button>
          <span aria-live="polite" aria-atomic="true">
            <svg aria-hidden="true" width="18" height="20" viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M10 20S2.5 13 2.5 9A7.5 7.5 0 0 1 17.5 9C17.5 13 10 20 10 20Z"/><circle cx="10" cy="9" r="2.7"/>
            </svg>
            {scenes[active].place}
          </span>
        </div>
        <div className={s.gallery}>
          {scenes.map(({id, title}, i) => (
            <button key={id} aria-pressed={active === i} onClick={() => select(i)}
              style={{backgroundImage: 'linear-gradient(transparent 22%,rgba(2,12,13,.85)),url(' + base + id + '-thumb.webp)'}}>
              {title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
