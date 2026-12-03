import { tests } from '../data/tests.js'

export default function Marquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden bg-sun py-4 text-deep">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} className="font-display flex text-lg font-semibold">
            {tests.map((t) => (
              <li key={t.id} className="flex items-center whitespace-nowrap">
                <span className="px-6">{t.name}</span>✦
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
