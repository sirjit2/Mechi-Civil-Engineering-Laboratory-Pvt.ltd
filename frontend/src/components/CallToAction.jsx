import { Link } from 'react-router-dom'
import { company } from '../config.js'
import Reveal from './Reveal.jsx'

export default function CallToAction() {
  return (
    <section className="wrap py-20">
      <Reveal className="rounded-3xl bg-brand px-6 py-14 text-center text-white md:px-14">
        <h2 className="text-3xl font-bold md:text-5xl">Need materials tested?</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/85">Choose your tests and share a few project details.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/quote" className="btn">Request a Quote</Link>
          <a href={`tel:${company.phone}`} className="btn border border-white/50 bg-white/10 text-white">Call {company.phone}</a>
        </div>
      </Reveal>
    </section>
  )
}
