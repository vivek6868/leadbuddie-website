import { ArrowRight, Check } from 'lucide-react'
import { APP_URL } from '@/lib/ro/paths'
import { formatRoPrice, RO_PLAN_LIST, roReminderAllowance } from '@/lib/ro/pricing'
import { MiniPlanCard } from './MiniPlanCard'

type Props = {
  locale: 'en' | 'ta'
  getStartedLabel?: (planName: string) => string
}

export function RoPricingPlanGrid({ locale, getStartedLabel }: Props) {
  const cta = (planName: string) =>
    getStartedLabel?.(planName) ?? `Get started with ${planName}`

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <MiniPlanCard locale={locale} />
      {RO_PLAN_LIST.map((plan) => {
        const isGrowth = plan.name === 'Growth'

        return (
          <article
            key={plan.name}
            className={`flex flex-col rounded-[28px] border p-6 sm:p-7 ${isGrowth ? 'border-[#087c5a] bg-[#06271f] text-white xl:scale-[1.02] xl:shadow-lg' : 'border-slate-200 bg-white text-slate-950'}`}
          >
            <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em] sm:text-3xl">{plan.name}</h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="font-semibold">{locale === 'ta' ? 'மாதாந்திர' : 'Monthly billing'}</dt>
                <dd className="mt-1">
                  <strong className="font-heading text-3xl font-extrabold tracking-[-0.04em]">{formatRoPrice(plan.monthly)}</strong>
                  <span className={isGrowth ? ' text-slate-300' : ' text-slate-500'}> / month</span>
                </dd>
              </div>
            </dl>
            <p className={`mt-5 border-t pt-5 text-sm font-bold ${isGrowth ? 'border-white/20 text-[#9af3c1]' : 'border-slate-200 text-[#087c5a]'}`}>
              {roReminderAllowance(plan.reminders)}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {plan.features.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className={`mt-0.5 h-4 w-4 shrink-0 ${isGrowth ? 'text-[#67f3bd]' : 'text-[#087c5a]'}`} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-7">
              <a
                href={APP_URL}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-extrabold ${isGrowth ? 'bg-[#67f3bd] text-[#06271f]' : 'border border-slate-300 text-slate-900'}`}
              >
                {cta(plan.name)}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        )
      })}
    </div>
  )
}