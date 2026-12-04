import { projects } from '../data/projects.js'
import Reveal from './Reveal.jsx'

export default function ProjectList() {
  return (
    <section className="wrap py-12 sm:py-20 md:py-28">
      <Reveal><h2 className="mb-10 text-3xl font-bold md:text-5xl">At a glance</h2></Reveal>
      <ul className="divide-y divide-line border-y border-line">
        {projects.map((p, i) => (
          <li key={p.id}>
            <Reveal delay={i * 0.08} className="grid gap-2 py-6 md:grid-cols-[1.4fr_1fr_1.4fr] md:items-center md:gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand">{p.type}</span>
                <h3 className="text-2xl font-bold">{p.name}</h3>
              </div>
              <p className="text-muted">{p.location}</p>
              <p className="text-sm font-semibold">{p.facts.join(' · ')}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
