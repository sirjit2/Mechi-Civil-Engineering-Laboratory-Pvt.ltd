import express from 'express'
import rateLimit from 'express-rate-limit'
import path from 'node:path'
import { existsSync } from 'node:fs'
import { validateQuote } from './validate.js'

export function createApp({ save, sendMail, staticDir, trustProxy = 0 }) {
  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', trustProxy)

  app.get('/api/health', (req, res) => res.json({ ok: true }))

  const quoteLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: { error: 'Too many requests. Please try again later or call us.' },
  })

  app.post('/api/quote', quoteLimit, express.json({ limit: '20kb' }), async (req, res, next) => {
    try {
      const { error, quote } = validateQuote(req.body)
      if (error) return res.status(400).json({ error })

      const record = await save(quote)
      // The request is already saved, so an email failure must not lose it.
      sendMail?.(record).catch((e) => console.error(`Email failed for request ${record.id}:`, e.message))
      res.status(201).json({ message: 'Thank you. Your request has been received.' })
    } catch (e) {
      next(e)
    }
  })

  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }))

  // In production the backend also serves the built frontend.
  if (staticDir && existsSync(staticDir)) {
    app.use(express.static(staticDir))
    app.get('/{*page}', (req, res) => res.sendFile('index.html', { root: path.resolve(staticDir) }))
  }

  app.use((err, req, res, next) => {
    const status = err.status && err.status < 500 ? err.status : 500
    if (status === 500) console.error(err.message)
    res.status(status).json({ error: status === 500 ? 'Something went wrong. Please call us instead.' : 'Invalid request.' })
  })

  return app
}
