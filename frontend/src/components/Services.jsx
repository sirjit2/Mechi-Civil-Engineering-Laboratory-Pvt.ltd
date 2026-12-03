import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { tests, categories } from '../data/tests.js'
import Reveal from './Reveal.jsx'
import useIsPhone from '../hooks/useIsPhone.js'

export default function Services({ onQuote }) {
  const [filter, setFilter] = useState('All')
  const track = useRef(null)
  const isPhone = useIsPhone()

  const choose = (category) => {
    setFilter(category)
    track.current.scrollTo({ left: 0 })
  }
  const visible = filter === 'All' ? tests : tests.filter((t) => t.category === filter)

  return (
    <section id="tests" className="wrap py-20 md:py-28">
      <Reveal>
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand">What we test</p>
        <h2 className="mb-8 text-4xl font-bold md:text-6xl">Our Services</h2>
        <div role="group" aria-label="Filter tests" className="mb-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => choose(c)}
              className={`relative rounded-full border border-line px-5 py-2 text-sm font-semibold transition-colors ${filter === c ? 'text-white' : 'hover:border-brand'}`}>
              {filter === c && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-brand" />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div ref={track} layout layoutScroll className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden pb-4 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((t, i) => (
            <motion.article key={t.id} layout
              initial={{ opacity: 0, y: isPhone ? 0 : 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group relative h-[420px] w-[82%] shrink-0 snap-start sm:w-auto overflow-hidden rounded-3xl bg-deep text-white shadow-lg">
              <img src={`/images/${t.id}.jpg`} alt={t.alt} loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/60 via-40% to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-deep/60 px-3 py-1 text-xs font-semibold backdrop-blur">{t.category}</span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-2xl font-bold">{t.name}</h3>
                <p className="mt-2 text-sm text-white/80">{t.description}</p>
                <Link to="/quote" onClick={() => onQuote(t.name)} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-sun after:absolute after:inset-0">
                  Request quote <span className="transition-transform group-hover:translate-x-2">&rarr;</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="mt-1 text-sm font-semibold text-brand sm:hidden">Swipe to see more &rarr;</p>
      <p className="mt-6 text-sm text-muted">Photos show sites and materials in Nepal for illustration, not our laboratory.</p>
    </section>
  )
}
