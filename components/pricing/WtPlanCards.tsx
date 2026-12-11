import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Check } from 'lucide-react'
import { MiniPlanCard } from '@/components/ro/MiniPlanCard'
import { WT_PLANS } from '@/lib/pricing-verticals'

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`

export function WtPlanCards() {
  return (
    <div className="mx-auto mb-10 grid max-w-7xl gap-6 sm:grid-cols-2 xl:grid-cols-4">
      <MiniPlanCard locale="en" />
      {WT_PLANS.map((plan) => {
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
              <span className="text-4xl font-bold text-text-primary">{inr(plan.monthly)}</span>
              <span className="ml-2 text-text-secondary">/month</span>
            </div>
            <p className="text-xs text-text-muted">Billed monthly</p>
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
