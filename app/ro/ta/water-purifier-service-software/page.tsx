import type { Metadata } from 'next'
import { SeoLongform } from '@/components/seo/SeoLongform'
import { JsonLd } from '@/components/seo/JsonLd'
import { waterSoftwareTa } from '@/lib/seo-pages/intent-ta'
import { RO_PATH, WATER_SOFTWARE_HREFLANG } from '@/lib/ro/paths'
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo'
import { leadbuddieRoSoftwareSchema } from '@/lib/ro/schema'

const page = waterSoftwareTa

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  keywords: page.keywords,
  locale: 'ta_IN',
  languages: WATER_SOFTWARE_HREFLANG,
})

export default function WaterPurifierServiceSoftwareTamilPage() {
  return (
    <>
      <JsonLd
        data={[
          leadbuddieRoSoftwareSchema({
            path: page.path,
            name: 'வாட்டர் பியூரிஃபயர் சர்வீஸ் சாப்ட்வேர்',
            description: page.metaDescription,
            inLanguage: 'ta-IN',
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
