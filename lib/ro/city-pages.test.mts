import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { CITY_CHROME } from './city-chrome.ts'
import { cityCopyEn } from './city-copy-en.ts'
import { cityCopyTa } from './city-copy-ta.ts'
import { CITY_SAMPLES } from './city-samples.ts'
import { RO_CITIES, cityHreflang, cityPath, linkedCities } from './cities.ts'
import { citySignupUrl } from './city-url.ts'

const FORBIDDEN = [
  /₹\s?1,499/,
  /₹\s?2,499/,
  /₹\s?4,999/,
  /₹1499/,
  /₹2499/,
  /₹4999/,
  /forever/i,
  /30-day free trial/i,
  /30 day free trial/i,
  /\/signup\b/,
  /nobody at LeadBuddie can see/i,
  /\bGST\b/,
  /\binventory\b/i,
  /upload your/i,
  /\bautomatic(?:ally)?\b/i,
  /\bautomates?\b/i,
  /on their own/i,
  /தானாக/,
  /3-month/i,
  /3 months/i,
]

const SOURCE_FILES = [
  'lib/ro/city-copy-en.ts',
  'lib/ro/city-copy-ta.ts',
  'lib/ro/city-chrome.ts',
  'lib/ro/city-samples.ts',
  'components/ro/RoCityLanding.tsx',
  'app/ro/[city]/page.tsx',
  'app/ro/ta/[city]/page.tsx',
]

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

function uniqueRatio(left: string[], right: string[]) {
  const other = new Set(right)
  return left.filter((sentence) => !other.has(sentence)).length / left.length
}

test('city signup links are attributed and never point at /signup', () => {
  for (const city of RO_CITIES) {
    const href = citySignupUrl(city.slug)
    assert.equal(
      href,
      `https://app.leadbuddie.com/?src=city_${city.slug}&utm_source=website&utm_medium=city_page&utm_campaign=${city.slug}`,
    )
    assert.match(href, new RegExp(`[?&]src=city_${city.slug}(?:&|$)`))
    assert.equal(href.includes('/signup'), false)
    assert.deepEqual(cityHreflang(city.slug), {
      'en-IN': `/ro/${city.slug}`,
      'ta-IN': `/ro/ta/${city.slug}`,
      'x-default': `/ro/${city.slug}`,
    })
    assert.equal(cityPath(city.slug, 'en'), `/ro/${city.slug}`)
    assert.equal(cityPath(city.slug, 'ta'), `/ro/ta/${city.slug}`)
  }
})

test('city pages use the public prices and the required calls to action', () => {
  assert.equal(
    CITY_CHROME.en.priceLine,
    'Starts from ₹999. Starter ₹999, Growth ₹1,999, Scale ₹3,999/month. Every new signup gets 1 month of Growth free.',
  )
  assert.equal(CITY_CHROME.en.cta, 'Sign up free and add your first job')
  assert.equal(CITY_CHROME.ta.cta, 'இலவசமாகப் பதிவு செய்து முதல் வேலையைச் சேருங்கள்')
  assert.match(CITY_CHROME.ta.priceLine, /₹999/)
  assert.match(CITY_CHROME.ta.priceLine, /₹1,999/)
  assert.match(CITY_CHROME.ta.priceLine, /₹3,999\/month/)
  assert.match(CITY_CHROME.ta.priceLine, /Growth திட்டம் 1 மாதம் இலவசம்/)
  assert.match(CITY_CHROME.en.excelNote, /every paid plan/i)
  assert.match(CITY_CHROME.en.productNote, /Service Due/)
  assert.match(CITY_CHROME.en.productNote, /AMC Renewals/)
  assert.match(CITY_CHROME.en.productNote, /Cover from/)
  assert.match(CITY_CHROME.en.productNote, /Cover to/)
  assert.match(CITY_CHROME.en.productNote, /4, 6, 8 or 12 months, or Custom/)
  assert.match(CITY_CHROME.en.whatsappBody, /opens pre-filled/)
  assert.match(CITY_CHROME.en.whatsappBody, /owner taps send/)
  assert.match(CITY_CHROME.ta.whatsappBody, /தட்டுவார்/)
  assert.match(CITY_CHROME.ta.excelNote, /பணம் கட்டுற எல்லா பிளான்லயும்/)
  assert.doesNotMatch(CITY_CHROME.en.excelNote, /upload your/i)
})

test('every city page has its own metadata, FAQ, samples and local name', () => {
  const titles = new Set<string>()
  for (const city of RO_CITIES) {
    const en = cityCopyEn[city.slug]
    const ta = cityCopyTa[city.slug]
    assert.ok(en, city.slug)
    assert.ok(ta, city.slug)
    assert.equal(titles.has(en.title), false, en.title)
    assert.equal(titles.has(ta.title), false, ta.title)
    titles.add(en.title)
    titles.add(ta.title)
    assert.match(en.h1, new RegExp(city.nameEn))
    assert.match(en.title, new RegExp(city.nameEn))
    assert.match(en.description, new RegExp(city.nameEn))
    assert.match(ta.h1, new RegExp(city.nameTa))
    assert.match(ta.description, /₹999/)
    assert.ok(en.faq.length >= 4, `${city.slug} faq`)
    assert.equal(en.faq.length, ta.faq.length)
    assert.ok(CITY_SAMPLES[city.slug]?.length >= 3, `${city.slug} samples`)
    assert.ok(en.localParagraphs.length >= 3)
    assert.ok(ta.localParagraphs.length >= 3)
    for (const linked of linkedCities(city)) {
      assert.notEqual(linked.slug, city.slug)
    }
  }
})

test('city copy does not repeat itself across cities', () => {
  const english = RO_CITIES.map((city) => sentences(cityCopyEn[city.slug]))
  const tamil = RO_CITIES.map((city) => sentences(cityCopyTa[city.slug]))
  for (const group of [english, tamil]) {
    for (let i = 0; i < group.length; i += 1) {
      assert.ok(group[i].length >= 12, `city ${RO_CITIES[i].slug} is too thin (${group[i].length} sentences)`)
      for (let j = 0; j < group.length; j += 1) {
        if (i === j) continue
        const ratio = uniqueRatio(group[i], group[j])
        assert.ok(
          ratio >= 0.4,
          `${RO_CITIES[i].slug} vs ${RO_CITIES[j].slug} unique ratio ${ratio.toFixed(2)}`,
        )
      }
    }
  }
})

test('city source does not claim retired prices or banned phrases', () => {
  for (const file of SOURCE_FILES) {
    const source = readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8')
    for (const pattern of FORBIDDEN) {
      assert.equal(pattern.test(source), false, `${file} matches ${pattern}`)
    }
  }
  const blob = JSON.stringify({ en: cityCopyEn, ta: cityCopyTa, chrome: CITY_CHROME })
  for (const pattern of FORBIDDEN) {
    assert.equal(pattern.test(blob), false, `copy matches ${pattern}`)
  }
})

test('tamil city copy is not a leftover english page', () => {
  for (const city of RO_CITIES) {
    const en = cityCopyEn[city.slug]
    const ta = cityCopyTa[city.slug]
    assert.notEqual(en.h1, ta.h1)
    assert.notEqual(en.lede, ta.lede)
    assert.notEqual(en.faq[0].question, ta.faq[0].question)
  }
})
