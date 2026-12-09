import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'

const root = new URL('.', import.meta.url).pathname

function filesIn(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? filesIn(path) : [path]
  })
}

const banned: { label: string; pattern: RegExp }[] = [
  { label: '1,499', pattern: /1,499/ },
  { label: '2,499', pattern: /2,499/ },
  { label: '4,999', pattern: /4,999/ },
  { label: 'forever', pattern: /forever/i },
  { label: '30-day free trial', pattern: /30-day free trial/i },
  { label: 'Tiruppur', pattern: /Tiruppur/i },
  { label: 'Mastec', pattern: /Mastec/i },
  { label: '/signup', pattern: /\/signup/ },
]

test('new SEO pages avoid banned pricing and claims', () => {
  const paths = [
    ...filesIn(root).filter((path) => !path.endsWith('copy-guards.test.mts')),
    ...filesIn(join(root, '../../app/ro')).filter((path) =>
      /leadbuddie-vs-|amc-software|water-purifier-service-software/.test(path),
    ),
    join(root, '../../components/seo/SeoLongform.tsx'),
  ]
  const hits: string[] = []
  for (const path of paths) {
    const text = readFileSync(path, 'utf8')
    for (const rule of banned) {
      if (rule.pattern.test(text)) hits.push(`${path}: ${rule.label}`)
    }
  }
  assert.deepEqual(hits, [])
})
