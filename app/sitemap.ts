import { MetadataRoute } from 'next'
import { blogLanguageAlternates, getAllPosts, getCategories, categoryPath } from '@/lib/blog'
import { RO_CITIES, cityPath as tnCityPath } from '@/lib/ro/cities'
import { INDIA_CITIES, cityHreflang, cityPath as indiaCityPath } from '@/lib/ro/india-cities'
import {
  RO_AMC_TEMPLATE_PATH,
  AMC_SOFTWARE_HREFLANG,
  RO_AMC_SOFTWARE_PATH,
  RO_AMC_SOFTWARE_TA_PATH,
  RO_REMINDER_APP_PATH,
  RO_EXCEL_ALTERNATIVE_PATH,
  SHOP_GUIDES_UPDATED,
  RO_HI_PATH,
  RO_PATH,
  RO_TA_PATH,
  RO_VS_AMCFLOW_PATH,
  RO_VS_SERVEWELL_PATH,
  RO_VS_VYAPAR_PATH,
  RO_WATER_SOFTWARE_PATH,
  RO_WATER_SOFTWARE_TA_PATH,
  WATER_SOFTWARE_HREFLANG,
} from '@/lib/ro/paths'
import { SITE_URL } from '@/lib/seo'

const CONTENT_UPDATED = new Date('2026-12-03T00:00:00.000Z')
const CITY_UPDATED = new Date('2026-12-08T00:00:00.000Z')
const PRIOR_CONTENT = new Date('2026-11-29T00:00:00.000Z')
const CALCULATOR_UPDATED = new Date('2026-12-07T00:00:00.000Z')

const RO_LANGUAGES = {
  'en-IN': `${SITE_URL}${RO_PATH}`,
  'ta-IN': `${SITE_URL}${RO_TA_PATH}`,
  'hi-IN': `${SITE_URL}${RO_HI_PATH}`,
  'x-default': `${SITE_URL}${RO_PATH}`,
}

const SEO_UPDATED = new Date('2026-12-07T00:00:00.000Z')

function withLanguages(
  path: string,
  priority: number,
  languages: Record<string, string>,
): MetadataRoute.Sitemap[number] {
  return {
    ...entry(path, priority, 'monthly', SEO_UPDATED),
    alternates: {
      languages: Object.fromEntries(
        Object.entries(languages).map(([code, href]) => [code, href.startsWith('http') ? href : `${SITE_URL}${href}`]),
      ),
    },
  }
}

function entry(
  path: string,
  priority: number,
  changeFrequency: 'weekly' | 'monthly' | 'yearly',
  lastModified: Date = CONTENT_UPDATED,
): MetadataRoute.Sitemap[number] {
  return {
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const blogPosts = getAllPosts()
  const blogEntries: MetadataRoute.Sitemap = [
    entry('/blog', 0.9, 'weekly'),
    ...getCategories().map((category) => entry(categoryPath(category), 0.75, 'weekly')),
    ...blogPosts.map((post) => {
      const languages = blogLanguageAlternates(post.slug)
      return {
        url: `${SITE_URL}/blog/${post.slug}`,
        lastModified: new Date(post.dateModified ?? post.date),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
        ...(languages
          ? {
              alternates: {
                languages: Object.fromEntries(
                  Object.entries(languages).map(([code, href]) => [code, `${SITE_URL}${href}`]),
                ),
              },
            }
          : {}),
      }
    }),
  ]

  const roLanguages = { alternates: { languages: RO_LANGUAGES } }

  return [
    entry('/', 1, 'monthly'),
    entry('/features', 0.9, 'monthly', PRIOR_CONTENT),
    entry('/ai-employee', 0.95, 'monthly', PRIOR_CONTENT),
    entry('/whatsapp-voice-ai', 0.9, 'monthly', new Date('2026-09-17T00:00:00.000Z')),
    { ...entry('/ro', 0.95, 'weekly'), ...roLanguages },
    entry('/ro/pricing', 0.9, 'weekly'),
    { ...entry('/ro/hi', 0.9, 'weekly'), ...roLanguages },
    { ...entry('/ro/ta', 0.9, 'weekly'), ...roLanguages },
    entry(RO_REMINDER_APP_PATH, 0.85, 'monthly', new Date(SHOP_GUIDES_UPDATED)),
    entry(RO_EXCEL_ALTERNATIVE_PATH, 0.85, 'monthly', new Date(SHOP_GUIDES_UPDATED)),
    entry('/ro/amc-renewal-tracking', 0.85, 'monthly'),
    entry('/ro/service-due-reminders', 0.85, 'monthly'),
    entry(RO_AMC_TEMPLATE_PATH, 0.8, 'monthly', new Date('2026-12-18T00:00:00Z')),
    entry('/ro/excel-customers', 0.85, 'monthly'),
    ...RO_CITIES.flatMap((city) => {
      const languages = {
        'en-IN': `${SITE_URL}${tnCityPath(city.slug, 'en')}`,
        'ta-IN': `${SITE_URL}${tnCityPath(city.slug, 'ta')}`,
        'x-default': `${SITE_URL}${tnCityPath(city.slug, 'en')}`,
      }
      const alternates = { alternates: { languages } }
      return [
        { ...entry(tnCityPath(city.slug, 'en'), 0.8, 'monthly' as const, CITY_UPDATED), ...alternates },
        { ...entry(tnCityPath(city.slug, 'ta'), 0.8, 'monthly' as const, CITY_UPDATED), ...alternates },
      ]
    }),
    ...INDIA_CITIES.flatMap((city) => {
      const languages = Object.fromEntries(
        Object.entries(cityHreflang(city)).map(([code, href]) => [code, `${SITE_URL}${href}`]),
      )
      const alternates = { alternates: { languages } }
      const pages = [{ ...entry(indiaCityPath(city.slug, 'en'), 0.8, 'monthly' as const, CITY_UPDATED), ...alternates }]
      if (city.nameHi) pages.push({ ...entry(indiaCityPath(city.slug, 'hi'), 0.8, 'monthly' as const, CITY_UPDATED), ...alternates })
      return pages
    }),
    withLanguages(RO_AMC_SOFTWARE_PATH, 0.9, AMC_SOFTWARE_HREFLANG),
    withLanguages(RO_AMC_SOFTWARE_TA_PATH, 0.85, AMC_SOFTWARE_HREFLANG),
    withLanguages(RO_WATER_SOFTWARE_PATH, 0.9, WATER_SOFTWARE_HREFLANG),
    withLanguages(RO_WATER_SOFTWARE_TA_PATH, 0.85, WATER_SOFTWARE_HREFLANG),
    entry(RO_VS_SERVEWELL_PATH, 0.8, 'monthly', SEO_UPDATED),
    entry(RO_VS_AMCFLOW_PATH, 0.8, 'monthly', SEO_UPDATED),
    entry(RO_VS_VYAPAR_PATH, 0.8, 'monthly', SEO_UPDATED),
    entry('/travel-agencies', 0.9, 'monthly', PRIOR_CONTENT),
    entry('/retail-businesses', 0.9, 'monthly', PRIOR_CONTENT),
    entry('/amc-revenue-calculator', 0.85, 'monthly', CALCULATOR_UPDATED),
    entry('/case-study', 0.8, 'monthly', PRIOR_CONTENT),
    entry('/product', 0.8, 'monthly', PRIOR_CONTENT),
    entry('/pricing', 0.9, 'monthly'),
    entry('/demo', 0.85, 'monthly', PRIOR_CONTENT),
    entry('/resources', 0.7, 'weekly', PRIOR_CONTENT),
    entry('/about', 0.8, 'monthly', PRIOR_CONTENT),
    entry('/contact', 0.8, 'monthly', PRIOR_CONTENT),
    entry('/how-it-works', 0.8, 'monthly', PRIOR_CONTENT),
    entry('/privacy-policy', 0.5, 'yearly', PRIOR_CONTENT),
    entry('/terms', 0.5, 'yearly'),
    entry('/refund-policy', 0.5, 'yearly'),
    entry('/shipping-policy', 0.5, 'yearly', PRIOR_CONTENT),
    entry('/data-deletion-instructions', 0.5, 'yearly', PRIOR_CONTENT),
    ...blogEntries,
  ]
}
