import type { Metadata } from 'next'
import { RoLanding } from '@/components/ro/RoLanding'
import { JsonLd } from '@/components/seo/JsonLd'
import { roCopyEn } from '@/lib/ro/copy-en'
import { roMetadata } from '@/lib/ro/metadata'
import { directoryProps } from '@/lib/ro/india-cities'
import { RO_HREFLANG, RO_PATH } from '@/lib/ro/paths'
import { leadbuddieRoSoftwareSchema, roBreadcrumbSchema, roFaqSchema } from '@/lib/ro/schema'

const TITLE = 'RO Service & AMC Management Software in India | LeadBuddie'
const DESCRIPTION =
  'Manage water purifier installations, engineer visits, GST invoices and AMC renewals with LeadBuddie RO. Start a 30-day free trial with no card required.'

export const metadata: Metadata = roMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: RO_PATH,
  keywords:
    'LeadBuddie RO, LeadBuddie, RO service management software, AMC management software for RO dealers, water purifier service software India, RO customer Excel, RO service due reminders',
  locale: 'en_IN',
  languages: RO_HREFLANG,
  image: {
    url: '/images/ro/leadbuddie-ro.jpg',
    width: 1200,
    height: 630,
    alt: 'LeadBuddie RO service and AMC management software for water purifier dealers',
  },
})

export default function LeadbuddieRoPage() {
  return (
    <>
      <JsonLd
        data={[
          leadbuddieRoSoftwareSchema({
            path: RO_PATH,
            name: 'LeadBuddie RO',
            description: DESCRIPTION,
            inLanguage: 'en-IN',
          }),
          roFaqSchema(roCopyEn.faq),
          roBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'LeadBuddie RO', path: RO_PATH },
          ]),
        ]}
      />
      <RoLanding copy={roCopyEn} localePath={RO_PATH} cityDirectory={directoryProps('en')} />
    </>
  )
}
