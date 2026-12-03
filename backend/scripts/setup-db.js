// Creates the database named in DATABASE_URL (if missing) and its table.
import pg from 'pg'
import { createDatabase } from '../src/db.js'

const url = process.env.DATABASE_URL
if (!url) {
  console.error('Set DATABASE_URL in backend/.env first (see .env.example).')
  process.exit(1)
}

const target = new URL(url)
const name = decodeURIComponent(target.pathname.slice(1))
const server = new URL(url)
server.pathname = '/postgres'

try {
  const client = new pg.Client({ connectionString: server.href })
  await client.connect()
  const { rowCount } = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [name])
  if (!rowCount) await client.query(`CREATE DATABASE ${client.escapeIdentifier(name)}`)
  await client.end()

  const db = createDatabase(url)
  await db.init()
  await db.close()
  console.log(`Database "${name}" is ready.`)
} catch (e) {
  console.error('Database setup failed:', e.message)
  process.exit(1)
}
