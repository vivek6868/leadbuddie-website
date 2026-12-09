import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RoCityLanding } from '@/components/ro/RoCityLanding'
import { JsonLd } from '@/components/seo/JsonLd'
import { cityCopyTa } from '@/lib/ro/city-copy-ta'
import { cityHreflang, cityPath, getRoCity } from '@/lib/ro/cities'
import { tamilCityParams } from '@/lib/ro/city-routes'
import { RO_ENGINEER_IMAGE, roMetadata } from '@/lib/ro/metadata'
import { visualsTa } from '@/lib/ro/visuals'
import { RO_PATH, RO_TA_PATH } from '@/lib/ro/paths'
import { leadbuddieRoSoftwareSchema, roBreadcrumbSchema, roFaqSchema } from '@/lib/ro/schema'

type Props = { params: Promise<{ city: string }> }

export function generateStaticParams() {
  return tamilCityParams()
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params
  const city = getRoCity(slug)
  if (!city) return {}
  const copy = cityCopyTa[city.slug]
  return roMetadata({
    title: copy.title,
    description: copy.description,
    path: cityPath(city.slug, 'ta'),
    keywords: copy.keywords,
    locale: 'ta_IN',
    languages: cityHreflang(city.slug),
    pageType: 'website',
    image: { ...RO_ENGINEER_IMAGE, alt: visualsTa.photo.alt },
  })
}

export default async function RoCityTamilPage({ params }: Props) {
  const { city: slug } = await params
  const city = getRoCity(slug)
  if (!city) notFound()
  const copy = cityCopyTa[city.slug]
  const path = cityPath(city.slug, 'ta')
  return (
    <>
      <JsonLd
        data={[
          leadbuddieRoSoftwareSchema({
            path,
            name: copy.h1,
            description: copy.description,
            inLanguage: 'ta-IN',
            city: city.nameTa,
            region: 'Tamil Nadu',
          }),
          roFaqSchema(copy.faq),
          roBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'LeadBuddie RO', path: RO_PATH },
            { name: 'தமிழ்', path: RO_TA_PATH },
            { name: city.nameTa, path },
          ]),
        ]}
      />
      <RoCityLanding city={city} copy={copy} lang="ta" />
    </>
  )
}
