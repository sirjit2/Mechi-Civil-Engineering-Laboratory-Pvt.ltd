import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { company } from '../config.js'
import { tests, categories } from '../data/tests.js'
import { branches } from '../data/branches.js'
import Reveal from './Reveal.jsx'

const stats = [
  { value: Number(company.established), label: 'Established (B.S.)', icon: 'M6 3v4M18 3v4M4 8h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1', still: true },
  { value: tests.length, label: 'Testing services', icon: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9' },
  { value: categories.length - 1, label: 'Testing areas', icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
  { value: branches.length, label: 'Offices in Koshi Province', icon: 'M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.800 7 12 7 12M12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5' },
]

// Counts up to the value the first time it scrolls into view.
function Count({ value, still }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const skip = useReducedMotion() || still
  const [shown, setShown] = useState(skip ? value : 0)

  useEffect(() => {
    if (skip || !inView) return
    const controls = animate(0, value, { duration: 1.6, onUpdate: (v) => setShown(Math.round(v)) })
    return () => controls.stop()
  }, [inView, skip, value])

  return <span ref={ref}>{skip ? value : shown}</span>
}

export default function AboutStats() {
  return (
    <section aria-label="Key figures" className="bg-deep py-8 sm:py-14 text-white">
      <ul className="wrap grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {stats.map((s, i) => (
          <li key={s.label}>
            <Reveal delay={i * 0.1} className="flex h-full flex-col items-center rounded-3xl border border-white/10 bg-white/5 px-3 py-5 sm:py-8 text-center">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-9 w-9 text-sun" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={s.icon} />
              </svg>
              <p className="font-display mt-4 text-4xl font-bold md:text-5xl"><Count value={s.value} still={s.still} /></p>
              <p className="mt-2 text-sm text-white/70">{s.label}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
