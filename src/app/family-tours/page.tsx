import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import styles from './family.module.css'
import { siteUrl } from '../site-url'

const title = 'Sri Lanka Family Tour Packages with a Private Driver'
const description = 'Compare 5, 7 and 14-day Sri Lanka trips with children. Check hotel changes, train rides and long drives, then ask for a private family tour quote.'
export const metadata: Metadata = {
  title, description, alternates: { canonical: '/family-tours' },
  openGraph: { title, description, url: siteUrl + '/family-tours', images: [siteUrl + '/assets/travellers/family-sigiriya.webp'] },
}

const routes = [
  {
    days: 5, title: 'Beach days on the south coast', image: 'mirissa-home-page-hero',
    alt: 'Palm trees on the coast at Mirissa', href: '/tours/coastal-escape',
    plan: 'Stay two nights in Hikkaduwa, then visit Galle Fort on the way to Mirissa. Finish with an afternoon at Unawatuna.',
    tip: 'The boat leaves early on day four. If your children prefer a slow morning, ask to swap it for time on the beach.',
  },
  {
    days: 7, title: 'Tea country by train', image: 'travel-in-Sri-Lanka',
    alt: 'Nine Arch Bridge in Ella', href: '/itineraries/7-days',
    plan: 'Start in Kandy and spend two nights each in Nuwara Eliya and Ella. The train from Nanu Oya to Ella takes about 2½–3½ hours.',
    tip: 'The drive back to Colombo can take 5½–6½ hours before breaks. Ask about splitting it over two days if you have an extra night.',
  },
  {
    days: 14, title: 'A safari and a slower coast', image: 'yala-national-park-1',
    alt: 'Wildlife in Yala National Park', href: '/itineraries/14-days',
    plan: 'Explore Sigiriya and Kandy before three nights in Ella. After Yala, settle into Mirissa for another three nights before visiting Galle.',
    tip: 'The safari follows the drive down from Ella. Ask about a shorter jeep ride or a second night near the park.',
  },
]
const quote = '/?package=Sri%20Lanka%20family%20tour#contact'
const chat = 'https://wa.me/94773157171?text=' + encodeURIComponent('Hi Red Elephant, can you suggest a private Sri Lanka family tour? Travel month: __. Nights: __. Adults: __. Children and ages: __. Interests: __.')

export default function FamilyTours() {
  return <main className={styles.page}>
    <section className={styles.hero}>
      <div>
        <Link href="/packages" className={styles.back}>← All tour packages</Link>
        <h1>Sri Lanka <em>family tours</em></h1>
        <p>How long is a comfortable drive for your children? Start there. We’ll plan a private route around the time you want to spend together outside the car.</p>
        <div className={styles.actions}>
          <Link href={quote}>Get a family quote</Link>
          <a href="#routes">Compare routes ↓</a>
        </div>
      </div>
      <Image src="/assets/travellers/family-sigiriya.webp" alt="A family beside the lake with Sigiriya Rock rising behind them" width={1205} height={942} sizes="(max-width: 900px) 92vw, (max-width: 1320px) 48vw, 627px" priority />
    </section>
    <section id="routes" className={styles.routes}>
      <h2>Which trip fits your family?</h2>
      <p>Each route includes a private vehicle and driver. Use these itineraries as starting points and tell us what you’d like to change.</p>
      <div className={styles.cards}>
        {routes.map(r => <article key={r.days}>
          <Image src={'/assets/' + r.image + '.webp'} alt={r.alt} width={640} height={400} sizes="(max-width: 900px) 92vw, 32vw"/>
          <div>
            <span>{r.days} days · {r.days-1} nights</span>
            <h3>{r.title}</h3>
            <p>{r.plan}</p>
            <p>{r.tip}</p>
            <Link href={r.href}>View the {r.days}-day trip →</Link>
          </div>
        </article>)}
      </div>
    </section>
    <section className={styles.end}>
      <div>
        <h2>Plan around your children’s ages</h2>
        <p>Share your dates, the number of adults, your children’s ages at travel and your preferred room arrangement. Mention any early starts you’d like to avoid.</p>
        <p>Prices depend on dates, rooms and activities. Ask us to confirm the room setup, train seats and any activity age limits before booking.</p>
        <div className={styles.actions}>
          <Link href={quote}>Get a family quote</Link>
          <a href={chat} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
        </div>
      </div>
    </section>
  </main>
}
