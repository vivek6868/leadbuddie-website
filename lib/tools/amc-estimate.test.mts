import assert from 'node:assert/strict'
import test from 'node:test'
import {
  estimateAmcRevenue,
  formatInr,
  recoveryPlanMessage,
  recoveryPlanWhatsAppUrl,
} from './amc-estimate.ts'

test('loss is missed renewals times the average AMC value the owner entered', () => {
  const estimate = estimateAmcRevenue({
    customers: 200,
    averageAmcValue: 3500,
    missedPerMonth: 8,
  })
  assert.equal(estimate.monthlyLoss, 28_000)
  assert.equal(estimate.yearlyLoss, 336_000)
  assert.equal(estimate.recoverableWithReminders, 336_000)
  assert.equal(estimate.bookValue, 700_000)
  assert.equal(estimate.yearlyMisses, 96)
  assert.equal(estimate.missesExceedCustomers, false)
})

test('recovery matches the yearly loss because no close rate is assumed', () => {
  const estimate = estimateAmcRevenue({
    customers: 80,
    averageAmcValue: 2500,
    missedPerMonth: 4,
  })
  assert.equal(estimate.recoverableWithReminders, estimate.yearlyLoss)
  assert.equal(estimate.monthlyLoss, 10_000)
  assert.equal(estimate.yearlyLoss, 120_000)
})

test('a yearly miss count above the customer list is flagged, not capped', () => {
  const estimate = estimateAmcRevenue({
    customers: 10,
    averageAmcValue: 2000,
    missedPerMonth: 2,
  })
  assert.equal(estimate.yearlyMisses, 24)
  assert.equal(estimate.yearlyLoss, 48_000)
  assert.equal(estimate.missesExceedCustomers, true)
})

test('blank, negative and huge inputs stay inside the estimate', () => {
  const blank = estimateAmcRevenue({
    customers: Number.NaN,
    averageAmcValue: -50,
    missedPerMonth: 0,
  })
  assert.equal(blank.monthlyLoss, 0)
  assert.equal(blank.yearlyLoss, 0)
  assert.equal(blank.missesExceedCustomers, false)

  const huge = estimateAmcRevenue({
    customers: 9_000_000,
    averageAmcValue: 9_000_000,
    missedPerMonth: 9_000_000,
  })
  assert.equal(huge.customers, 100_000)
  assert.equal(huge.averageAmcValue, 1_000_000)
  assert.equal(huge.missedPerMonth, 100_000)
})

test('rupees use the Indian grouping', () => {
  assert.equal(formatInr(336000), '₹3,36,000')
  assert.equal(formatInr(999), '₹999')
  assert.equal(formatInr(1999), '₹1,999')
  assert.equal(formatInr(3999), '₹3,999')
})

test('the WhatsApp message carries the owner numbers and both estimates', () => {
  const inputs = { customers: 80, averageAmcValue: 2500, missedPerMonth: 4 }
  const message = recoveryPlanMessage(inputs)
  assert.match(message, /AMC customers: 80/)
  assert.match(message, /Average AMC value: ₹2,500/)
  assert.match(message, /Renewals missed per month: 4/)
  assert.match(message, /₹10,000 per month/)
  assert.match(message, /₹1,20,000 over 12 months/)
  assert.match(message, /Revenue reminders could recover: ₹1,20,000/)
  assert.doesNotMatch(message, /forever|30-day free trial|1,499|2,499|4,999|Tiruppur/i)

  const url = new URL(recoveryPlanWhatsAppUrl('https://wa.me/918870733673', inputs))
  assert.equal(url.hostname, 'wa.me')
  assert.equal(url.pathname, '/918870733673')
  assert.equal(url.searchParams.get('text'), message)
})
