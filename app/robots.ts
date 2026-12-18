import { RO_AMC_REGISTER_XLSX, RO_SERVICE_CARD_PDF, RO_AMC_TEMPLATE_PATH } from '@/lib/ro/paths'
import { MetadataRoute } from 'next'
import { publishedCityPaths } from '@/lib/ro/city-routes'
import { SITE_URL } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: [
        RO_AMC_TEMPLATE_PATH,
        RO_AMC_REGISTER_XLSX,
        RO_SERVICE_CARD_PDF,
        '/',
        '/ro',
        '/ro/pricing',
        '/ro/hi',
        '/ro/ta',
        '/ro/amc-renewal-tracking',
        '/ro/service-due-reminders',
        '/ro/excel-customers',
        ...publishedCityPaths(),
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
