import { useState } from 'react'
import { company } from '../config.js'
import { tests } from '../data/tests.js'
import Reveal from './Reveal.jsx'

const fields = [
  { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'location', label: 'Project location' },
]

export default function QuoteForm({ selected, setSelected }) {
  const [status, setStatus] = useState('')

  const toggle = (name) =>
    setSelected((list) =>
      list.includes(name) ? list.filter((n) => n !== name) : [...list, name],
    )

  function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.target)
    if (!selected.length && !data.get('details').trim()) {
      setStatus('Please select a test or describe what you need.')
      return
    }
    if (!company.email) {
      setStatus('Online requests are not set up yet. Your request has not been sent.')
      return
    }
    const body = [
      ...fields.map((f) => `${f.label}: ${data.get(f.name)}`),
      `Tests: ${selected.join(', ')}`,
      `Details: ${data.get('details')}`,
    ].join('\n')
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent('Quote request')}&body=${encodeURIComponent(body)}`
    setStatus('Your email app should open. Press Send there to submit the request.')
  }

  return (
    <section id="quote" className="wrap grid gap-8 border-t border-line py-20 md:grid-cols-[1fr_1.6fr] md:gap-14 md:py-28">
      <Reveal>
        <h2 className="mb-5 text-4xl font-bold md:text-5xl">Request a quote</h2>
        <p>Choose your tests and share a few project details.</p>
        <dl className="mt-7 space-y-3.5">
          {[['Address', company.address], ['Phone', company.phone], ['Email', company.email || '[Add email address]']].map(([k, v]) => (
            <div key={k}>
              <dt className="font-semibold">{k}</dt>
              <dd className="text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
      <Reveal delay={0.15}>
      <form onSubmit={handleSubmit} className="grid gap-5 rounded-3xl border border-line bg-white p-7 shadow-xl shadow-deep/5">
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map(({ label, ...props }) => (
            <label key={props.name} className="grid gap-1.5 text-sm font-semibold">
              {label}
              <input {...props} className="field" />
            </label>
          ))}
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Tests required</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {tests.map((t) => (
              <label key={t.id} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={selected.includes(t.name)} onChange={() => toggle(t.name)} className="accent-brand" />
                {t.name}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="grid gap-1.5 text-sm font-semibold">
          Details
          <textarea name="details" rows="4" placeholder="Number of samples, timeline, other tests" className="field" />
        </label>
        <button type="submit" className="btn">Send Request</button>
        <p role="status" className="text-sm text-brand">{status}</p>
      </form>
      </Reveal>
    </section>
  )
}
