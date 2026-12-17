'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

function langFor(pathname: string) {
  if (pathname === '/uae') return 'en-AE'
  if (pathname === '/ro/ta' || pathname.startsWith('/ro/ta/')) return 'ta'
  if (pathname === '/ro/hi' || pathname.startsWith('/ro/hi/')) return 'hi'
  if (/^\/blog\/[^/]+-hindi$/.test(pathname)) return 'hi'
  if (/^\/blog\/[^/]+-tamil$/.test(pathname)) return 'ta'
  return 'en-IN'
}

/** Keeps <html lang> correct after client-side navigation between locales. */
export function DocumentLang() {
  const pathname = usePathname()
  useEffect(() => {
    document.documentElement.lang = langFor(pathname)
  }, [pathname])
  return null
}
