import { company } from '../config.js'
import { branches } from '../data/branches.js'
import useIsPhone from '../hooks/useIsPhone.js'
import BranchCard from './BranchCard.jsx'
import BranchPicker from './BranchPicker.jsx'
import Reveal from './Reveal.jsx'

export default function Contact() {
  const isPhone = useIsPhone()

  return (
    <section id="contact" className="wrap border-t border-line py-20 md:py-28">
      <Reveal>
        <h2 className="mb-4 text-4xl font-bold md:text-5xl">Contact us</h2>
        <p className="mb-10 flex flex-wrap gap-x-8 gap-y-2 text-lg">
          <a href={`tel:${company.phone}`} className="font-semibold text-brand">{company.phone}</a>
          <a href={`mailto:${company.email}`} className="break-all font-semibold text-brand">{company.email}</a>
        </p>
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
