import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { tests, categories } from '../data/tests.js'
import Reveal from './Reveal.jsx'

const areas = categories.slice(1)

export default function AreaExplorer() {
  const [area, setArea] = useState(areas[0])
  const list = tests.filter((t) => t.category === area)

  return (
    <section className="bg-soft py-12 sm:py-20 md:py-28">
      <div className="wrap">
        <Reveal>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand">Our expertise</p>
          <h2 className="mb-6 text-3xl sm:mb-8 sm:text-4xl font-bold md:text-5xl">Explore our testing areas</h2>
        </Reveal>
        <div role="group" aria-label="Choose a testing area" className="mb-8 flex flex-wrap gap-2">
          {areas.map((a) => (
            <button key={a} type="button" aria-pressed={a === area} onClick={() => setArea(a)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${a === area ? 'border-brand bg-brand text-white' : 'border-line bg-white hover:border-brand'}`}>
              {a}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={area} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
            className="grid overflow-hidden rounded-3xl bg-white shadow-lg shadow-deep/5 md:grid-cols-2">
            <img src={`/images/${list[0].id}.jpg`} alt={list[0].alt} className="h-44 sm:h-64 w-full object-cover md:h-full md:min-h-80 md:max-h-[420px]" />
            <div className="flex flex-col justify-center p-6 md:p-10">
              <h3 className="text-3xl font-bold">{area}</h3>
              <ul className="mt-5 space-y-4">
                {list.map((t) => (
                  <li key={t.id} className="border-l-4 border-sun pl-4">
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-muted">{t.description}</p>
                  </li>
                ))}
              </ul>
              <Link to="/services" className="btn mt-8 self-start">See all services</Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
