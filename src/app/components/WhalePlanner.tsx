'use client'

import { useState } from 'react'
import s from './WhaleArticle.module.css'

const months = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December']

function recommendation(month: number) {
  if (!month) return 'Select a month to see which coast fits your trip.'
  if (month === 3) return 'Both coasts suit blue whales. Choose Mirissa from Galle or Trincomalee from the Cultural Triangle.'
  if (month >= 4 && month <= 7) return 'Try Trincomalee for blue whales. Stay on the east coast the night before.'
  if (month === 8 || month === 9) return 'Outside the usual blue whale windows. Check recent sightings and sailings before committing to a coast.'
  if (month === 10 || month === 11) return 'Consider Kalpitiya for spinner dolphins. For blue whales, ask about local conditions first.'
  return 'Try Mirissa for blue whales. If dolphins are your priority, consider Kalpitiya instead.'
}

export default function WhalePlanner() {
  const [month, setMonth] = useState('')
  const query = new URLSearchParams({ package: 'Sri Lanka whale watching' })
  if (month) query.set('whaleMonth', month)
  const message = `Hi Red Elephant, I’m planning a Sri Lanka tour${month ? ' in ' + month : ''}. Which coast would you suggest for whale watching? Can you help arrange the boat trip and harbour transfers?`

  return (
    <section className={s.planner} aria-labelledby="month-title">
      <span id="choose-month" className={s.anchor} aria-hidden="true" />
      <div className={s.label}>Plan your trip</div>
      <h2 id="month-title">When are you visiting?</h2>
      <div className={s.months} role="group" aria-label="Travel month">
        {months.map(name => (
          <button key={name} type="button" aria-label={name} aria-pressed={month === name}
            onClick={() => setMonth(name === month ? '' : name)}>{name.slice(0, 3)}</button>
        ))}
      </div>
      <p role="status">{month && <strong>{month} · </strong>}{recommendation(months.indexOf(month) + 1)}</p>
      <a className={s.primary} href={'https://wa.me/94773157171?text=' + encodeURIComponent(message)}
        target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
      <a className={s.secondary} href={'/?' + query + '#contact'}>Send a tour enquiry</a>
    </section>
  )
}
