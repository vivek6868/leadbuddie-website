import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Check } from 'lucide-react'
import { WT_INTRO_OFFER_MONTHS, WT_PLANS } from '@/lib/pricing-verticals'

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`

export function WtPlanCards({ isAnnual }: { isAnnual: boolean }) {
  return (
    <div className="mx-auto mb-10 grid max-w-6xl gap-6 md:grid-cols-3">
      {WT_PLANS.map((plan) => {
        const hasOffer = plan.offerMonthly !== undefined && plan.offerAnnual !== undefined
        const price = isAnnual ? (hasOffer ? plan.offerAnnual! : plan.listAnnual) : (hasOffer ? plan.offerMonthly! : plan.listMonthly)
        const list = isAnnual ? plan.listAnnual : plan.listMonthly
        const period = isAnnual ? 'year' : 'month'
        return (
          <Card
            key={plan.id}
            hover
            className={`relative ${plan.highlighted ? 'border-2 border-brand shadow-[0_22px_80px_rgba(37,211,102,0.22)]' : ''}`}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge variant="teal">Most Popular</Badge>
              </div>
            )}
            <h3 className="mb-2 text-2xl font-bold text-text-primary">{plan.name}</h3>
            <div className="mb-1 flex items-baseline">
              <span className="text-4xl font-bold text-text-primary">{inr(price)}</span>
              <span className="ml-2 text-text-secondary">/{period}</span>
            </div>
            {hasOffer ? (
              <p className="text-xs text-text-muted">
                {isAnnual
                  ? `First year only, then ${inr(list)}/year`
                  : `For the first ${WT_INTRO_OFFER_MONTHS} months, then ${inr(list)}/month`}
              </p>
            ) : (
              <p className="text-xs text-text-muted">{isAnnual ? `${inr(plan.listMonthly)}/month, billed annually` : 'Billed monthly'}</p>
            )}
            <p className="mb-6 mt-3 text-sm text-text-secondary">{plan.description}</p>
            <ul className="mb-8 space-y-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start">
                  <Check className="mr-2 mt-0.5 flex-shrink-0 text-wa" size={18} />
                  <span className="text-sm text-text-secondary">{f}</span>
                </li>
              ))}
            </ul>
            <Button href="https://app.leadbuddie.com" variant={plan.highlighted ? 'primary' : 'outline'} className="w-full">
              {plan.cta}
            </Button>
          </Card>
        )
      })}
    </div>
  )
}
