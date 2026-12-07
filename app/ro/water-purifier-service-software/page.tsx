import type { Metadata } from 'next'
import { SeoLongform } from '@/components/seo/SeoLongform'
import { JsonLd } from '@/components/seo/JsonLd'
import { waterSoftwareEn } from '@/lib/seo-pages/intent-en'
import { RO_PATH, WATER_SOFTWARE_HREFLANG } from '@/lib/ro/paths'
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo'
import { leadbuddieRoSoftwareSchema } from '@/lib/ro/schema'

const page = waterSoftwareEn

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  keywords: page.keywords,
  languages: WATER_SOFTWARE_HREFLANG,
})

export default function WaterPurifierServiceSoftwarePage() {
  return (
    <>
      <JsonLd
        data={[
          leadbuddieRoSoftwareSchema({
            path: page.path,
            name: 'Water purifier service software',
            description: page.metaDescription,
            inLanguage: 'en-IN',
          }),
          faqSchema(page.faq),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'LeadBuddie RO', path: RO_PATH },
            { name: page.crumb, path: page.path },
          ]),
        ]}
      />
      <SeoLongform page={page} />
    </>
  )
}
