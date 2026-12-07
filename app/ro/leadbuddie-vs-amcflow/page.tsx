import type { Metadata } from 'next'
import { SeoLongform } from '@/components/seo/SeoLongform'
import { JsonLd } from '@/components/seo/JsonLd'
import { amcflowComparison } from '@/lib/seo-pages/comparisons'
import { RO_PATH } from '@/lib/ro/paths'
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo'

const page = amcflowComparison

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  keywords: page.keywords,
})

export default function LeadbuddieVsAmcflowPage() {
  return (
    <>
      <JsonLd
        data={[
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
