const APP_ORIGIN = 'https://app.leadbuddie.com'

/**
 * Signup link for a city page.
 * The app stores `src` only. utm_* stays on the link for website analytics.
 */
export function citySignupUrl(slug: string) {
  const params = new URLSearchParams({
    src: `city_${slug}`,
    utm_source: 'website',
    utm_medium: 'city_page',
    utm_campaign: slug,
  })
  return `${APP_ORIGIN}/?${params.toString()}`
}
