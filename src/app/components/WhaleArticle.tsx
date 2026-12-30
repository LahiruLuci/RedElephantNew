import Image from 'next/image'
import Link from 'next/link'
import type { BlogPost } from '../data/blog'
import { renderInlineLinks } from './BlogArticleBody'
import { WhaleCoasts, WhaleRoutes } from './WhaleTripGuide'
import WhalePlanner from './WhalePlanner'
import s from './WhaleArticle.module.css'

export default function WhaleArticle({ post }: { post: BlogPost }) {
  const table = post.body.find(block => block.type === 'table')
  const updated = new Date(post.dateModified ?? post.datePublished)
    .toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' })

  return (
    <main className={s.page}>
      <header className={s.hero}>
        <div className={s.photo}>
          <Image src={post.image} alt="Two whale tails above the waves in golden light"
            fill preload sizes="(max-width: 760px) 100vw, 74vw" />
        </div>
        <div className={s.wrap}>
          <div className={s.label}><Link href="/blog">Travel journal</Link> / Wildlife</div>
          <h1>Whale watching <em>in Sri Lanka</em></h1>
          <p>For blue whales, head to <b>Mirissa</b> from December to March or <b>Trincomalee</b> from March to July.</p>
          <div className={s.links}>
            <a className={s.primary} href="#choose-month">Find my coast ↓</a>
            <a href="#harbour-plan">Plan your morning</a>
          </div>
        </div>
      </header>
      <div className={s.wrap}>
        <div className={s.byline}>By {post.author} · Updated {updated}</div>
        <div className={s.layout}>
          <WhalePlanner />
          <article className={s.story}>
            <div className={s.label}>Season guide</div>
            <h2>Where to go whale watching</h2>
            <p>For a dawn sailing, spend the night near the harbour. If you’re travelling for spinner dolphins, look at Kalpitiya from October to March.</p>
            {table && <WhaleCoasts rows={table.rows.map(([place, months, detail]) =>
              ({ place: renderInlineLinks(place), months, detail }))} />}
            <p>These are typical wildlife seasons. Boats may sail outside them or stay in port in rough weather. Sightings are never guaranteed.</p>
            <section className={s.harbour}>
              <span id="harbour-plan" className={s.anchor} aria-hidden="true" />
              <div className={s.label}>Mirissa · Harbour plans</div>
              <h2>How do I get to the boat?</h2>
              <p>Tell us where you’re staying and how many people are travelling. We can help you plan the journey from your hotel to the harbour and back.</p>
              <p>If you’re travelling with children, include their ages so we can check sailing restrictions with the crew.</p>
              <a href="#choose-month">Plan my harbour transfer</a>
            </section>
            {post.body.slice(post.body.findIndex(block => block.type === 'table') + 1).map((block, index) => {
              if (block.type === 'heading') return <h2 key={index}>{block.text}</h2>
              if (block.type === 'paragraph') return <p key={index}>{renderInlineLinks(block.text)}</p>
              return null
            })}
            <WhaleRoutes />
            <h2>Before you book</h2>
            {post.faq?.map(item => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
            <a href="#choose-month" className={s.primary}>Plan my whale watching trip</a>
          </article>
        </div>
      </div>
    </main>
  )
}
