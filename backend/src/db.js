import pg from 'pg'
import { readFile } from 'node:fs/promises'

const schemaFile = new URL('../db/schema.sql', import.meta.url)

export function createDatabase(connectionString) {
  const pool = new pg.Pool({ connectionString, connectionTimeoutMillis: 5000 })
  // Without this handler a dropped idle connection would stop the server.
  pool.on('error', (e) => console.error('Database connection error:', e.message))

  return {
    async init() {
      await pool.query(await readFile(schemaFile, 'utf8'))
    },

    async save({ name, phone, email, location, tests, details }) {
      // Values are passed separately from the SQL, which prevents SQL injection.
      const { rows } = await pool.query(
        `INSERT INTO quotes (name, phone, email, location, tests, details)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING id, received_at AS "receivedAt"`,
        [name, phone, email, location, tests, details],
      )
      return { ...rows[0], name, phone, email, location, tests, details }
    },

    async list(limit = 50) {
      const { rows } = await pool.query('SELECT * FROM quotes ORDER BY received_at DESC LIMIT $1', [limit])
      return rows
    },

    close: () => pool.end(),
  }
}
