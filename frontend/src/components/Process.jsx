import { motion } from 'motion/react'
import Reveal from './Reveal.jsx'

const steps = [
  ['Request', 'Tell us the tests you need and where your site is.'],
  ['Sample', 'Deliver samples to the lab or arrange collection from site.'],
  ['Test', 'Samples are logged and tested to the specified standard.'],
  ['Report', 'You receive a written report with the results.'],
]

export default function Process() {
  return (
    <section id="process" className="bg-deep py-20 text-white md:py-28">
      <div className="wrap">
        <Reveal><h2 className="mb-12 text-4xl font-bold md:text-6xl">How it works</h2></Reveal>
        <motion.div className="mb-8 h-px origin-left bg-sun" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title}>
              <Reveal delay={i * 0.18} className="h-full rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
                <span className="font-display text-5xl font-bold text-sun">0{i + 1}</span>
                <h3 className="mt-6 text-2xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-white/70">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
