import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/seo'

export const RO_OG_IMAGE = {
  url: '/images/og/home.jpg',
  width: 1200,
  height: 630,
  alt: 'LeadBuddie for RO service businesses',
} as const

export const RO_ENGINEER_IMAGE = {
  url: '/images/ro/engineer-using-app.webp',
  width: 1672,
  height: 941,
  alt: 'Sample image of a uniformed RO engineer giving a thumbs up and showing a Job Complete screen, with a smiling customer beside an RO purifier',
} as const

export function roMetadata(opts: {
  title: string
  description: string
  path: string
  keywords?: string
  locale?: 'en_IN' | 'hi_IN' | 'ta_IN'
  languages?: Record<string, string>
  image?: { url: string; width: number; height: number; alt: string }
  /** Guides stay articles. City and product pages are websites. */
  pageType?: 'website' | 'article'
}): Metadata {
  const image = opts.image ?? RO_OG_IMAGE
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: {
      canonical: opts.path,
      languages: opts.languages
        ? Object.fromEntries(
            Object.entries(opts.languages).map(([code, href]) => [
              code,
              href.startsWith('http') ? href : `${SITE_URL}${href}`,
            ]),
          )
        : undefined,
    },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: `${SITE_URL}${opts.path}`,
      type:
        opts.pageType ??
        (['/ro', '/ro/hi', '/ro/ta', '/ro/pricing'].includes(opts.path) ? 'website' : 'article'),
      locale: opts.locale ?? 'en_IN',
      siteName: 'LeadBuddie',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
      images: [image.url],
    },
  }
}
