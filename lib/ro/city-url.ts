const APP_ORIGIN = 'https://app.leadbuddie.com'

/** Signup link for a city page. Campaign is the city slug, so signups can be attributed. */
export function citySignupUrl(slug: string) {
  return `${APP_ORIGIN}?utm_source=website&utm_medium=city_page&utm_campaign=${encodeURIComponent(slug)}`
}
