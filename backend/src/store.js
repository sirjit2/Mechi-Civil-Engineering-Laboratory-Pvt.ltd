import { appendFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { randomUUID } from 'node:crypto'

// Each request is saved as one line of JSON.
export function createStore(file) {
  return async function save(quote) {
    const record = { id: randomUUID(), receivedAt: new Date().toISOString(), ...quote }
    await mkdir(path.dirname(file), { recursive: true })
    await appendFile(file, JSON.stringify(record) + '\n', 'utf8')
    return record
  }
}
