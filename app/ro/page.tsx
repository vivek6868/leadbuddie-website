import type { Metadata } from 'next'
import { RoLanding } from '@/components/ro/RoLanding'
import { JsonLd } from '@/components/seo/JsonLd'
import { roCopyEn } from '@/lib/ro/copy-en'
import { RO_ENGINEER_IMAGE, roMetadata } from '@/lib/ro/metadata'
import { directoryProps } from '@/lib/ro/india-cities'
import { RO_HREFLANG, RO_PATH } from '@/lib/ro/paths'
import { leadbuddieRoSoftwareSchema, roBreadcrumbSchema, roFaqSchema } from '@/lib/ro/schema'

const TITLE = 'RO service software for India | LeadBuddie'
const DESCRIPTION =
  'Run your RO business from enquiry to installation, engineer visits, GST billing and AMC renewals. Start a 30-day trial with no card. Mini is paid from day one.'

export const metadata: Metadata = roMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: RO_PATH,
  keywords:
    'LeadBuddie RO, LeadBuddie, RO service management software, AMC management software for RO dealers, water purifier service software India, RO customer Excel, RO service due reminders',
  locale: 'en_IN',
  languages: RO_HREFLANG,
  image: RO_ENGINEER_IMAGE,
})

export default function LeadbuddieRoPage() {
  return (
    <>
      <JsonLd
        data={[
          leadbuddieRoSoftwareSchema({
            path: RO_PATH,
            name: roCopyEn.h1,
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
