import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { slides } from '../data/tests.js'

const DURATION = 6000

export default function Hero() {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const playing = !paused && !reduced
  const slide = slides[index]

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), DURATION)
    return () => clearTimeout(timer)
  }, [index, playing])

  return (
    <section className="relative flex h-svh min-h-[620px] flex-col justify-end overflow-hidden bg-deep text-white">
      <AnimatePresence initial={false}>
        <motion.img
          key={slide.id}
          src={`/images/hero-${slide.id}.jpg`}
          alt={slide.place}
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2 }, scale: { duration: DURATION / 1000 + 1, ease: 'linear' } }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/55 to-deep/35" />

      <div className="wrap relative pb-24 sm:pb-10">
        <AnimatePresence mode="wait">
          <motion.div key={slide.id} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }}>
            <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sun">
              {slide.place}
            </motion.p>
            <h1 className="text-5xl font-bold leading-[1.02] sm:text-7xl lg:text-8xl">
              {slide.title.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-2">
                  <motion.span
                    className={`block ${i ? 'text-sun' : ''}`}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
          </motion.div>
        </AnimatePresence>

        <p className="mt-5 max-w-xl text-lg text-white/85">
          Mechi Civil Engineering Laboratory Pvt. Ltd. tests soil, aggregate, concrete, steel and brick.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/quote" className="btn">Request a Quote</Link>
          <Link to="/services" className="btn border border-white/50 bg-white/10 text-white backdrop-blur">Our Services</Link>
        </div>

        <div className="mt-14 flex items-end gap-3">
          {slides.map((s, i) => (
            <button key={s.id} type="button" onClick={() => setIndex(i)} aria-label={`Show ${s.place}`} aria-current={i === index} className="group flex-1 py-2 text-left">
              <span className={`mb-2 hidden truncate text-xs md:block ${i === index ? 'text-white' : 'text-white/50 group-hover:text-white'}`}>{s.place}</span>
              <span className="block h-1 overflow-hidden rounded-full bg-white/25">
                {i === index && (
                  <motion.span
                    key={`${index}-${playing}`}
                    className="block h-full origin-left bg-sun"
                    initial={{ scaleX: playing ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: playing ? DURATION / 1000 : 0, ease: 'linear' }}
                  />
                )}
              </span>
            </button>
          ))}
          <button type="button" onClick={() => setPaused((p) => !p)} className="rounded-full border border-white/40 px-3 py-1 text-xs">
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
      </div>
    </section>
  )
}
