import type { Metadata } from 'next'
import { RoGuide } from '@/components/ro/RoGuide'
import { JsonLd } from '@/components/seo/JsonLd'
import { reminderAppGuide } from '@/lib/ro/shop-guides'
import { roMetadata } from '@/lib/ro/metadata'
import { RO_PATH } from '@/lib/ro/paths'
import { roArticleSchema, roBreadcrumbSchema, roFaqSchema } from '@/lib/ro/schema'

const TITLE = 'AMC Renewal Reminder App for RO Shops | LeadBuddie RO'

export const metadata: Metadata = roMetadata({
  title: TITLE,
  description: reminderAppGuide.description,
  path: reminderAppGuide.path,
  keywords: reminderAppGuide.keywords,
})

export default function ReminderAppGuidePage() {
  return (
    <>
      <JsonLd
        data={[
          roArticleSchema({
            path: reminderAppGuide.path,
            title: reminderAppGuide.title,
            description: reminderAppGuide.description,
            date: reminderAppGuide.updated,
          }),
          roFaqSchema(reminderAppGuide.faq),
          roBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'LeadBuddie RO', path: RO_PATH },
            { name: reminderAppGuide.eyebrow, path: reminderAppGuide.path },
          ]),
        ]}
      />
      <RoGuide trialActions guide={reminderAppGuide} />
    </>
  )
}
