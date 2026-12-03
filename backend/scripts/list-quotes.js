// Prints the newest quote requests.
import { createDatabase } from '../src/db.js'

if (!process.env.DATABASE_URL) {
  console.error('Set DATABASE_URL in backend/.env first.')
  process.exit(1)
}

const db = createDatabase(process.env.DATABASE_URL)
try {
  console.log(await db.list())
} catch (e) {
  console.error('Could not read requests:', e.message)
  process.exitCode = 1
} finally {
  await db.close()
}
