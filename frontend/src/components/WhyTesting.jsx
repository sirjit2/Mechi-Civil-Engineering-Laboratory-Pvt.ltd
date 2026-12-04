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
    <section className="wrap py-12 sm:py-20 md:py-28">
      <Reveal className="mb-6 max-w-2xl sm:mb-10">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand">Why it matters</p>
        <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">Why test construction materials?</h2>
      </Reveal>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {reasons.map(([title, text], i) => (
          <Reveal key={title} delay={i * 0.1} className="h-full">
            <motion.div whileHover={{ y: -8 }} className="h-full rounded-3xl border border-line bg-white p-4 sm:p-6 shadow-lg shadow-deep/5">
              <span className="block h-1.5 w-12 rounded-full bg-sun" />
              <h3 className="mt-3 text-xl sm:mt-5 sm:text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-muted max-sm:text-sm sm:mt-3">{text}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
