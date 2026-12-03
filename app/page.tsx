import { PremiumHome } from '@/components/home/PremiumHome'
import { JsonLd } from '@/components/seo/JsonLd'
import { softwareApplicationSchema, faqSchema, pageMetadata } from '@/lib/seo'
import { HOMEPAGE_FAQ } from '@/lib/faq'
import { SEO } from '@/lib/constants'

export const metadata = pageMetadata({
  title: SEO.title,
  description: SEO.description,
  path: '/',
  keywords: SEO.keywords,
})

export default function HomePage() {
  return (
    <>
      <JsonLd data={[softwareApplicationSchema(), faqSchema(HOMEPAGE_FAQ)]} />

      <PremiumHome />
    </>
  )
}
