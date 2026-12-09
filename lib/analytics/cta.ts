/** Click names sent to Vercel Web Analytics and GA4. */
export type CtaEventName = 'signup_click' | 'login_click' | 'whatsapp_click'

export type CtaProps = {
  /** Where on the page the link sits, such as `navbar` or `footer`. */
  location: string
  /** Pathname of the marketing page the click happened on. */
  page: string
}

const APP_HOST = 'app.leadbuddie.com'
const LOCATION_MAX = 48
const PAGE_MAX = 128

const LOGIN_INTENT = new Set(['login', 'log-in', 'signin', 'sign-in'])
const SIGNUP_INTENT = new Set(['signup', 'sign-up', 'register', 'trial', 'get-started'])
const LOGIN_QUERY_KEYS = ['mode', 'screen', 'view', 'tab', 'action', 'auth']

/**
 * Links to the app are signup clicks unless the URL or the visible label is a login link.
 * `data-cta="login"` or `data-cta="signup"` on the anchor wins over the URL and the label.
 * Returns null for anything that is not an app.leadbuddie.com link.
 */
export function classifyAppCta(href: string, label: string, intent?: string | null): CtaEventName | null {
  let url: URL
  try {
    url = new URL(href)
  } catch {
    return null
  }
  if (!isAppHost(url.hostname)) return null
  if (isStaticAsset(url.pathname)) return null

  const marked = normalizeIntent(intent)
  if (marked && LOGIN_INTENT.has(marked)) return 'login_click'
  if (marked && SIGNUP_INTENT.has(marked)) return 'signup_click'
  if (isLoginUrl(url) || isLoginLabel(label)) return 'login_click'
  return 'signup_click'
}

/**
 * App links stay signup or login clicks.
 * `data-cta="whatsapp"` is the matching event for a WhatsApp lead click,
 * including the AMC recovery-plan button. Unmarked wa.me links stay quiet.
 */
export function classifyTrackedCta(href: string, label: string, intent?: string | null): CtaEventName | null {
  if (normalizeIntent(intent) === 'whatsapp') return 'whatsapp_click'
  return classifyAppCta(href, label, intent)
}

function isAppHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^www\./, '')
  return host === APP_HOST
}

/** Visible label, then aria-label / title for icon-only links. */
export function anchorLabel(anchor: {
  innerText?: string
  textContent: string | null
  getAttribute(name: string): string | null
}): string {
  const visible = (anchor.innerText || anchor.textContent || '').replace(/\s+/g, ' ').trim()
  if (visible) return visible
  return (anchor.getAttribute('aria-label') || anchor.getAttribute('title') || '').replace(/\s+/g, ' ').trim()
}

/**
 * Placement sent as the `location` property.
 * Explicit `data-cta-location` on the link or an ancestor wins. Otherwise the
 * landmark (`navbar`, `mobile_nav`, `footer`), the section id, `hero` for the
 * first section in `<main>`, or a slug of that section's heading.
 */
export function ctaLocation(anchor: HTMLElement): string {
  const explicit = anchor.closest('[data-cta-location]')?.getAttribute('data-cta-location')
  const explicitLocation = explicit ? cleanToken(explicit) : ''
  if (explicitLocation) return explicitLocation

  if (anchor.closest('#mobile-navigation')) return 'mobile_nav'
  if (anchor.closest('nav, header')) return 'navbar'
  if (anchor.closest('footer')) return 'footer'

  const section = anchor.closest('section')
  if (section?.id) {
    const id = cleanToken(section.id)
    if (id) return id
  }

  const main = anchor.closest('main')
  const firstSection = main?.querySelector('section')
  if (firstSection && section && firstSection === section) return 'hero'

  const heading = section?.querySelector('h1, h2')?.textContent
  const headingLocation = heading ? cleanToken(heading) : ''
  if (headingLocation) return headingLocation

  return 'content'
}

export function pagePath(pathname: string): string {
  if (!pathname) return '/'
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`
  return path.slice(0, PAGE_MAX)
}

function isLoginUrl(url: URL): boolean {
  let path = url.pathname
  try {
    path = decodeURIComponent(url.pathname)
  } catch {
    path = url.pathname
  }
  if (/(?:^|\/)(login|log-in|signin|sign-in)(?:\/|$)/i.test(path)) return true

  for (const key of LOGIN_QUERY_KEYS) {
    const value = normalizeIntent(url.searchParams.get(key))
    if (value && LOGIN_INTENT.has(value)) return true
  }

  const hash = url.hash.replace(/^#/, '').toLowerCase()
  return LOGIN_INTENT.has(hash)
}

function isLoginLabel(label: string): boolean {
  const text = label.replace(/\s+/g, ' ').trim().toLowerCase()
  if (!text) return false
  // A trial/signup label on a generic app URL stays a signup click.
  // The URL check runs first, so /login is still login even with other wording.
  if (/^(sign\s*up|start|get started|try|trial)\b/.test(text)) return false
  return /^(log\s*in|sign\s*in|login|signin)\b/.test(text)
}

function isStaticAsset(pathname: string): boolean {
  return /\.(?:js|mjs|css|map|png|jpe?g|gif|svg|webp|ico|woff2?|txt|xml|csv|xlsx)(?:$)/i.test(pathname)
}

function normalizeIntent(value: string | null | undefined): string {
  return (value || '').trim().toLowerCase().replace(/[\s_]+/g, '-')
}

function cleanToken(value: string): string {
  const token = value
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return token.slice(0, LOCATION_MAX).replace(/-+$/g, '')
}
