import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { MINI_COPY, MINI_MONTHLY, MINI_SIGNUP_URL } from './mini-plan.ts'

const read = (file: string) => readFileSync(new URL('../../' + file, import.meta.url), 'utf8')

test('Mini has the published rupee amount, RO-only positioning, and public signup entry', () => {
  const parsed = new URL(MINI_SIGNUP_URL)
  assert.equal(parsed.origin, 'https://app.leadbuddie.com')
  assert.equal(parsed.pathname, '/signup')
  assert.deepEqual([...parsed.searchParams.entries()], [['plan', 'wt_mini']])
  assert.equal(MINI_MONTHLY, 499)
  for (const locale of ['en', 'ta', 'hi'] as const) {
    assert.match(MINI_COPY[locale].price, /₹499/)
    assert.match(MINI_COPY[locale].features[0], /250/)
    assert.ok(MINI_COPY[locale].limit)
  }
})

test('homepage and the RO-only pricing surfaces carry the same checkout destination', () => {
  assert.match(read('components/home/SkyHome.tsx'), /name === 'Mini' \? MINI_SIGNUP_URL/)
  assert.match(read('app/ro/pricing/page.tsx'), /<MiniPlanCard \/>/)
  assert.match(read('components/pricing/PricingGrid.tsx'), /\{isWt \? \(\s*<>\s*<WtPlanCards \/>/)
  assert.match(read('components/pricing/WtPlanCards.tsx'), /<MiniPlanCard \/>/)
  assert.match(read('components/ro/RoLanding.tsx'), /<MiniPlanCard locale=\{localePath === RO_TA_PATH \? 'ta' : localePath === RO_HI_PATH \? 'hi' : 'en'\}/)
  assert.match(read('components/ro/MiniPlanCard.tsx'), /href=\{MINI_SIGNUP_URL\}/)
})
