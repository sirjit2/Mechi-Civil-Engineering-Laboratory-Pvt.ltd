import { Link } from 'react-router-dom'
import { company } from '../config.js'
import Reveal from './Reveal.jsx'

export default function Connect() {
  const options = [
    ['Request a quote', 'Choose your tests and share a few project details.', <Link to="/quote" className="btn">Request a Quote</Link>],
    ['Talk to us', 'Call us about the tests your project needs.', <a href={`tel:${company.phone}`} className="btn">Call {company.phone}</a>],
    ['Visit an office', 'Find our head office and branches on the map.', <Link to="/contact" className="btn">View Locations</Link>],
  ]
  return (
    <section className="wrap py-12 sm:py-20 md:py-28">
      <Reveal><h2 className="mb-6 text-center text-3xl sm:mb-10 sm:text-4xl font-bold md:text-5xl">Connect with us</h2></Reveal>
      <div className="grid gap-3 md:grid-cols-3 md:gap-6">
        {options.map(([title, text, action], i) => (
          <Reveal key={title} delay={i * 0.12} className="h-full">
            <div className="flex h-full flex-col items-center rounded-3xl bg-deep p-6 sm:p-8 text-center text-white">
              <h3 className="text-2xl font-bold">{title}</h3>
              <p className="mt-3 mb-6 flex-1 text-white/85">{text}</p>
              {action}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
