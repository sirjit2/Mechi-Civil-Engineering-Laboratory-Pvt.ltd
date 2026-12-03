import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { projects } from '../data/projects.js'
import Reveal from './Reveal.jsx'

const arrow = 'grid h-12 w-12 place-items-center rounded-full border border-brand text-xl text-brand transition hover:bg-brand hover:text-white disabled:pointer-events-none disabled:opacity-30'

const AUTO_DELAY = 2500

export default function Projects() {
  const track = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const updateEdges = useCallback(() => {
    const el = track.current
    setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    })
  }, [])

  useEffect(() => {
    updateEdges()
    window.addEventListener('resize', updateEdges)
    return () => window.removeEventListener('resize', updateEdges)
  }, [updateEdges])

  // Moves by one card, including the gap between cards.
  const move = (direction) => {
    const el = track.current
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: direction * (el.firstElementChild.offsetWidth + gap), behavior: 'smooth' })
  }

  const [paused, setPaused] = useState(false)
  const [busy, setBusy] = useState(false)
  const inView = useInView(track, { amount: 0.4 })
  const reduced = useReducedMotion()

  // Advances on its own, and returns to the first card after the last one.
  useEffect(() => {
    if (paused || busy || reduced || !inView) return
    const timer = setInterval(() => {
      const el = track.current
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) {
        el.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        move(1)
      }
    }, AUTO_DELAY)
    return () => clearInterval(timer)
  }, [paused, busy, reduced, inView])

  return (
    <section id="projects" className="bg-soft py-20 md:py-28">
      <div className="wrap">
        <Reveal>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand">Around our region</p>
          <h2 className="text-4xl font-bold md:text-6xl">Projects in Koshi Province</h2>
          <p className="mt-4 mb-10 max-w-2xl text-muted">
            Notable public infrastructure in the province, shown for reference. These are not listed as our own work.
          </p>
        </Reveal>
        <div className="mb-5 flex items-center justify-end gap-3">
          {!reduced && (
            <button type="button" onClick={() => setPaused((p) => !p)} className="rounded-full border border-brand px-4 py-2 text-xs font-semibold text-brand">
              {paused ? 'Play' : 'Pause'}
            </button>
          )}
          <button type="button" onClick={() => move(-1)} disabled={edges.start} aria-label="Previous project" className={arrow}>&larr;</button>
          <button type="button" onClick={() => move(1)} disabled={edges.end} aria-label="Next project" className={arrow}>&rarr;</button>
        </div>
        <div ref={track} onScroll={updateEdges}
          onMouseEnter={() => setBusy(true)} onMouseLeave={() => setBusy(false)}
          onTouchStart={() => setBusy(true)} onTouchEnd={() => setBusy(false)} onTouchCancel={() => setBusy(false)}
          onFocus={() => setBusy(true)} onBlur={() => setBusy(false)} tabIndex={0} role="region" aria-label="Project list" className="flex snap-x snap-mandatory gap-7 overflow-x-auto overflow-y-hidden pt-3 pb-6 [scrollbar-width:none]">
          {projects.map((p, i) => (
            <Reveal key={p.id} y={0} delay={(i % 2) * 0.15} className="shrink-0 basis-full snap-start md:basis-[calc(50%-0.875rem)]">
              <motion.article whileHover={{ y: -8 }} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-lg shadow-deep/5">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={`/images/${p.id}.jpg`} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <span className="absolute left-4 top-4 rounded-full bg-sun px-3 py-1 text-xs font-bold text-deep">{p.type}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand">{p.location}</p>
                  <h3 className="mt-2 text-2xl font-bold">{p.name}</h3>
                  <p className="mt-3 flex-1 text-muted">{p.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.facts.map((f) => (
                      <li key={f} className="rounded-full border border-line px-3 py-1 text-xs font-semibold">{f}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
