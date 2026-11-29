/**
 * Per-vertical plan ladders and plan gates for /pricing.
 *
 * Mirrors the product (leadmate-hutliv): config/plans.ts, config/wt-pricing.ts and
 * components/settings/wt-plan-card-content.ts. Water Treatment (WT, sold on this site as
 * "LeadBuddie RO") has its own ladder — wt_starter / growth_v2 / scale — with its own gates.
 * Every other business uses the generic ladder in PRICING_PLANS (lib/constants.ts).
 * Advertise only what is live: no Autopilot, automatic booking or assignment, stock, or
 * quotations/invoices on the WT cards (the product's WT cards leave them out too).
 */

export type PricingVertical = 'wt' | 'other'

export interface WtPlan {
  id: 'wt_starter' | 'growth_v2' | 'scale'
  name: string
  listMonthly: number
  listAnnual: number
  /** First-12-months price (WT introductory offer). Starter has none. */
  offerMonthly?: number
  offerAnnual?: number
  description: string
  features: string[]
  highlighted?: boolean
  cta: string
}

export const WT_INTRO_OFFER_MONTHS = 12
export const WT_ENGINEER_ADDON_PRICE = 299

export const WT_PLANS: WtPlan[] = [
  {
    id: 'wt_starter',
    name: 'Starter',
    listMonthly: 999,
    listAnnual: 9990,
    description: 'For the owner who runs customers and jobs alone — your whole RO service business in your pocket.',
    features: [
      'Customers, purifiers, service history and AMCs',
      'Book visits, mark jobs done and record payments',
      'See which services and AMCs are due; send reminders on WhatsApp',
      'Buddie replies to WhatsApp enquiries',
      'Payment reminders sent manually',
      'Job cards shared by link with an occasional helper',
    ],
    cta: 'Start with Starter',
  },
  {
    id: 'growth_v2',
    name: 'Growth',
    listMonthly: 2499,
    listAnnual: 24990,
    offerMonthly: 1999,
    offerAnnual: 19990,
    description: 'For the office that receives work, assigns engineers and manages a team.',
    highlighted: true,
    features: [
      'Everything in Starter, plus:',
      'Assign visits to engineers; reports come back in the Engineer App',
      `5 engineer logins included; extra engineers ₹${WT_ENGINEER_ADDON_PRICE}/month each, up to 3`,
      'Paste orders from WhatsApp or a spreadsheet, review before saving',
      'Buddie follows up with leads that have not replied',
      'Up to 3 WhatsApp campaigns a month',
    ],
    cta: 'Start free trial',
  },
  {
    id: 'scale',
    name: 'Scale',
    listMonthly: 4999,
    listAnnual: 49990,
    offerMonthly: 3999,
    offerAnnual: 39990,
    description: 'For bigger teams — more engineers, more numbers, more automatic reminders.',
    features: [
      'Everything in Growth, plus:',
      '15 engineer logins included; extra engineers ₹299/month each',
      'Buddie drafts payment reminders for your team to approve',
      '20 WhatsApp campaigns a month, with scheduling and results',
      'Up to 2,000 automatic service and AMC reminders a month',
      'Priority support',
    ],
    cta: 'Start free trial',
  },
]

/** A cell is a string; '—' means not included. */
export interface GateRow {
  label: string
  values: string[]
}

export const WT_GATE_COLUMNS = ['Starter', 'Growth', 'Scale']

export const WT_GATE_ROWS: GateRow[] = [
  { label: 'Office logins', values: ['1', '5', '10'] },
  { label: 'WhatsApp numbers', values: ['1', '2', '5'] },
  { label: 'Engineer logins', values: ['Owner only', '5 (+ up to 3 extra)', '15 (+ extras)'] },
  { label: 'Buddie replies a day', values: ['100', 'No daily limit', 'No daily limit'] },
  { label: 'Service and AMC reminders a month', values: ['30 drafts', '50 automatic', '2,000 automatic'] },
  { label: 'Job cards by link', values: ['30 a month', 'Unlimited', 'Unlimited'] },
  { label: 'Customers, purifiers, service history, AMC, export', values: ['✓', '✓', '✓'] },
  { label: 'Assign visits to engineers (Engineer App)', values: ['—', '✓', '✓'] },
  { label: 'Paste orders from WhatsApp or a spreadsheet', values: ['—', '✓', '✓'] },
  { label: 'Buddie follows up with quiet leads', values: ['—', '✓', '✓'] },
  { label: 'Payment reminders', values: ['Manual', 'Manual', 'Buddie drafts, you approve'] },
  { label: 'WhatsApp campaigns a month', values: ['—', '3', '20 with scheduling'] },
  { label: 'Priority support', values: ['—', '—', '✓'] },
]

export const OTHER_GATE_COLUMNS = ['Free', 'Starter', 'Growth', 'Scale']

export const OTHER_GATE_ROWS: GateRow[] = [
  { label: 'Leads', values: ['10', 'Unlimited', 'Unlimited', 'Unlimited'] },
  { label: 'Team members', values: ['1', '2', '5', '10'] },
  { label: 'WhatsApp numbers', values: ['—', '1', '2', '5'] },
  { label: 'Buddie AI replies', values: ['—', '100 a day', 'No daily limit', 'No daily limit'] },
  { label: 'Customer voice notes understood', values: ['—', '✓', '✓', '✓'] },
  { label: 'Buddie Auto mode and follow-up nudges', values: ['—', '—', '✓', '✓'] },
  { label: 'Products & Services catalog', values: ['—', '—', 'Up to 20', 'Unlimited'] },
  { label: 'Product Awareness and Booking Agent', values: ['—', '—', '✓', '✓'] },
  { label: 'WhatsApp Flows, asset library, Lead Ads capture', values: ['—', '—', '✓', '✓'] },
  { label: 'WhatsApp campaigns a month', values: ['—', '—', '3', '20'] },
  { label: 'Buddie Voice replies', values: ['—', '—', '60 min/month', '200 min/month'] },
  { label: 'Service Autopilot (water treatment)', values: ['—', '—', '—', '✓'] },
  { label: 'Team performance analytics and priority support', values: ['—', '—', '—', '✓'] },
]
