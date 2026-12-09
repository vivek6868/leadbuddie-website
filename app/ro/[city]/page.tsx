import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RoCityLanding } from '@/components/ro/RoCityLanding'
import { JsonLd } from '@/components/seo/JsonLd'
import { cityCopyEn } from '@/lib/ro/city-copy-en'
import { RO_CITIES, cityHreflang, cityPath, getRoCity } from '@/lib/ro/cities'
import { RO_ENGINEER_IMAGE, roMetadata } from '@/lib/ro/metadata'
import { RO_PATH } from '@/lib/ro/paths'
import { leadbuddieRoSoftwareSchema, roBreadcrumbSchema, roFaqSchema } from '@/lib/ro/schema'

type Props = { params: Promise<{ city: string }> }

export function generateStaticParams() {
  return RO_CITIES.map((city) => ({ city: city.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params
  const city = getRoCity(slug)
  if (!city) return {}
  const copy = cityCopyEn[city.slug]
  return roMetadata({
    title: copy.title,
    description: copy.description,
    path: cityPath(city.slug),
    keywords: copy.keywords,
    locale: 'en_IN',
    languages: cityHreflang(city.slug),
    pageType: 'website',
    image: RO_ENGINEER_IMAGE,
  })
}

export default async function RoCityPage({ params }: Props) {
  const { city: slug } = await params
  const city = getRoCity(slug)
  if (!city) notFound()
  const copy = cityCopyEn[city.slug]
  const path = cityPath(city.slug)
  return (
    <>
      <JsonLd
        data={[
          leadbuddieRoSoftwareSchema({
            path,
            name: copy.h1,
            description: copy.description,
            inLanguage: 'en-IN',
            city: city.nameEn,
          }),
          roFaqSchema(copy.faq),
          roBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'LeadBuddie RO', path: RO_PATH },
            { name: city.nameEn, path },
          ]),
        ]}
      />
      <RoCityLanding city={city} copy={copy} lang="en" />
    </>
  )
}
