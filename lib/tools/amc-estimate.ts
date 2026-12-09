/**
 * AMC revenue estimates from the three numbers an owner types in.
 * No industry rate is applied. "Could recover with reminders" is the full
 * value of the renewals they said they miss, if each one renewed at the
 * average AMC value they entered.
 */

export const AMC_INPUT_LIMITS = {
  customers: 100_000,
  averageAmcValue: 1_000_000,
  missedPerMonth: 100_000,
} as const

export type AmcInputs = {
  customers: number
  averageAmcValue: number
  missedPerMonth: number
}

export type AmcEstimate = {
  customers: number
  averageAmcValue: number
  missedPerMonth: number
  monthlyLoss: number
  yearlyLoss: number
  recoverableWithReminders: number
  bookValue: number
  yearlyMisses: number
  missesExceedCustomers: boolean
}

function clampCount(value: number, max: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0
  return Math.min(max, Math.floor(value))
}

export function sanitizeAmcInputs(inputs: AmcInputs): AmcInputs {
  return {
    customers: clampCount(inputs.customers, AMC_INPUT_LIMITS.customers),
    averageAmcValue: clampCount(inputs.averageAmcValue, AMC_INPUT_LIMITS.averageAmcValue),
    missedPerMonth: clampCount(inputs.missedPerMonth, AMC_INPUT_LIMITS.missedPerMonth),
  }
}

export function estimateAmcRevenue(inputs: AmcInputs): AmcEstimate {
  const clean = sanitizeAmcInputs(inputs)
  const monthlyLoss = clean.missedPerMonth * clean.averageAmcValue
  const yearlyLoss = monthlyLoss * 12
  const yearlyMisses = clean.missedPerMonth * 12
  return {
    ...clean,
    monthlyLoss,
    yearlyLoss,
    recoverableWithReminders: yearlyLoss,
    bookValue: clean.customers * clean.averageAmcValue,
    yearlyMisses,
    missesExceedCustomers: clean.customers > 0 && yearlyMisses > clean.customers,
  }
}

export function formatInr(amount: number): string {
  const rupees = Number.isFinite(amount) ? Math.round(amount) : 0
  return `₹${rupees.toLocaleString('en-IN')}`
}

export function formatCount(amount: number): string {
  const count = Number.isFinite(amount) ? Math.round(amount) : 0
  return count.toLocaleString('en-IN')
}

/** WhatsApp message. Includes the owner's inputs and both estimates. */
export function recoveryPlanMessage(inputs: AmcInputs): string {
  const estimate = estimateAmcRevenue(inputs)
  return [
    'Hi LeadBuddie team — please send my AMC recovery plan.',
    '',
    'My inputs:',
    `AMC customers: ${formatCount(estimate.customers)}`,
    `Average AMC value: ${formatInr(estimate.averageAmcValue)}`,
    `Renewals missed per month: ${formatCount(estimate.missedPerMonth)}`,
    '',
    'Estimates from these inputs only, not a forecast:',
    `Revenue lost to missed renewals: ${formatInr(estimate.monthlyLoss)} per month, ${formatInr(estimate.yearlyLoss)} over 12 months`,
    `Revenue reminders could recover: ${formatInr(estimate.recoverableWithReminders)} over 12 months, if each missed renewal renewed at my average AMC value`,
  ].join('\n')
}

export function recoveryPlanWhatsAppUrl(whatsappUrl: string, inputs: AmcInputs): string {
  const url = new URL(whatsappUrl)
  url.searchParams.set('text', recoveryPlanMessage(inputs))
  return url.toString()
}
