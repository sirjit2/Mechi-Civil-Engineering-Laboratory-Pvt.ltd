import { fileURLToPath } from 'node:url'
import { createApp } from './app.js'
import { createStore } from './store.js'
import { createMailer } from './mailer.js'

const resolve = (relative) => fileURLToPath(new URL(relative, import.meta.url))
const port = Number(process.env.PORT) || 4000
const sendMail = createMailer(process.env)

const app = createApp({
  save: createStore(resolve('../data/quotes.jsonl')),
  sendMail,
  staticDir: resolve('../../frontend/dist'),
  trustProxy: Number(process.env.TRUST_PROXY) || 0,
})

app.listen(port, (error) => {
  if (error) throw error
  console.log(`Backend running on http://localhost:${port}`)
  console.log(sendMail ? 'Email notifications are on.' : 'Email notifications are off (see .env.example).')
})
