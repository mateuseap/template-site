import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { gzipSync } from 'node:zlib'
import project from '../project.json' with { type: 'json' }

const page = readFileSync('dist/index.html', 'utf8')

test('the page says its name and what it is, before any script runs', () => {
  assert.match(page, /<html lang=/)
  assert.ok(page.includes(`<title>${project.title}</title>`))
  assert.match(page, /<meta name="description" content="[^"]+">/)
})

test('nothing comes from another address', () => {
  assert.doesNotMatch(page, /(src|href)="https?:/)
})

test('the scripts stay under 120 KB on the wire', () => {
  const size = readdirSync('dist/assets').filter((f) => f.endsWith('.js')).reduce((n, f) => n + gzipSync(readFileSync(`dist/assets/${f}`)).length, 0)
  assert.ok(size < 120_000, `${Math.round(size / 1000)} KB`)
})
