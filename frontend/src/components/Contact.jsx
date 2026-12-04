import { company } from '../config.js'
import { branches } from '../data/branches.js'
import useIsPhone from '../hooks/useIsPhone.js'
import BranchCard from './BranchCard.jsx'
import BranchPicker from './BranchPicker.jsx'
import Reveal from './Reveal.jsx'
import { networks } from '../data/socials.jsx'

const label = 'text-xs font-bold uppercase tracking-widest text-brand'

export default function Contact() {
  const isPhone = useIsPhone()

  return (
    <section id="contact" className="wrap py-10 sm:py-16 md:py-24">
      <div className="grid gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <span className={label}>Phone No.</span>
          <a href={`tel:${company.phone}`}
            className="mt-2 block w-fit font-display text-3xl font-bold tracking-tight transition-colors hover:text-brand sm:text-4xl">
            {company.phone}
          </a>
          <p className="mt-3 text-muted">Call about testing and quotes, or email:</p>
          <a href={`mailto:${company.email}`}
            className="mt-1 inline-block break-all text-xl font-bold text-brand underline decoration-sun decoration-4 underline-offset-8 sm:text-2xl">
            {company.email}
          </a>
        </Reveal>
        <Reveal delay={0.15} className="border-t border-ink/15 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <h2 className="text-2xl font-bold">Follow us on socials</h2>
          <ul className="mt-3 divide-ink/15 max-sm:grid max-sm:grid-cols-2 max-sm:gap-3 sm:divide-y">
            {networks.map((n) => (
              <li key={n.name}>
                <a href={n.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-5 max-sm:flex-col max-sm:gap-2 max-sm:rounded-2xl max-sm:border max-sm:border-ink/15 max-sm:py-4">
                  <span className="grid h-12 w-12 sm:h-14 sm:w-14 shrink-0 place-items-center rounded-full bg-deep text-white transition-colors group-hover:bg-sun group-hover:text-deep">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {n.icon}
                    </svg>
                  </span>
                  <span className="text-base font-bold sm:text-2xl">{n.name}</span>
                  <span aria-hidden="true" className="ml-auto text-2xl text-brand max-sm:hidden transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal>
        <h2 className="mb-4 mt-10 text-2xl sm:mb-6 sm:mt-14 sm:text-3xl font-bold md:mt-20">Our Offices</h2>
      </Reveal>
      {isPhone ? (
        <BranchPicker />
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {branches.map((b, i) => (
            <Reveal key={b.town} delay={i * 0.12} className="h-full">
              <BranchCard branch={b} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
