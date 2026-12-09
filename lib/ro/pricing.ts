// Feature lists follow the RO product. Prices are the confirmed public monthly rates
// in lib/public-pricing.ts. No later-year or yearly rate is published.
// Customer Excel/CSV import is live on every plan, including Free. Pasting
// installation orders for review stays on Growth, and on Scale through
// "Everything in Growth".
import { PUBLIC_MONTHLY, STARTER_NAME } from '@/lib/public-pricing'

/** Stated once above the plan cards. Free is not a card on the RO pricing page. */
export const RO_EXCEL_IMPORT_FEATURE = 'Import customer records from Excel.'

type RoPlan = {
  name: string
  monthly: number
  reminders: { count: number; mode: 'draft' | 'prefilled' }
  features: readonly string[]
}

export const RO_PLANS = {
  starter: {
    name: STARTER_NAME,
    monthly: PUBLIC_MONTHLY.starter,
    reminders: { count: 30, mode: 'draft' },
    features: [
      'Manage customers, purifiers, service history and AMCs.',
      'Book visits, complete jobs and record payments.',
      'Share job cards by link with an occasional helper.',
    ],
  },
  growth: {
    name: 'Growth',
    monthly: PUBLIC_MONTHLY.growth,
    reminders: { count: 50, mode: 'prefilled' },
    features: [
      'Assign visits and receive reports through the LeadBuddie Engineer app.',
      'Paste installation orders from WhatsApp or a spreadsheet for review.',
    ],
  },
  scale: {
    name: 'Scale',
    monthly: PUBLIC_MONTHLY.scale,
    reminders: { count: 2000, mode: 'prefilled' },
    features: [
      'Everything in Growth, with more engineer logins.',
      'Buddie drafts payment reminders for your team to approve.',
      'Priority support.',
    ],
  },
} satisfies Record<string, RoPlan>

export const RO_PLAN_LIST: readonly RoPlan[] = Object.values(RO_PLANS)

export function formatRoPrice(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export function roReminderAllowance({ count, mode }: RoPlan['reminders']) {
  return mode === 'draft'
    ? `${count.toLocaleString('en-IN')} service and AMC reminder drafts per month`
    : `${count.toLocaleString('en-IN')} service and AMC reminders per month, combined. Each one opens a pre-filled WhatsApp message for you to send`
}
