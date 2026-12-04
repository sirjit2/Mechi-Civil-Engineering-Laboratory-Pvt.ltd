import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'

export default function About({ showLink = false }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <section id="about" ref={ref} className="wrap grid items-center gap-8 py-12 sm:gap-10 sm:py-20 md:grid-cols-2 md:py-28">
      <Reveal>
        <h2 className="mb-4 text-3xl sm:mb-6 sm:text-4xl font-bold md:text-5xl">About the laboratory</h2>
        <p className="text-base leading-relaxed sm:text-xl text-muted">
          We support engineers, contractors, consultants and home builders with material testing
          and site investigation for buildings, roads, bridges and other civil works.
        </p>
        {showLink && <Link to="/about" className="btn mt-6 sm:mt-8">More about us</Link>}
      </Reveal>
      <div className="h-56 sm:h-96 overflow-hidden rounded-3xl">
        <motion.img src="/images/hero-sindhuli.jpg" alt="Sindhuli Highway winding through green hills" loading="lazy" style={{ y }} className="h-full w-full scale-125 object-cover" />
      </div>
    </section>
  )
}
