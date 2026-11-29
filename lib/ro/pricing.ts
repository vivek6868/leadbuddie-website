// Mirrors leadmate-hutliv config/plans.ts, config/wt-pricing.ts and lib/wt/reminder-allowance-policy.ts.
export const RO_INTRO_MONTHS = 12

type RoRates = { monthly: number; yearly: number }

type RoPlan = {
  name: string
  standard: RoRates
  offer?: RoRates
  reminders: { count: number; mode: 'draft' | 'automatic' }
  features: readonly string[]
}

export const RO_PLANS = {
  starter: {
    name: 'Starter',
    standard: { monthly: 999, yearly: 9990 },
    reminders: { count: 30, mode: 'draft' },
    features: [
      'Manage customers, purifiers, service history and AMCs.',
      'Book visits, complete jobs and record payments.',
      'Share job cards by link with an occasional helper.',
    ],
  },
  growth: {
    name: 'Growth',
    standard: { monthly: 2499, yearly: 24990 },
    offer: { monthly: 1999, yearly: 19990 },
    reminders: { count: 50, mode: 'automatic' },
    features: [
      'Import customer records from Excel.',
      'Assign visits and receive reports through the LeadBuddie Engineer app.',
      'Paste installation orders from WhatsApp or a spreadsheet for review.',
    ],
  },
  scale: {
    name: 'Scale',
    standard: { monthly: 4999, yearly: 49990 },
    offer: { monthly: 3999, yearly: 39990 },
    reminders: { count: 2000, mode: 'automatic' },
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
    : `${count.toLocaleString('en-IN')} automatic service and AMC reminders per month, combined`
}
