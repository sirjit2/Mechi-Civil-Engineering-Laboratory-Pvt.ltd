import { company } from '../config.js'
import { branches } from '../data/branches.js'
import { tests, categories } from '../data/tests.js'
import Reveal from './Reveal.jsx'

export default function CompanyProfile() {
  const [head, ...others] = branches
  const facts = [
    ['Registered name', company.name],
    ['Established', `${company.established} B.S.`],
    ['Head office', head.address],
    ['Branch offices', others.map((b) => b.town).join(', ')],
    ['Testing areas', categories.slice(1).join(', ')],
  ]
  return (
    <section className="bg-soft py-12 sm:py-20 md:py-28">
      <div className="wrap grid items-center gap-6 sm:gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <img src="/images/logo.png" alt={`${company.name} logo`} loading="lazy" className="mx-auto w-36 sm:w-full sm:max-w-xs" />
        </Reveal>
        <Reveal delay={0.15}>
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">Company profile</h2>
          <dl className="divide-y divide-line rounded-3xl bg-white px-6">
            {facts.map(([label, value]) => (
              <div key={label} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="font-semibold">{label}</dt>
                <dd className="text-muted">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-muted">{tests.length} testing services are listed on our services page.</p>
        </Reveal>
      </div>
    </section>
  )
}
