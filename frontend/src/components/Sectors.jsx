import { motion } from 'motion/react'
import Reveal from './Reveal.jsx'

const sectors = [
  ['Buildings', '/images/hammer.jpg', 'Gorkha Palace under reconstruction'],
  ['Roads', '/images/hero-paving.jpg', 'Road paving work in Nepal'],
  ['Bridges', '/images/hero-karnali.jpg', 'Karnali Bridge'],
]
const clients = ['Engineers', 'Contractors', 'Consultants', 'Home builders']

export default function Sectors() {
  return (
    <section className="wrap py-12 sm:py-20 md:py-28">
      <Reveal>
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand">Where we help</p>
        <h2 className="mb-6 text-3xl sm:mb-10 sm:text-4xl font-bold md:text-5xl">Testing for civil works</h2>
      </Reveal>
      <div className="grid gap-3 md:grid-cols-3 md:gap-6">
        {sectors.map(([name, image, alt], i) => (
          <Reveal key={name} delay={i * 0.12}>
            <motion.figure whileHover={{ y: -8 }} className="group relative h-36 sm:h-72 overflow-hidden rounded-3xl">
              <img src={image} alt={alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/90 to-transparent" />
              <figcaption className="font-display absolute bottom-3 left-4 text-2xl sm:bottom-5 sm:left-6 sm:text-3xl font-bold text-white">{name}</figcaption>
            </motion.figure>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-6 flex flex-wrap items-center gap-2 sm:mt-10 sm:gap-3">
        <span className="font-semibold max-sm:w-full">We support:</span>
        {clients.map((c) => (
          <span key={c} className="rounded-full border border-line bg-white px-5 py-2 text-sm font-semibold">{c}</span>
        ))}
      </Reveal>
    </section>
  )
}
