const APP_ORIGIN = 'https://app.leadbuddie.com'

/** The app stores `src`. utm_* stays on the link for the website. */
export function citySignupUrl(slug: string) {
  const params = new URLSearchParams({
    src: `city_${slug}`,
    utm_source: 'website',
    utm_medium: 'city_page',
    utm_campaign: slug,
  })
  return `${APP_ORIGIN}/?${params.toString()}`
}
