import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RoIndiaLanding } from '@/components/ro/RoIndiaLanding'
import { JsonLd } from '@/components/seo/JsonLd'
import { indiaCopyEn } from '@/lib/ro/india-copy-en'
import { INDIA_CITIES, cityHreflang, cityPath, getIndiaCity } from '@/lib/ro/india-cities'
import { RO_ENGINEER_IMAGE, roMetadata } from '@/lib/ro/metadata'
import { RO_PATH } from '@/lib/ro/paths'
import { leadbuddieRoSoftwareSchema, roBreadcrumbSchema, roFaqSchema } from '@/lib/ro/schema'

type Props = { params: Promise<{ city: string }> }

export function generateStaticParams() {
  return INDIA_CITIES.map((city) => ({ city: city.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params
  const city = getIndiaCity(slug)
  if (!city) return {}
  const copy = indiaCopyEn[city.slug]
  return roMetadata({
    title: copy.title,
    description: copy.description,
    path: cityPath(city.slug),
    keywords: copy.keywords,
    locale: 'en_IN',
    languages: cityHreflang(city),
    pageType: 'website',
    image: RO_ENGINEER_IMAGE,
  })
}

export default async function IndiaCityPage({ params }: Props) {
  const { city: slug } = await params
  const city = getIndiaCity(slug)
  if (!city) notFound()
  const copy = indiaCopyEn[city.slug]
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
      <RoIndiaLanding city={city} copy={copy} lang="en" />
    </>
  )
}
