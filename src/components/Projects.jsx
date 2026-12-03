import { motion } from 'motion/react'
import { projects } from '../data/projects.js'
import Reveal from './Reveal.jsx'

export default function Projects() {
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
        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 0.15} className="h-full">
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
