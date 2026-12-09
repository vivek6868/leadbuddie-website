import { citySignupUrl } from './city-url'

export { citySignupUrl }

export type RoCity = {
  slug: string
  nameEn: string
  nameTa: string
  /** Other city slugs to cross-link. A slug with no page yet is skipped. */
  nearby: readonly string[]
}

export const RO_CITIES = [
  {
    slug: 'coimbatore',
    nameEn: 'Coimbatore',
    nameTa: 'கோயம்பத்தூர்',
    nearby: ['tiruppur', 'erode', 'salem'],
  },
  {
    slug: 'chennai',
    nameEn: 'Chennai',
    nameTa: 'சென்னை',
    nearby: ['coimbatore', 'madurai', 'trichy', 'tiruppur'],
  },
  {
    slug: 'madurai',
    nameEn: 'Madurai',
    nameTa: 'மதுரை',
    nearby: ['trichy', 'salem'],
  },
  {
    slug: 'salem',
    nameEn: 'Salem',
    nameTa: 'சேலம்',
    nearby: ['erode', 'tiruppur', 'coimbatore', 'trichy'],
  },
  {
    slug: 'erode',
    nameEn: 'Erode',
    nameTa: 'ஈரோடு',
    nearby: ['tiruppur', 'coimbatore', 'salem'],
  },
  {
    slug: 'trichy',
    nameEn: 'Trichy',
    nameTa: 'திருச்சி',
    nearby: ['madurai', 'salem'],
  },
  {
    slug: 'tiruppur',
    nameEn: 'Tiruppur',
    nameTa: 'திருப்பூர்',
    nearby: ['coimbatore', 'erode', 'salem'],
  },
] as const satisfies readonly RoCity[]

export type RoCityEntry = (typeof RO_CITIES)[number]
export type RoCitySlug = RoCityEntry['slug']

const BY_SLUG = new Map<string, RoCityEntry>(RO_CITIES.map((city) => [city.slug, city]))

export function getRoCity(slug: string) {
  return BY_SLUG.get(slug)
}

export function cityPath(slug: string, lang: 'en' | 'ta' = 'en') {
  return lang === 'ta' ? `/ro/ta/${slug}` : `/ro/${slug}`
}

export function cityHreflang(slug: string): Record<string, string> {
  return {
    'en-IN': cityPath(slug, 'en'),
    'ta-IN': cityPath(slug, 'ta'),
    'x-default': cityPath(slug, 'en'),
  }
}

/** Nearby pages that already exist. Missing slugs are omitted so a link never 404s. */
export function linkedCities(city: RoCityEntry) {
  return city.nearby.flatMap((slug) => {
    const linked = getRoCity(slug)
    return linked ? [linked] : []
  })
}

export function cityHubLinks(lang: 'en' | 'ta') {
  return RO_CITIES.map((city) => ({
    href: cityPath(city.slug, lang),
    label: lang === 'ta' ? `${city.nameTa} RO சேவை மென்பொருள்` : `${city.nameEn} RO service software`,
  }))
}
