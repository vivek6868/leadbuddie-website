import type { Metadata } from 'next'
import { RoGuide } from '@/components/ro/RoGuide'
import { JsonLd } from '@/components/seo/JsonLd'
import { excelAlternativeGuide } from '@/lib/ro/shop-guides'
import { roMetadata } from '@/lib/ro/metadata'
import { RO_PATH } from '@/lib/ro/paths'
import { roArticleSchema, roBreadcrumbSchema, roFaqSchema } from '@/lib/ro/schema'

const TITLE = 'Excel Alternative for RO Dealers — Service Due List App | LeadBuddie RO'

export const metadata: Metadata = roMetadata({
  title: TITLE,
  description: excelAlternativeGuide.description,
  path: excelAlternativeGuide.path,
  keywords: excelAlternativeGuide.keywords,
})

export default function ExcelAlternativeGuidePage() {
  return (
    <>
      <JsonLd
        data={[
          roArticleSchema({
            path: excelAlternativeGuide.path,
            title: excelAlternativeGuide.title,
            description: excelAlternativeGuide.description,
            date: excelAlternativeGuide.updated,
          }),
          roFaqSchema(excelAlternativeGuide.faq),
          roBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'LeadBuddie RO', path: RO_PATH },
            { name: excelAlternativeGuide.eyebrow, path: excelAlternativeGuide.path },
          ]),
        ]}
      />
      <RoGuide trialActions guide={excelAlternativeGuide} />
    </>
  )
}
