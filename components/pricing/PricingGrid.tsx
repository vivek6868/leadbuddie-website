'use client'

import { useState } from 'react'
import { Section } from '@/components/ui/Section'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { FAQAccordion } from '@/components/ui/FAQAccordion'
import { PRICING_PLANS } from '@/lib/constants'
import { GROWTH_FREE_LINE, PUBLIC_PRICE_LINE } from '@/lib/public-pricing'
import { RO_PAID_TRIAL_LINE } from '@/lib/ro/mini-plan'
import { Check } from 'lucide-react'
import { PlanGateTable } from './PlanGateTable'
import { WtPlanCards } from './WtPlanCards'
import { CustomerDataTrust } from '@/components/trust/CustomerDataTrust'
import { OTHER_GATE_COLUMNS, OTHER_GATE_ROWS, WT_GATE_COLUMNS, WT_GATE_ROWS, type PricingVertical } from '@/lib/pricing-verticals'

const pricingFAQ = [
  {
    question: 'What happens after my free trial?',
    answer:
      `${GROWTH_FREE_LINE} No payment information is required to start. When that month ends, you can choose a paid plan or continue on the Free plan. ${PUBLIC_PRICE_LINE}.`,
  },
  {
    question: 'Can I change plans later?',
    answer:
      "You can request a plan change from Billing. Upgrades take effect after payment; downgrade timing and any applicable charges are shown before you confirm the change.",
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit cards, debit cards, UPI, and bank transfers. All payments are processed securely.',
  },
  {
    question: 'What is your refund policy?',
    answer:
      'Subscription payments are not refundable after successful activation, except for duplicate payments or billing errors. See the Refund Policy for details and request timing.',
  },
  {
    question: 'What are WhatsApp conversation charges?',
    answer:
      'WhatsApp conversation charges may apply separately, depending on your Meta account, message type and usage. These are not included in LeadBuddie subscription prices.',
  },
]

export function PricingGrid() {
  const [vertical, setVertical] = useState<PricingVertical>('wt')
  const isWt = vertical === 'wt'

  return (
    <>
      <Section>
        {/* Vertical switch: Water Treatment (RO) has its own plan ladder and gates */}
        <div className="mb-6 flex justify-center">
          <div role="tablist" aria-label="Choose your business type" className="inline-flex flex-wrap items-center justify-center rounded-full border border-border bg-bg-card p-1 text-sm font-semibold shadow-sm">
            {([['wt', 'Water Treatment / RO'], ['other', 'Other businesses']] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={vertical === id}
                onClick={() => setVertical(id)}
                className={`rounded-full px-5 py-2 transition-all ${vertical === id ? 'bg-brand text-white shadow-[0_8px_24px_rgba(18,88,246,0.35)]' : 'text-text-secondary'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-8 text-center text-sm font-semibold text-text-secondary">
          {isWt ? RO_PAID_TRIAL_LINE : `${PUBLIC_PRICE_LINE}. ${GROWTH_FREE_LINE}`}
        </p>

        {isWt ? (
          <>
            <WtPlanCards />
            <CustomerDataTrust className="mx-auto mb-10 max-w-6xl" />
            <PlanGateTable title="Compare Starter, Growth and Scale features" columns={WT_GATE_COLUMNS} rows={WT_GATE_ROWS} />
          </>
        ) : (
          <>
        {/* Pricing cards */}
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-16 max-w-7xl mx-auto">
            {PRICING_PLANS.map((plan) => {
              const displayPrice = plan.price
              return (
                <Card
                  key={plan.id}
                  className={`relative ${
                    plan.highlighted ? 'border-brand border-2 shadow-[0_22px_80px_rgba(18,88,246,0.22)]' : ''
                  }`}
                  hover
                >
                  {plan.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge variant="teal">Most Popular</Badge>
                    </div>
                  )}
                  <div className="mb-6">
                    <h3 className="mb-2 text-2xl font-bold text-text-primary">{plan.name}</h3>
                    <div className="flex items-baseline mb-1">
                      <span className="text-4xl font-bold text-text-primary">
                        {displayPrice === 0 ? 'Free' : `₹${displayPrice.toLocaleString('en-IN')}`}
                      </span>
                      {displayPrice > 0 && (
                        <span className="ml-2 text-text-secondary">/month</span>
                      )}
                    </div>
                    {displayPrice > 0 && (
                      <p className="text-xs text-text-muted">Billed monthly</p>
                    )}
                    <p className="mt-3 text-sm text-text-secondary">{plan.description}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="mr-2 mt-0.5 flex-shrink-0 text-wa" size={18} />
                        <span className="text-sm text-text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    // After the 2026 pricing refresh, all visible tiers route to self-serve signup.
                    // Enterprise/Contact Us is handled via /contact link in the page footer.
                    href="https://app.leadbuddie.com"
                    variant={plan.highlighted ? 'primary' : 'outline'}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </Card>
              )
            })}
          </div>
            <CustomerDataTrust className="mx-auto mb-10 max-w-7xl" />
            <PlanGateTable title="What each plan unlocks" columns={OTHER_GATE_COLUMNS} rows={OTHER_GATE_ROWS} />
          </>
        )}

        <div className="mb-16 rounded-2xl border border-border bg-bg-card/90 p-6">
          <p className="text-center text-sm text-text-secondary">
            <strong className="text-text-primary">Note:</strong> WhatsApp conversation charges may apply separately based on
            your Meta account, message type and usage. They are not included in LeadBuddie subscription fees.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="mb-8 text-center text-2xl font-bold text-text-primary">
            Frequently Asked Questions
          </h2>
          <FAQAccordion items={pricingFAQ} />
        </div>
      </Section>
    </>
  )
}

