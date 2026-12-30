import WhaleGuideLink from '../../components/WhaleGuideLink'
import Image from 'next/image'
import Link from 'next/link'
import type { TourPackage } from '../../data/packages'
import HoneymoonMap from './HoneymoonMap'
import s from './Honeymoon.module.css'

const stops = [
  ['Negombo', 1], ['Sigiriya', 2], ['Kandy', 1], ['Nuwara Eliya', 1],
  ['Ella', 2], ['Yala', 1], ['South coast', 3],
] as const

export default function Honeymoon({ pkg }: { pkg: TourPackage }) {
  const quote = '/?package=' + encodeURIComponent(pkg.title + ' – ' + pkg.days + ' Days') + '#contact'
  const chat = 'https://wa.me/94773157171?text=' + encodeURIComponent(
    'Hi Red Elephant, could we get a quote for two for the 12-day Honeymoon Bliss tour? Which hotels are available for our dates?'
  )
  const actions = (
    <div className={s.actions}>
      <Link href={quote} prefetch={false}>Get a quote for two <span aria-hidden>→</span></Link>
      <a href={chat} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <span aria-hidden>↗</span></a>
    </div>
  )
  return (
    <main className={s.page}>
      <header className={s.hero}>
        <div className={s.photo}>
          <Image src={pkg.heroImage} alt="A couple with bicycles by the sea at sunset" fill sizes="100vw" priority />
        </div>
        <div className={s.wrap}>
          <div className={s.label}>{pkg.title} · 12 days / 11 nights</div>
          <h1>Sri Lanka <br/><em>honeymoon</em><br/> for&nbsp;two</h1>
          <p>Take the train into Ella, sleep under canvas near Yala and spend your last three nights by the ocean.</p>
          {actions}
          <a className={s.jump} href="#itinerary">See the day-by-day itinerary ↓</a>
        </div>
      </header>
      <section className={s.wrap}>
        <div className={s.label}>Private tour · Airport to airport</div>
        <h2>Where you’ll stay</h2>
        <p>{pkg.overview}</p>
        <WhaleGuideLink id={pkg.id} />
        <ol className={s.stops}>
          {stops.map(([place, n]) => <li key={place}><strong>{place}</strong>{n} {n === 1 ? 'night' : 'nights'}</li>)}
        </ol>
        <div className={s.gallery}>
          {[[6, 'The train to Ella'], [8, 'Safari in Yala'], [11, 'A south coast sunset']].map(([day, caption]) =>
            <figure key={day}>
              <Image src={pkg.itinerary[Number(day)-1].image!} alt="" width={640} height={460} sizes="(max-width: 650px) 74vw, (max-width: 1240px) 30vw, 370px" />
              <figcaption>{caption}</figcaption>
            </figure>
          )}
        </div>
        {pkg.mapPoints && <HoneymoonMap points={pkg.mapPoints} route={pkg.mapRoutePoints || ''} />}
      </section>
      <section id="itinerary" className={s.wrap}>
        <div className={s.label}>Your 12-day itinerary</div>
        <h2>One day at a time</h2>
        <p>This is a suggested route. We’ll confirm hotels, room types, train seats and activities in your quote. Balloon flights and boat trips depend on the weather.</p>
        {pkg.itinerary.map(d => (
          <details key={d.day} open={d.day === 1}>
            <summary><small>Day {String(d.day).padStart(2, '0')}</small>{d.title}</summary>
            <div className={s.day}>
              {d.image && <Image src={d.image} width={640} height={400} sizes="(max-width: 650px) 90vw, 360px" alt="" />}
              <div>
                <p>{d.description}</p>
                {d.day < pkg.days && <div><b>Suggested stay</b> · {d.accommodation}</div>}
                <div><b>Meals</b> · {d.meals}</div>
              </div>
            </div>
          </details>
        ))}
      </section>
      <section className={s.wrap}>
        <div className={s.label}>Price on request</div>
        <h2>What the package covers</h2>
        <p>Prices depend on your dates and rooms. Ask for a total for both of you, and check whether the private catamaran trip costs extra.</p>
        <div className={s.lists}>
          {[pkg.included, pkg.excluded].map((items, i) => <div key={i}>
            <h3>{i ? 'Excluded' : 'Included in the suggested package'}</h3>
            <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>)}
        </div>
      </section>
      <section className={s.wrap}>
        <div className={s.label}>Honeymoon questions</div>
        <h2>Before you book</h2>
        {pkg.faq?.map(f => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}
      </section>
      <section className={s.end}>
        <h2>When can you get away?</h2>
        <p>Send your travel month, budget for two and the one experience you’d love to include.</p>
        {actions}
        <Link href="/packages" className={s.jump}>Explore all Sri Lanka tours</Link>
      </section>
    </main>
  )
}
