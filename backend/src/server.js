import { fileURLToPath } from 'node:url'
import { createApp } from './app.js'
import { createDatabase } from './db.js'
import { createMailer } from './mailer.js'

const resolve = (relative) => fileURLToPath(new URL(relative, import.meta.url))
const port = Number(process.env.PORT) || 4000
const sendMail = createMailer(process.env)

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is missing. Set it in backend/.env, then run: npm run db:setup')
  process.exit(1)
}

const db = createDatabase(process.env.DATABASE_URL)
try {
  await db.init()
} catch (e) {
  console.error('Cannot connect to the database:', e.message)
  process.exit(1)
}

const app = createApp({
  save: db.save,
  sendMail,
  staticDir: resolve('../../frontend/dist'),
  trustProxy: Number(process.env.TRUST_PROXY) || 0,
})

app.listen(port, (error) => {
  if (error) throw error
  console.log(`Backend running on http://localhost:${port}`)
  console.log('Saving requests to PostgreSQL.')
  console.log(sendMail ? 'Email notifications are on.' : 'Email notifications are off (see .env.example).')
})
