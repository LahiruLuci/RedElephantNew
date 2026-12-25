'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import styles from './TravellerAlbum.module.css'

const photos = [
  ['summit', 'A group selfie on the summit with the countryside stretching into the distance'],
  ['colonnade', 'Three travellers smiling beneath carved stone pillars'],
  ['sigiriya', 'A family beside the water with Sigiriya rising behind them'],
  ['jeep', 'A group gathered for a selfie in an open safari jeep'],
  ['arrival', 'Travellers with their luggage beneath the Welcome to Sri Lanka sign'],
  ['courtyard', 'A group pausing for a photo in a sunny courtyard'],
  ['evening', 'Three people smiling for a photo at a restaurant'],
]

const src = (name: string) => '/assets/travellers/' + name + '.webp'

function Arrow({ back = false }: { back?: boolean }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" style={{ transform: back ? 'rotate(180deg)' : undefined }}>
    <path d="M3 12h17M13 5l7 7-7 7" />
  </svg>
}

export default function TravellerAlbum() {
  const dialog = useRef<HTMLDialogElement>(null)
  const touch = useRef<number | null>(null)
  const [current, setCurrent] = useState<number | null>(null)
  function open(index: number) {
    setCurrent(index)
    dialog.current?.showModal()
  }
  function step(change: number) {
    setCurrent(n => ((n ?? 0) + change + photos.length) % photos.length)
  }

  return (
    <section id="travellers" className={styles.album} aria-labelledby="album-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <div>
            <p className={styles.kicker}>Guest photographs</p>
            <h2 id="album-title">Through our <em>travellers’ eyes</em></h2>
          </div>
          <button type="button" className={styles.view} onClick={() => open(0)} aria-haspopup="dialog">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M1 1h5.5v5.5H1zM9.5 1H15v5.5H9.5zM1 9.5h5.5V15H1zM9.5 9.5H15V15H9.5z" />
            </svg>
            View all {photos.length} photos
          </button>
        </div>
        <div className={styles.grid}>
          {photos.slice(0,4).map(([name, alt], i) => (
            <button type="button" key={name} onClick={() => open(i)} aria-haspopup="dialog" aria-label={'Open photo ' + (i + 1) + ' of ' + photos.length + '. ' + alt}>
              <Image alt={alt} src={src(name)} fill sizes={[
                '(max-width: 700px) 94vw, (max-width: 1350px) 45vw, 600px',
                '(max-width: 700px) 33vw, (max-width: 1350px) 22vw, 300px',
                '(max-width: 1350px) 24vw, 320px',
                '(max-width: 700px) 60vw, (max-width: 1350px) 24vw, 320px',
              ][i]} />
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className={styles.viewer} aria-label="Guest photo viewer"
        onClose={() => setCurrent(null)}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') step(-1)
          if (e.key === 'ArrowRight') step(1)
        }}>
        <button type="button" className={styles.close} aria-label="Close photo viewer" onClick={() => dialog.current?.close()}>
          <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 5l14 14M5 19L19 5"/></svg>
        </button>
        {current !== null && <>
          <div className={styles.frame}
            onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0].clientX : null }}
            onTouchEnd={e => {
              if (touch.current === null) return
              const delta = e.changedTouches[0].clientX - touch.current
              if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1)
              touch.current = null
            }}>
            <Image key={current} src={src(photos[current][0])} alt={photos[current][1]} fill unoptimized loading="eager" />
          </div>
          <div className={styles.nav}>
            <button type="button" aria-label="Previous photo" onClick={() => step(-1)}><Arrow back /></button>
            <span aria-live="polite">{current + 1} / {photos.length}</span>
            <button type="button" aria-label="Next photo" onClick={() => step(1)}><Arrow /></button>
          </div>
        </>}
      </dialog>
    </section>
  )
}
