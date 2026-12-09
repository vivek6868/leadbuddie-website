'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { FAQAccordion } from '@/components/ui/FAQAccordion'
import { CONTACT } from '@/lib/constants'
import { APP_URL } from '@/lib/ro/paths'
import { GROWTH_FREE_LINE, PUBLIC_MONTHLY } from '@/lib/public-pricing'
import { CustomerDataTrust } from '@/components/trust/CustomerDataTrust'
import {
  AMC_INPUT_LIMITS,
  estimateAmcRevenue,
  formatCount,
  formatInr,
  recoveryPlanWhatsAppUrl,
  type AmcInputs,
} from '@/lib/tools/amc-estimate'

type FieldKey = keyof AmcInputs

type Field = {
  key: FieldKey
  label: string
  hint: string
  step: number
  prefix?: string
}

const FIELDS: Field[] = [
  {
    key: 'customers',
    label: 'AMC customers',
    hint: 'Homes or businesses currently on an AMC with you.',
    step: 10,
  },
  {
    key: 'averageAmcValue',
    label: 'Average AMC value',
    hint: 'What one renewal is worth, in rupees. Use your own average.',
    step: 100,
    prefix: '₹',
  },
  {
    key: 'missedPerMonth',
    label: 'Renewals missed per month',
    hint: 'Renewals that lapse in a month because nobody followed up.',
    step: 1,
  },
]

const STARTING: AmcInputs = {
  customers: 80,
  averageAmcValue: 2500,
  missedPerMonth: 4,
}

const PRICE_LINE = `Starter ${formatInr(PUBLIC_MONTHLY.starter)}/month, Growth ${formatInr(PUBLIC_MONTHLY.growth)}/month, Scale ${formatInr(PUBLIC_MONTHLY.scale)}/month.`

function WhatsAppIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

function EstimateLabel({ onDark = false }: { onDark?: boolean }) {
  return (
    <p className={`text-xs font-semibold ${onDark ? 'text-[#ffd0d0]' : 'text-slate-600'}`}>
      Estimate from your inputs
    </p>
  )
}

function NumberField({
  field,
  value,
  onChange,
}: {
  field: Field
  value: number
  onChange: (next: number) => void
}) {
  const max = AMC_INPUT_LIMITS[field.key]
  const shown = formatCount(value)
  const nudge = (direction: -1 | 1) => {
    const next = value + direction * field.step
    onChange(Math.min(max, Math.max(0, next)))
  }

  return (
    <div>
      <label htmlFor={field.key} className="text-sm font-extrabold text-slate-950">
        {field.label}
      </label>
      <p id={`${field.key}-hint`} className="mt-1 text-sm leading-relaxed text-slate-500">
        {field.hint}
      </p>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          aria-label={`Decrease ${field.label}`}
          onClick={() => nudge(-1)}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-slate-200 bg-white text-xl font-bold text-slate-700 transition hover:border-[#087c5a] hover:text-[#087c5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087c5a]"
        >
          −
        </button>
        <div className="flex h-12 min-w-0 flex-1 items-center rounded-2xl border border-slate-200 bg-white px-3 focus-within:border-[#087c5a] focus-within:ring-2 focus-within:ring-[#087c5a]/30">
          {field.prefix ? <span className="pr-1 text-base font-bold text-slate-500">{field.prefix}</span> : null}
          <input
            id={field.key}
            inputMode="numeric"
            autoComplete="off"
            aria-describedby={`${field.key}-hint`}
            value={shown}
            onChange={(event) => {
              const digits = event.target.value.replace(/\D/g, '')
              onChange(digits ? Number(digits) : 0)
            }}
            className="h-full w-full min-w-0 bg-transparent text-base font-bold tabular-nums text-slate-950 outline-none"
          />
        </div>
        <button
          type="button"
          aria-label={`Increase ${field.label}`}
          onClick={() => nudge(1)}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-slate-200 bg-white text-xl font-bold text-slate-700 transition hover:border-[#087c5a] hover:text-[#087c5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087c5a]"
        >
          +
        </button>
      </div>
    </div>
  )
}

export function AmcCalculator({ faq }: { faq: { question: string; answer: string }[] }) {
  const [inputs, setInputs] = useState<AmcInputs>(STARTING)
  const estimate = useMemo(() => estimateAmcRevenue(inputs), [inputs])
  const whatsappHref = useMemo(
    () => recoveryPlanWhatsAppUrl(CONTACT.whatsappUrl, estimate),
    [estimate],
  )
  const setField = (key: FieldKey, next: number) => {
    setInputs((current) => ({ ...current, [key]: next }))
  }
  const listShare =
    estimate.bookValue > 0 && !estimate.missesExceedCustomers
      ? Math.round((estimate.yearlyLoss / estimate.bookValue) * 100)
      : null

  return (
    <div className="space-y-8">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
        <section aria-labelledby="amc-inputs-heading" className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_22px_65px_-42px_rgba(15,23,42,0.45)] sm:p-7">
          <h2 id="amc-inputs-heading" className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-slate-950">
            Your numbers
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            The starting numbers are only so this page is not blank. Replace them with yours. Nothing below uses an industry average.
          </p>
          <div className="mt-7 space-y-6">
            {FIELDS.map((field) => (
              <NumberField
                key={field.key}
                field={field}
                value={estimate[field.key]}
                onChange={(next) => setField(field.key, next)}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="amc-results-heading" className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_22px_65px_-42px_rgba(15,23,42,0.45)] sm:p-7">
          <h2 id="amc-results-heading" className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-slate-950">
            From those numbers
          </h2>
          <p className="sr-only" aria-live="polite">
            Estimate from your inputs. Revenue lost to missed renewals {formatInr(estimate.monthlyLoss)} per month, {formatInr(estimate.yearlyLoss)} over 12 months. Revenue reminders could recover {formatInr(estimate.recoverableWithReminders)} over 12 months.
          </p>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-[#3a1618] p-5 text-white">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#ffb4b4]">Revenue lost to missed renewals</p>
              <p className="mt-3 font-heading text-4xl font-extrabold tracking-[-0.05em] text-[#ffd7d7] sm:text-5xl">
                {formatInr(estimate.yearlyLoss)}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#ffd0d0]">over 12 months · {formatInr(estimate.monthlyLoss)} per month</p>
              <div className="mt-3">
                <EstimateLabel onDark />
              </div>
            </div>

            <div className="rounded-3xl bg-[#e9faf3] p-5">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#087c5a]">Could recover with reminders</p>
              <p className="mt-3 font-heading text-4xl font-extrabold tracking-[-0.05em] text-[#06271f] sm:text-5xl">
                {formatInr(estimate.recoverableWithReminders)}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-700">over 12 months, if each missed renewal is renewed</p>
              <div className="mt-3">
                <EstimateLabel />
              </div>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-600">
            These two totals match on purpose. The amount reminders could recover is the full value of the renewals you said you miss, at your average AMC value. This is not a prediction of how many customers will renew.
          </p>

          {estimate.bookValue > 0 ? (
            <div className="mt-5 rounded-2xl border border-slate-200 bg-[#f7faf8] p-4">
              <p className="text-sm font-bold text-slate-900">
                Your AMC list, if each customer renews once: {formatInr(estimate.bookValue)}
              </p>
              <EstimateLabel />
              {listShare !== null ? (
                <>
                  <p className="mt-3 text-sm text-slate-600">
                    The 12-month loss is {listShare}% of that list. Estimate from your inputs.
                  </p>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200" aria-hidden>
                    <div className="h-full rounded-full bg-[#087c5a]" style={{ width: `${listShare}%` }} />
                  </div>
                </>
              ) : null}
            </div>
          ) : null}

          {estimate.missesExceedCustomers ? (
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              You entered more missed renewals in a year ({formatCount(estimate.yearlyMisses)}) than AMC customers ({formatCount(estimate.customers)}). The figures still use your numbers. Most RO AMCs renew once a year, so the monthly miss count is usually a fraction of the customer list.
            </p>
          ) : null}
        </section>
      </div>

      <section aria-labelledby="amc-math-heading" className="rounded-[28px] border border-slate-200 bg-white p-5 sm:p-7">
        <h2 id="amc-math-heading" className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-slate-950">
          How this estimate is worked out
        </h2>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
          <li>
            <span className="font-extrabold text-slate-950">Per month.</span> Renewals missed per month × your average AMC value = {formatInr(estimate.monthlyLoss)}. Estimate from your inputs.
          </li>
          <li>
            <span className="font-extrabold text-slate-950">Over 12 months.</span> That month × 12 = {formatInr(estimate.yearlyLoss)}. This assumes the same number of misses each month. Estimate from your inputs.
          </li>
          <li>
            <span className="font-extrabold text-slate-950">With reminders.</span> The same {formatInr(estimate.recoverableWithReminders)}, if a reminder led to renewal of every miss you entered, each one at your average AMC value. Estimate from your inputs.
          </li>
        </ol>
      </section>

      <section aria-labelledby="amc-faq-heading">
        <h2 id="amc-faq-heading" className="font-heading text-2xl font-extrabold tracking-[-0.04em] text-slate-950">
          Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={faq} reveal={false} />
        </div>
      </section>

      <nav aria-label="Related">
        <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-slate-500">Related</h2>
        <ul className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <li>
            <Link href="/ro/amc-renewal-tracking" className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-[#087c5a] hover:text-[#087c5a]">
              RO AMC renewal tracking
            </Link>
          </li>
          <li>
            <Link href="/ro" className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-[#087c5a] hover:text-[#087c5a]">
              LeadBuddie RO
            </Link>
          </li>
          <li>
            <Link href="/resources" className="inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-[#087c5a] hover:text-[#087c5a]">
              Resources
            </Link>
          </li>
        </ul>
      </nav>

      <section id="recovery-plan" className="rounded-[32px] bg-[#061722] px-5 py-8 text-white sm:px-8 sm:py-10">
        <h2 className="font-heading text-3xl font-extrabold tracking-[-0.045em] sm:text-4xl">
          Send these numbers to the LeadBuddie team
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
          WhatsApp opens with your customer count, average AMC value, missed renewals and both estimates already written. You can edit the message before you send it. It goes to {CONTACT.phone}.
        </p>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300">
          {PRICE_LINE} {GROWTH_FREE_LINE}
        </p>
        <div className="mt-7 flex max-w-md flex-col gap-3">
          <a
            href={APP_URL}
            data-cta="signup"
            data-cta-location="recovery-plan"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/20 px-6 py-3.5 text-base font-extrabold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start on LeadBuddie
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="whatsapp"
            data-cta-location="recovery-plan"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-base font-extrabold text-[#082315] shadow-[0_12px_30px_rgba(37,211,102,0.28)] transition hover:bg-[#68eb95] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
          >
            <WhatsAppIcon />
            Send my recovery plan
          </a>
        </div>
        <CustomerDataTrust tone="dark" layout="stack" className="mt-6 max-w-3xl" />
      </section>
    </div>
  )
}
