import { useState } from 'react'
import { company } from '../config.js'
import { tests } from '../data/tests.js'
import Reveal from './Reveal.jsx'
import ContactDetails from './ContactDetails.jsx'

const fields = [
  { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'location', label: 'Project location' },
]

export default function QuoteForm({ selected, setSelected }) {
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const toggle = (name) =>
    setSelected((list) =>
      list.includes(name) ? list.filter((n) => n !== name) : [...list, name],
    )

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    const data = Object.fromEntries(new FormData(form))
    if (!selected.length && !data.details.trim()) {
      setStatus('Please select a test or describe what you need.')
      return
    }
    setSending(true)
    setStatus('')
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, tests: selected }),
      })
      const result = await response.json()
      if (response.ok) {
        form.reset()
        setSelected([])
      }
      setStatus(result.message || result.error)
    } catch {
      setStatus(`Your request was not sent. Please call us on ${company.phone}.`)
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="quote" className="wrap grid gap-8 py-16 md:grid-cols-[1fr_1.6fr] md:gap-14 md:py-28">
      <Reveal>
        <h2 className="mb-5 text-3xl font-bold">Contact details</h2>
        <ContactDetails className="space-y-3.5" />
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
        <button type="submit" disabled={sending} className="btn disabled:opacity-60">
          {sending ? 'Sending...' : 'Send Request'}
        </button>
        <p role="status" className="text-sm text-brand">{status}</p>
      </form>
      </Reveal>
    </section>
  )
}
