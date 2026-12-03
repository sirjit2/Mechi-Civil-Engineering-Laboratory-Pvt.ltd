const limits = { name: 100, phone: 30, email: 150, location: 150, details: 2000 }

export function validateQuote(body) {
  const quote = {}
  for (const [field, max] of Object.entries(limits)) {
    const value = body?.[field] ?? ''
    if (typeof value !== 'string') return { error: `Invalid ${field}.` }
    if (value.trim().length > max) return { error: `The ${field} field is too long.` }
    quote[field] = value.trim()
  }

  const tests = body?.tests ?? []
  if (!Array.isArray(tests) || tests.length > 30 || tests.some((t) => typeof t !== 'string' || t.length > 100)) {
    return { error: 'Invalid list of tests.' }
  }
  quote.tests = tests

  if (!quote.name) return { error: 'Please enter your name.' }
  if (!/^\+?[\d\s-]{7,}$/.test(quote.phone)) return { error: 'Please enter a valid phone number.' }
  if (quote.email && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(quote.email)) {
    return { error: 'Please enter a valid email address.' }
  }
  if (!quote.tests.length && !quote.details) return { error: 'Please select a test or describe what you need.' }

  return { quote }
}
