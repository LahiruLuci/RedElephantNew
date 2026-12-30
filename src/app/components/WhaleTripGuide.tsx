import Link from 'next/link'
import type { ReactNode } from 'react'
import styles from './WhaleTripGuide.module.css'

type Coast = { place: ReactNode; months: string; detail: string }

const message = 'Hi Red Elephant, can you help me choose a coast for whale watching? My travel month and group size are '
const enquiry = '/?package=' + encodeURIComponent('Sri Lanka whale watching') + '#contact'

export default function WhaleTripGuide({ rows }: { rows: Coast[] }) {
  return (
    <div className={styles.guide}>
      <WhaleCoasts rows={rows} />
      <WhaleRoutes />
        <p>Travelling in a different season? Tell us your dates and group size so we can suggest a coast and a route.</p>
        <div className={styles.actions}>
          {/* Use a full navigation so the homepage reader closes and the form reads the new query. */}
          <a href={enquiry}>Request a trip quote</a>
          <a href={'https://wa.me/94773157171?text=' + encodeURIComponent(message)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
        </div>
    </div>
  )
}

export function WhaleCoasts({ rows }: { rows: Coast[] }) {
  return (
    <>
      <dl className={styles.coasts}>
        {rows.map(({ place, months, detail }) => (
          <div key={months}>
            <dt>{place}</dt>
            <dd><strong>{months}</strong>{detail}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.source}>Viewing seasons from the <a href="https://wwhandbook.iwc.int/en/country-profiles/sri-lanka" target="_blank" rel="noopener noreferrer">International Whaling Commission’s handbook</a>.</p>
    </>
  )
}

export function WhaleRoutes() {
  return (
      <section aria-labelledby="whale-trip-title" className={styles.trips}>
        <h2 id="whale-trip-title">Two ways to include Mirissa</h2>
        <div className={styles.routes}>
          <div>
            <Link href="/tours/coastal-escape">5 days on the south coast</Link>
            <p>Stay in Mirissa on day 3, head out by boat on day 4 and spend the afternoon in Unawatuna.</p>
          </div>
          <div>
            <Link href="/itineraries/10-days">10 days across Sri Lanka</Link>
            <p>Combine ancient cities and Yala with Mirissa on day 10. Check your flight time before choosing this option.</p>
          </div>
        </div>
      </section>
  )
}
