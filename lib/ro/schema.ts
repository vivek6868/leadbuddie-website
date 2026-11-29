import { SITE_URL } from '@/lib/seo'
import { RO_PRICING_PATH, SUPPORT_EMAIL } from '@/lib/ro/paths'
import { formatRoPrice, RO_INTRO_MONTHS, RO_PLAN_LIST } from '@/lib/ro/pricing'
import type { RoFaq } from '@/lib/ro/types'

export function roPriceOffers(url: string) {
  return RO_PLAN_LIST.flatMap((plan) =>
    (['monthly', 'yearly'] as const).map((cycle) => {
      const price = (plan.offer ?? plan.standard)[cycle]
      const unit = cycle === 'monthly' ? 'month' : 'year'
      const introductoryPeriod = cycle === 'monthly' ? `first ${RO_INTRO_MONTHS} paid months` : 'first year paid upfront'

      return {
        '@type': 'Offer',
        name: `${plan.name} ${cycle} plan`,
        price: String(price),
        priceCurrency: 'INR',
        url,
        availability: 'https://schema.org/InStock',
        description: plan.offer
          ? `${formatRoPrice(price)} per ${unit} for the ${introductoryPeriod} for eligible customers, then ${formatRoPrice(plan.standard[cycle])} per ${unit}.`
          : `${formatRoPrice(price)} per ${unit}.`,
      }
    }),
  )
}

const FEATURES = [
  'Customer database and Excel import',
  'RO purifier and installation records',
  'Service schedules and upcoming dues',
  'Customer service requests',
  'Engineer assignment and digital job cards',
  'LeadBuddie Engineer app: assigned jobs, digital job cards and job completion on the engineer’s phone',
  'Job completion, service history and payment tracking',
  'AMC tracking and renewals',
  'Works manually without WhatsApp: customers, service due, booking, engineer assignment, job cards, payments and AMC renewals',
  'Optional WhatsApp for automated reminders, follow-ups and more',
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
}) {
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
    image: `${SITE_URL}/images/brand/water-operations-hero-v1.png`,
    featureList: FEATURES,
    audience: {
      '@type': 'BusinessAudience',
      audienceType: 'Indian residential RO dealers, installers, service centres and AMC businesses',
      geographicArea: { '@type': 'Country', name: 'India' },
    },
    offers: roPriceOffers(`${SITE_URL}${RO_PRICING_PATH}`),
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
    image: `${SITE_URL}/images/brand/water-operations-hero-v1.png`,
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
