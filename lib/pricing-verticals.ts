/**
 * Per-vertical plan ladders and plan gates for /pricing.
 *
 * Water Treatment (WT, sold on this site as "LeadBuddie RO") and every other business
 * use the same confirmed monthly prices (lib/public-pricing.ts). Feature lists still
 * differ by the work the business does. Monthly prices only — no yearly total and no
 * later-year rate.
 * Advertise only what is live: no Autopilot, automatic booking or assignment, stock, or
 * quotations/invoices on the WT cards (the product's WT cards leave them out too).
 */

import { PUBLIC_MONTHLY, STARTER_NAME } from '@/lib/public-pricing'

export type PricingVertical = 'wt' | 'other'

export interface WtPlan {
  id: 'wt_starter' | 'growth_v2' | 'scale'
  name: string
  monthly: number
  description: string
  features: string[]
  highlighted?: boolean
  cta: string
}

export const WT_ENGINEER_ADDON_PRICE = 299

export const WT_PLANS: WtPlan[] = [
  {
    id: 'wt_starter',
    name: STARTER_NAME,
    monthly: PUBLIC_MONTHLY.starter,
    description: 'For the owner who runs customers and jobs alone — your whole RO service business in your pocket.',
    features: [
      'Customers, purifiers, service history and AMCs',
      'Book visits, mark jobs done and record payments',
      'See which services and AMCs are due; reminders open pre-filled on WhatsApp and you tap send',
      'Buddie replies to WhatsApp enquiries',
      'Payment reminders open pre-filled; you tap send',
      'Job cards shared by link with an occasional helper',
    ],
    cta: 'Get started',
  },
  {
    id: 'growth_v2',
    name: 'Growth',
    monthly: PUBLIC_MONTHLY.growth,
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
    cta: 'Get started',
  },
  {
    id: 'scale',
    name: 'Scale',
    monthly: PUBLIC_MONTHLY.scale,
    description: 'For bigger teams — more engineers, more numbers, and more reminders that open pre-filled.',
    features: [
      'Everything in Growth, plus:',
      '15 engineer logins included; extra engineers ₹299/month each',
      'Payment reminders open pre-filled; you tap send',
      '20 WhatsApp campaigns a month, with scheduling and results',
      'Up to 2,000 service and AMC reminders a month (opens pre-filled WhatsApp; you tap send)',
      'Priority support',
    ],
    cta: 'Get started',
  },
]

/** A cell is a string; '—' means not included. */
export interface GateRow {
  label: string
  values: string[]
}

export const WT_GATE_COLUMNS = ['Starter (Lite)', 'Growth', 'Scale']

export const WT_GATE_ROWS: GateRow[] = [
  { label: 'Office logins', values: ['1', '5', '10'] },
  { label: 'WhatsApp numbers', values: ['1', '2', '5'] },
  { label: 'Engineer logins', values: ['Owner only', '5 (+ up to 3 extra)', '15 (+ extras)'] },
  { label: 'Buddie replies a day', values: ['100', 'No daily limit', 'No daily limit'] },
  { label: 'Service and AMC reminders a month', values: ['30 (you tap send)', '50 (you tap send)', '2,000 (you tap send)'] },
  { label: 'Job cards by link', values: ['30 a month', 'Unlimited', 'Unlimited'] },
  { label: 'Customers, purifiers, service history, AMC, export', values: ['✓', '✓', '✓'] },
  { label: 'Assign visits to engineers (Engineer App)', values: ['—', '✓', '✓'] },
  { label: 'Paste orders from WhatsApp or a spreadsheet', values: ['—', '✓', '✓'] },
  { label: 'Buddie follows up with quiet leads', values: ['—', '✓', '✓'] },
  { label: 'Payment reminders', values: ['You tap send', 'You tap send', 'Opens pre-filled, you tap send'] },
  { label: 'WhatsApp campaigns a month', values: ['—', '3', '20 with scheduling'] },
  { label: 'Priority support', values: ['—', '—', '✓'] },
]

export const OTHER_GATE_COLUMNS = ['Free', 'Starter (Lite)', 'Growth', 'Scale']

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
