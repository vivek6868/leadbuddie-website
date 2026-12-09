import { MetadataRoute } from 'next'
import { RO_CITIES, cityPath } from '@/lib/ro/cities'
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
        ...RO_CITIES.flatMap((city) => [cityPath(city.slug, 'en'), cityPath(city.slug, 'ta')]),
        '/ro/amc-software',
        '/ro/ta/amc-software',
        '/ro/water-purifier-service-software',
        '/ro/ta/water-purifier-service-software',
        '/ro/leadbuddie-vs-servewell',
        '/ro/leadbuddie-vs-amcflow',
        '/ro/leadbuddie-vs-vyapar',
        '/downloads/leadbuddie-ro-customer-template.csv',
        '/downloads/leadbuddie-ro-customer-template.xlsx',
      ],
      disallow: '/api/',
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
