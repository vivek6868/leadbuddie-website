import assert from 'node:assert/strict'
import test from 'node:test'
import { INDIA_CHROME } from './india-chrome.ts'
import { indiaCopyEn } from './india-copy-en.ts'
import { indiaCopyHi } from './india-copy-hi.ts'
import { INDIA_CITIES, cityHreflang, cityPath, indiaCitiesWithHindi } from './india-cities.ts'
import { citySignupUrl } from './city-url.ts'
import { roCopyEn } from './copy-en.ts'

const FORBIDDEN = [/₹\s?1,499/, /₹\s?2,499/, /₹\s?4,999/, /forever/i, /30-day free trial/i, /\/signup\b/, /\bautomatic(?:ally)?\b/i, /3-month/i, /3 months/i]

function sentences(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') {
    for (const part of value.split(/(?<=[.?!])\s+/)) {
      const sentence = part.replace(/\s+/g, ' ').trim()
      if (sentence.length >= 40) out.push(sentence)
    }
    return out
  }
  if (Array.isArray(value)) {
    for (const item of value) sentences(item, out)
    return out
  }
  if (value && typeof value === 'object') {
    for (const item of Object.values(value)) sentences(item, out)
  }
  return out
}

test('india city signup links store src and keep utm tags', () => {
  for (const city of INDIA_CITIES) {
    assert.equal(
      citySignupUrl(city.slug),
      `https://app.leadbuddie.com/?src=city_${city.slug}&utm_source=website&utm_medium=city_page&utm_campaign=${city.slug}`,
    )
  }
})

test('english india pages are unique and do not say the product is only Tamil Nadu', () => {
  assert.match(roCopyEn.intro, /anywhere in India/)
  assert.doesNotMatch(roCopyEn.h1, /Tamil Nadu/)
  const blobs = INDIA_CITIES.map((city) => sentences(indiaCopyEn[city.slug]))
  for (let i = 0; i < blobs.length; i += 1) {
    assert.ok(blobs[i].length >= 12, INDIA_CITIES[i].slug)
    assert.match(indiaCopyEn[INDIA_CITIES[i].slug].h1, new RegExp(INDIA_CITIES[i].nameEn.replace(' ', '\\s')))
    const blob = JSON.stringify(indiaCopyEn[INDIA_CITIES[i].slug])
    for (const pattern of FORBIDDEN) assert.equal(pattern.test(blob), false, String(pattern))
    for (let j = 0; j < blobs.length; j += 1) {
      if (i === j) continue
      const ratio = blobs[i].filter((sentence) => !blobs[j].includes(sentence)).length / blobs[i].length
      assert.ok(ratio >= 0.4, `${INDIA_CITIES[i].slug} vs ${INDIA_CITIES[j].slug} ${ratio}`)
    }
  }
})

test('hindi pages exist only for the six named cities and use hreflang', () => {
  const hindi = indiaCitiesWithHindi()
  assert.deepEqual(hindi.map((city) => city.slug), ['mumbai', 'pune', 'delhi-ncr', 'ahmedabad', 'jaipur', 'lucknow'])
  for (const city of INDIA_CITIES) {
    const languages = cityHreflang(city)
    assert.equal(languages['en-IN'], cityPath(city.slug, 'en'))
    if (city.nameHi) {
      assert.equal(languages['hi-IN'], cityPath(city.slug, 'hi'))
      assert.ok(indiaCopyHi[city.slug as keyof typeof indiaCopyHi])
    } else {
      assert.equal(languages['hi-IN'], undefined)
    }
  }
  assert.match(INDIA_CHROME.hi.cta, /पहली जॉब/)
  assert.match(INDIA_CHROME.en.productNote, /4, 6, 8 or 12 months, or Custom/)
  assert.match(INDIA_CHROME.en.productNote, /owner taps send/)
})
