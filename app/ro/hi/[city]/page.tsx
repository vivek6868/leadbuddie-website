import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RoIndiaLanding } from '@/components/ro/RoIndiaLanding'
import { JsonLd } from '@/components/seo/JsonLd'
import { indiaCopyHi } from '@/lib/ro/india-copy-hi'
import { cityHreflang, cityPath, getIndiaCity, indiaCitiesWithHindi } from '@/lib/ro/india-cities'
import { RO_ENGINEER_IMAGE, roMetadata } from '@/lib/ro/metadata'
import { RO_HI_PATH, RO_PATH } from '@/lib/ro/paths'
import { visualsHi } from '@/lib/ro/visuals'
import { leadbuddieRoSoftwareSchema, roBreadcrumbSchema, roFaqSchema } from '@/lib/ro/schema'

type Props = { params: Promise<{ city: string }> }

export function generateStaticParams() {
  return indiaCitiesWithHindi().map((city) => ({ city: city.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params
  const city = getIndiaCity(slug)
  if (!city?.nameHi) return {}
  const copy = indiaCopyHi[city.slug as keyof typeof indiaCopyHi]
  return roMetadata({
    title: copy.title,
    description: copy.description,
    path: cityPath(city.slug, 'hi'),
    keywords: copy.keywords,
    locale: 'hi_IN',
    languages: cityHreflang(city),
    pageType: 'website',
    image: { ...RO_ENGINEER_IMAGE, alt: visualsHi.photo.alt },
  })
}

export default async function IndiaCityHindiPage({ params }: Props) {
  const { city: slug } = await params
  const city = getIndiaCity(slug)
  if (!city?.nameHi) notFound()
  const copy = indiaCopyHi[city.slug as keyof typeof indiaCopyHi]
  const path = cityPath(city.slug, 'hi')
  return (
    <>
      <JsonLd
        data={[
          leadbuddieRoSoftwareSchema({
            path,
            name: copy.h1,
            description: copy.description,
            inLanguage: 'hi-IN',
            city: city.nameHi,
          }),
          roFaqSchema(copy.faq),
          roBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'LeadBuddie RO', path: RO_PATH },
            { name: 'हिन्दी', path: RO_HI_PATH },
            { name: city.nameHi, path },
          ]),
        ]}
      />
      <RoIndiaLanding city={city} copy={copy} lang="hi" />
    </>
  )
}
