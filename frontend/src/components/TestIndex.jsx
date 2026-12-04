import { tests, categories } from '../data/tests.js'
import Reveal from './Reveal.jsx'

export default function TestIndex() {
  return (
    <section className="bg-deep py-20 text-white md:py-28">
      <div className="wrap">
        <Reveal><h2 className="mb-10 text-3xl font-bold md:text-5xl">Tests by category</h2></Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.slice(1).map((category, i) => (
            <Reveal key={category} delay={(i % 3) * 0.1} className="h-full">
              <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-2xl font-bold text-sun">{category}</h3>
                <ul className="mt-4 space-y-3">
                  {tests.filter((t) => t.category === category).map((t) => (
                    <li key={t.id}>
                      <p className="font-semibold">{t.name}</p>
                      <p className="text-sm text-white/70">{t.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
