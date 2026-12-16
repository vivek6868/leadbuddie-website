import { SITE_URL } from '@/lib/seo'
import { RO_PRICING_PATH, SUPPORT_EMAIL } from '@/lib/ro/paths'
import { formatRoPrice, RO_PLAN_LIST } from '@/lib/ro/pricing'
import { MINI_MONTHLY } from '@/lib/ro/mini-plan'
import type { RoFaq } from '@/lib/ro/types'

export function roPriceOffers(url: string, includeMini = true) {
  const plans = includeMini ? [{ name: 'Mini', monthly: MINI_MONTHLY }, ...RO_PLAN_LIST] : RO_PLAN_LIST
  return plans.map((plan) => ({
    '@type': 'Offer',
    name: `${plan.name} monthly plan`,
    price: String(plan.monthly),
    priceCurrency: 'INR',
    url,
    availability: 'https://schema.org/InStock',
    description: `${formatRoPrice(plan.monthly)} per month.`,
  }))
}

/** Labels and reminder behaviour confirmed for city pages. /ro keeps FEATURES. */
const CITY_FEATURES = [
  'Customer database and Excel import',
  'RO purifier and installation records',
  'Service Due list with a service interval of 4, 6, 8 or 12 months, or Custom',
  'Customer service requests',
  'Engineer assignment and digital job cards',
  'LeadBuddie Engineer app: assigned jobs, digital job cards and job completion on the engineer’s phone',
  'Job completion, service history and payment tracking',
  'AMC Renewals list with Cover from and Cover to',
  'Works manually without WhatsApp: customers, Service Due, booking, engineer assignment, job cards, payments and AMC Renewals',
  'WhatsApp reminders open pre-filled and the owner taps send',
]

const FEATURES = [
  'Customer database (Excel import on every plan)',
  'RO purifier and installation records',
  'Service Due list, with a service interval of 4, 6, 8 or 12 months, or Custom',
  'Customer service requests',
  'Engineer assignment and digital job cards',
  'LeadBuddie Engineer app: assigned jobs, digital job cards and job completion on the engineer’s phone',
  'Job completion, service history and payment tracking',
  'AMC Renewals list with Cover from and Cover to',
  'Works manually without WhatsApp: customers, the Service Due list, booking, engineer assignment, job cards, payments and the AMC Renewals list',
  'WhatsApp reminders open pre-filled and the owner taps send',
]

/**
 * SoftwareApplication for LeadBuddie RO only.
 * No AggregateRating, Review, or usage counts — none are approved.
 * Prices are the RO offer, not the shared pricing page.
 */
export function leadbuddieRoSoftwareSchema(opts: {
  path: string
  name: string
  description: string
  inLanguage: 'en-IN' | 'hi-IN' | 'ta-IN'
  /** Set on a city page. The national product pages stay country-level. */
  city?: string
  /** Tamil Nadu city pages pass Tamil Nadu. Other city pages stay in India. */
  region?: string
}) {
  const place = opts.city
    ? {
        '@type': 'City',
        name: opts.city,
        containedInPlace:
          opts.region === 'Tamil Nadu'
            ? { '@type': 'AdministrativeArea', name: 'Tamil Nadu' }
            : { '@type': 'Country', name: 'India' },
      }
    : null
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: opts.name,
    alternateName: 'LeadBuddie RO',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'RO service and AMC management',
    operatingSystem: 'Web',
    url: `${SITE_URL}${opts.path}`,
    inLanguage: opts.inLanguage,
    description: opts.description,
    image: opts.path === '/ro' ? `${SITE_URL}/images/ro/ro-service-journey.webp` : `${SITE_URL}/images/og/home.jpg`,
    featureList: opts.path === '/ro' || opts.path === RO_PRICING_PATH
      ? [
          ...FEATURES.slice(0, -1),
          'Manual service and AMC reminders on Starter and Growth',
          'Automatic service and AMC reminders with Scale Autopilot and connected WhatsApp',
          'GST invoices and quotations on Starter, Growth and Scale',
        ]
      : opts.city ? CITY_FEATURES : FEATURES,
    audience: {
      '@type': 'BusinessAudience',
      audienceType: opts.city
        ? `RO dealers, installers, service centres and AMC businesses in ${opts.city}`
        : 'Indian residential RO dealers, installers, service centres and AMC businesses',
      geographicArea: place ?? { '@type': 'Country', name: 'India' },
    },
    ...(place ? { areaServed: place } : {}),
    offers: roPriceOffers(`${SITE_URL}${RO_PRICING_PATH}`, ['/ro', '/ro/ta', '/ro/hi', RO_PRICING_PATH].includes(opts.path)),
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

export function roArticleSchema(opts: {
  path: string
  title: string
  description: string
  date: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    inLanguage: 'en-IN',
    datePublished: opts.date,
    dateModified: opts.date,
    image: `${SITE_URL}/images/og/home.jpg`,
    mainEntityOfPage: `${SITE_URL}${opts.path}`,
    author: {
      '@type': 'Organization',
      name: 'LeadBuddie',
      url: SITE_URL,
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
    about: {
      '@type': 'SoftwareApplication',
      name: 'LeadBuddie RO',
      url: `${SITE_URL}/ro`,
    },
  }
}

export function roFaqSchema(items: RoFaq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

export function roBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export const RO_SUPPORT_NOTE = `Support: ${SUPPORT_EMAIL}`
