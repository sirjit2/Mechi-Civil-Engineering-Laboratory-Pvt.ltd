import { company } from '../config.js'
import { branches } from '../data/branches.js'
import Reveal from './Reveal.jsx'

const search = (query) => encodeURIComponent(query)

export default function Contact() {
  return (
    <section id="contact" className="wrap border-t border-line py-20 md:py-28">
      <Reveal>
        <h2 className="mb-4 text-4xl font-bold md:text-5xl">Contact us</h2>
        <p className="mb-10 flex flex-wrap gap-x-8 gap-y-2 text-lg">
          <a href={`tel:${company.phone}`} className="font-semibold text-brand">{company.phone}</a>
          <a href={`mailto:${company.email}`} className="break-all font-semibold text-brand">{company.email}</a>
        </p>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        {branches.map((b, i) => (
          <Reveal key={b.town} delay={i * 0.12} className="h-full">
            <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-lg shadow-deep/5">
              <iframe
                title={`Map of ${b.town}`}
                src={`https://www.google.com/maps?q=${search(b.mapQuery)}&z=14&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-52 w-full border-0"
              />
              <div className="flex flex-1 flex-col gap-2 p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-brand">{b.type}</span>
                <h3 className="text-2xl font-bold">{b.town}</h3>
                <p className="text-muted">{b.address}</p>
                {b.phone && <a href={`tel:${b.phone}`} className="font-semibold">{b.phone}</a>}
                <a
                  href={b.mapUrl ?? `https://www.google.com/maps/search/?api=1&query=${search(b.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-auto self-start"
                >
                  Open in Google Maps
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
