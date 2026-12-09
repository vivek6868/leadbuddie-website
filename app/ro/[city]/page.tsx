import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RoCityLanding } from '@/components/ro/RoCityLanding'
import { RoIndiaLanding } from '@/components/ro/RoIndiaLanding'
import { JsonLd } from '@/components/seo/JsonLd'
import { cityCopyEn } from '@/lib/ro/city-copy-en'
import { cityHreflang as tnHreflang, cityPath as tnCityPath } from '@/lib/ro/cities'
import { englishCityParams, resolveEnglishCity } from '@/lib/ro/city-routes'
import { indiaCopyEn } from '@/lib/ro/india-copy-en'
import { cityHreflang as indiaHreflang, cityPath as indiaCityPath } from '@/lib/ro/india-cities'
import { RO_ENGINEER_IMAGE, roMetadata } from '@/lib/ro/metadata'
import { RO_PATH } from '@/lib/ro/paths'
import { leadbuddieRoSoftwareSchema, roBreadcrumbSchema, roFaqSchema } from '@/lib/ro/schema'

type Props = { params: Promise<{ city: string }> }

export function generateStaticParams() {
  return englishCityParams()
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params
  const resolved = resolveEnglishCity(slug)
  if (!resolved) return {}
  if (resolved.kind === 'tn') {
    const copy = cityCopyEn[resolved.city.slug]
    return roMetadata({
      title: copy.title,
      description: copy.description,
      path: tnCityPath(resolved.city.slug),
      keywords: copy.keywords,
      locale: 'en_IN',
      languages: tnHreflang(resolved.city.slug),
      pageType: 'website',
      image: RO_ENGINEER_IMAGE,
    })
  }
  const copy = indiaCopyEn[resolved.city.slug]
  return roMetadata({
    title: copy.title,
    description: copy.description,
    path: indiaCityPath(resolved.city.slug),
    keywords: copy.keywords,
    locale: 'en_IN',
    languages: indiaHreflang(resolved.city),
    pageType: 'website',
    image: RO_ENGINEER_IMAGE,
  })
}

export default async function RoCityPage({ params }: Props) {
  const { city: slug } = await params
  const resolved = resolveEnglishCity(slug)
  if (!resolved) notFound()
  if (resolved.kind === 'tn') {
    const copy = cityCopyEn[resolved.city.slug]
    const path = tnCityPath(resolved.city.slug)
    return (
      <>
        <JsonLd
          data={[
            leadbuddieRoSoftwareSchema({
              path,
              name: copy.h1,
              description: copy.description,
              inLanguage: 'en-IN',
              city: resolved.city.nameEn,
              region: 'Tamil Nadu',
            }),
            roFaqSchema(copy.faq),
            roBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'LeadBuddie RO', path: RO_PATH },
              { name: resolved.city.nameEn, path },
            ]),
          ]}
        />
        <RoCityLanding city={resolved.city} copy={copy} lang="en" />
      </>
    )
  }
  const copy = indiaCopyEn[resolved.city.slug]
  const path = indiaCityPath(resolved.city.slug)
  return (
    <>
      <JsonLd
        data={[
          leadbuddieRoSoftwareSchema({
            path,
            name: copy.h1,
            description: copy.description,
            inLanguage: 'en-IN',
            city: resolved.city.nameEn,
          }),
          roFaqSchema(copy.faq),
          roBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'LeadBuddie RO', path: RO_PATH },
            { name: resolved.city.nameEn, path },
          ]),
        ]}
      />
      <RoIndiaLanding city={resolved.city} copy={copy} lang="en" />
    </>
  )
}
