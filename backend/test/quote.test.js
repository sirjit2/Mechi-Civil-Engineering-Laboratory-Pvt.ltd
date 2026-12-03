import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createApp } from '../src/app.js'

async function withServer(options, run) {
  const server = createApp(options).listen(0)
  await new Promise((done) => server.once('listening', done))
  try {
    await run(`http://localhost:${server.address().port}`)
  } finally {
    server.close()
  }
}

const post = (url, body) =>
  fetch(`${url}/api/quote`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })

const valid = { name: 'Test', phone: '9800000000', tests: ['Slump Test'] }

test('saves a valid request', async () => {
  const saved = []
  await withServer({ save: async (q) => (saved.push(q), q) }, async (url) => {
    assert.equal((await post(url, valid)).status, 201)
    assert.equal(saved.length, 1)
  })
})

test('rejects bad input without saving', async () => {
  const saved = []
  await withServer({ save: async (q) => (saved.push(q), q) }, async (url) => {
    for (const body of [{}, { ...valid, phone: 'abc' }, { ...valid, tests: 'x' }, { ...valid, email: 'a@b.com,c@d.com' }, '{bad']) {
      assert.equal((await post(url, body)).status, 400)
    }
    assert.equal(saved.length, 0)
  })
})

test('keeps the request when email fails', async () => {
  const sendMail = async () => { throw new Error('offline') }
  await withServer({ save: async (q) => q, sendMail }, async (url) => {
    assert.equal((await post(url, valid)).status, 201)
  })
})

test('reports an error when saving fails', async () => {
  const save = async () => { throw new Error('disk full') }
  await withServer({ save }, async (url) => {
    assert.equal((await post(url, valid)).status, 500)
  })
})
