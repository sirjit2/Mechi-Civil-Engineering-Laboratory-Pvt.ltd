import { tests } from '../data/tests.js'
import { branches } from '../data/branches.js'
import { company } from '../config.js'
import Reveal from './Reveal.jsx'

export default function Highlights() {
  const items = [
    [company.established, 'Established (B.S.)'],
    [tests.length, 'Testing services'],
    [branches.length, 'Offices in Koshi Province'],
  ]
  return (
    <section className="bg-sun text-deep">
      <dl className="wrap grid grid-cols-3 gap-3 py-7 text-center sm:py-10">
        {items.map(([value, label], i) => (
          <Reveal key={label} delay={i * 0.12} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-xs font-semibold sm:text-sm">{label}</dt>
            <dd className="font-display text-3xl font-bold sm:text-6xl">{value}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
