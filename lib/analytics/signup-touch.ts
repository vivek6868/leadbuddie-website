import { classifyAppCta, ctaLocation, anchorLabel } from './cta'

const KEY = 'lb_site_touch_v1'
const fields = ['src', 'ref', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
  'utm_id', 'utm_source_platform', 'utm_creative_format', 'utm_marketing_tactic'] as const

export function cleanTouch(raw: unknown): Record<string,string> {
  const touch: Record<string,string> = {}
  if (!raw || typeof raw !== 'object') return touch
  const values = raw as Record<string,unknown>
  for (const key of fields) {
    const value = values[key]
    if (typeof value !== 'string') continue
    const token = value.trim().replace(/[^a-zA-Z0-9 ._~:+/-]/g, '').trim().slice(0,64)
    if (token) touch[key] = token
  }
  if (typeof values.referrer_host === 'string' && /^[a-z0-9.-]{1,253}$/i.test(values.referrer_host)) {
    touch.referrer_host = values.referrer_host.toLowerCase()
  }
  return touch
}

export function landingTouch(): Record<string,string> {
  try {
    const stored = cleanTouch(JSON.parse(sessionStorage.getItem(KEY) || 'null'))
    if (Object.keys(stored).length) return stored
  } catch { /* Storage is optional in private browsers. */ }
  const touch = cleanTouch(Object.fromEntries(new URLSearchParams(location.search)))
  delete touch.referrer_host
  try {
    const from = new URL(document.referrer)
    if (/^https?:$/.test(from.protocol) && from.hostname !== location.hostname) touch.referrer_host = from.hostname
  } catch { /* Direct visit */ }
  try { sessionStorage.setItem(KEY, JSON.stringify(touch)) } catch { /* Use current page only. */ }
  return touch
}

export function attributedUrl(href: string, page: string, section: string, touch: Record<string,string>) {
  if (!classifyAppCta(href, '')) return href
  const url = new URL(href)
  if (!['https:', 'http:'].includes(url.protocol)) return href
  const slug = page.replace(/^\/+|\/+$/g, '').replace(/[^a-zA-Z0-9]+/g, '_')
  const fallback = [slug, section].filter(Boolean).join('_') || 'website'
  const params = cleanTouch({ ...touch, src: touch.src || url.searchParams.get('src') || fallback })
  for (const [key,value] of Object.entries(params)) url.searchParams.set(key,value)
  return url.href
}

export function observeAppLinks() {
  const touch = landingTouch()
  function update(anchor: HTMLAnchorElement) {
    if (!classifyAppCta(anchor.href, anchorLabel(anchor))) return
    const next = attributedUrl(anchor.href, location.pathname, ctaLocation(anchor), touch)
    if (next !== anchor.href) anchor.href = next
  }
  function scan(node: Node) {
    if (!(node instanceof Element)) return
    if (node instanceof HTMLAnchorElement) update(node)
    else node.querySelectorAll<HTMLAnchorElement>('a[href*="app.leadbuddie.com"]').forEach(update)
  }
  scan(document.body)
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') scan(record.target)
      else record.addedNodes.forEach(scan)
    }
  })
  observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] })
  return () => observer.disconnect()
}
