'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import type { MapPoint } from '../../data/packages'

const RouteMap = dynamic(() => import('./SriLankaMap'), { loading: () => <p>Loading route map…</p> })

export default function HoneymoonMap({ points, route }: { points: MapPoint[], route: string }) {
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(true)
  useEffect(() => {
    const screen = window.matchMedia('(max-width: 900px)')
    const update = () => setCompact(screen.matches)
    update()
    screen.addEventListener('change', update)
    return () => screen.removeEventListener('change', update)
  }, [])
  return <details onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>Explore the route map</summary>
    {open && <RouteMap isMobile={compact} mapPoints={points} mapRoutePoints={route} accent="#ecac99" />}
  </details>
}
