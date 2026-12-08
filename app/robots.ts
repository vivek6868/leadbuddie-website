import { MetadataRoute } from 'next'
import { INDIA_CITIES, cityPath, indiaCitiesWithHindi } from '@/lib/ro/india-cities'
import { SITE_URL } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: [
        '/',
        '/ro',
        '/ro/pricing',
        '/ro/hi',
        '/ro/ta',
        '/ro/amc-renewal-tracking',
        '/ro/service-due-reminders',
        '/ro/excel-customers',
        ...INDIA_CITIES.map((city) => cityPath(city.slug, 'en')),
        ...indiaCitiesWithHindi().map((city) => cityPath(city.slug, 'hi')),
        '/downloads/leadbuddie-ro-customer-template.csv',
        '/downloads/leadbuddie-ro-customer-template.xlsx',
      ],
      disallow: '/api/',
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
