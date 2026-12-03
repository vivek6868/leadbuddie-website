'use client'

import { useEffect } from 'react'
import { track } from '@vercel/analytics'
import { anchorLabel, classifyAppCta, ctaLocation, pagePath, type CtaEventName, type CtaProps } from '@/lib/analytics/cta'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/**
 * Signup and login clicks on app.leadbuddie.com.
 * Vercel: track('signup_click' | 'login_click', { location, page })
 * GA4:    gtag('event', 'signup_click' | 'login_click', { location, page })
 *
 * The Google Ads conversion for the same links is sent from the inline handler
 * in app/layout.tsx. This listener does not cancel the click, so cmd/ctrl-click
 * and middle-click still open a new tab. Plain clicks are not delayed here.
 */
export function CtaTracker() {
  useEffect(() => {
    ensureVercelQueue()

    const onPointer = (event: MouseEvent) => {
      if (!isTrackableClick(event)) return
      const anchor = linkFromEvent(event)
      if (!anchor) return

      const name = classifyAppCta(anchor.href, anchorLabel(anchor), anchor.getAttribute('data-cta'))
      if (!name) return

      const props: CtaProps = {
        location: ctaLocation(anchor),
        page: pagePath(window.location.pathname),
      }
      fireGa4(name, props)
      ensureVercelQueue()
      track(name, props)
    }

    document.addEventListener('click', onPointer, true)
    document.addEventListener('auxclick', onPointer, true)
    return () => {
      document.removeEventListener('click', onPointer, true)
      document.removeEventListener('auxclick', onPointer, true)
    }
  }, [])

  return null
}

function isTrackableClick(event: MouseEvent): boolean {
  if (event.type === 'auxclick') return event.button === 1
  if (event.type === 'click') return event.button === 0
  return false
}

function linkFromEvent(event: MouseEvent): HTMLAnchorElement | null {
  const target = event.target
  if (!(target instanceof Element)) return null
  const anchor = target.closest('a[href]')
  return anchor instanceof HTMLAnchorElement ? anchor : null
}

function fireGa4(name: CtaEventName, props: CtaProps) {
  if (typeof window.gtag !== 'function') return
  window.gtag('event', name, {
    location: props.location,
    page: props.page,
    transport_type: 'beacon',
  })
}

/** Queue custom events if the Web Analytics script has not installed window.va yet. */
function ensureVercelQueue() {
  if (window.va) return
  window.vaq = window.vaq || []
  window.va = (event, properties) => {
    window.vaq = window.vaq || []
    window.vaq.push([event, properties])
  }
}
