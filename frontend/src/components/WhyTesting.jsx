import { motion } from 'motion/react'
import Reveal from './Reveal.jsx'

const reasons = [
  ['Safety', 'Knowing how soil and materials behave helps structures carry their loads as designed.'],
  ['Quality', 'Test results show whether materials on site meet what the specification asks for.'],
  ['Cost', 'Finding an unsuitable material early is cheaper than repairing finished work.'],
  ['Records', 'Written results give owners, engineers and contractors something measured to rely on.'],
]

export default function WhyTesting() {
  return (
    <section className="wrap py-20 md:py-28">
      <Reveal className="mb-10 max-w-2xl">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand">Why it matters</p>
        <h2 className="text-4xl font-bold md:text-5xl">Why test construction materials?</h2>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(([title, text], i) => (
          <Reveal key={title} delay={i * 0.1} className="h-full">
            <motion.div whileHover={{ y: -8 }} className="h-full rounded-3xl border border-line bg-white p-6 shadow-lg shadow-deep/5">
              <span className="block h-1.5 w-12 rounded-full bg-sun" />
              <h3 className="mt-5 text-2xl font-bold">{title}</h3>
              <p className="mt-3 text-muted">{text}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
