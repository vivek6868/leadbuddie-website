import { RO_CITIES, cityPath as tnCityPath, getRoCity } from './cities'
import { cityDirectory, INDIA_CITIES, cityPath as indiaCityPath, getIndiaCity, indiaCitiesWithHindi } from './india-cities'

/** English `/ro/[city]` params. Tamil Nadu slugs and India slugs do not overlap. */
export function englishCityParams() {
  const seen = new Set<string>()
  const params: { city: string }[] = []
  for (const city of [...RO_CITIES, ...INDIA_CITIES]) {
    if (seen.has(city.slug)) continue
    seen.add(city.slug)
    params.push({ city: city.slug })
  }
  return params
}

export function resolveEnglishCity(slug: string) {
  const tn = getRoCity(slug)
  if (tn) return { kind: 'tn' as const, city: tn }
  const india = getIndiaCity(slug)
  if (india) return { kind: 'india' as const, city: india }
  return null
}

export function tamilCityParams() {
  return RO_CITIES.map((city) => ({ city: city.slug }))
}

export function hindiCityParams() {
  return indiaCitiesWithHindi().map((city) => ({ city: city.slug }))
}

/** Every path that actually has a city page, with duplicates removed. */
export function publishedCityPaths() {
  const paths = new Set<string>()
  for (const city of RO_CITIES) {
    paths.add(tnCityPath(city.slug, 'en'))
    paths.add(tnCityPath(city.slug, 'ta'))
  }
  for (const city of INDIA_CITIES) {
    paths.add(indiaCityPath(city.slug, 'en'))
    if (city.nameHi) paths.add(indiaCityPath(city.slug, 'hi'))
  }
  return paths
}

export function directoryLinksResolve() {
  const paths = publishedCityPaths()
  const missing: string[] = []
  for (const lang of ['en', 'hi', 'ta'] as const) {
    for (const group of cityDirectory(lang)) {
      for (const link of group.links) {
        if (!paths.has(link.href)) missing.push(`${lang} ${link.href}`)
      }
    }
  }
  return missing
}
