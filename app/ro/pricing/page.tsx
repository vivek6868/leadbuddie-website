import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { FAQAccordion } from '@/components/ui/FAQAccordion'
import { roMetadata } from '@/lib/ro/metadata'
import { APP_URL, RO_PATH, RO_PRICING_PATH, SUPPORT_EMAIL } from '@/lib/ro/paths'
import { leadbuddieRoSoftwareSchema, roBreadcrumbSchema, roFaqSchema, roPriceOffers } from '@/lib/ro/schema'
import { formatRoPrice, RO_INTRO_MONTHS, RO_PLAN_LIST, RO_PLANS, roReminderAllowance } from '@/lib/ro/pricing'
import { SITE_URL } from '@/lib/seo'

const TITLE = `LeadBuddie RO Pricing | Plans from ${formatRoPrice(RO_PLANS.starter.standard.monthly)} per month`
const DESCRIPTION =
  'Compare LeadBuddie RO Starter, Growth and Scale. See monthly and yearly prices, the 12-month introductory offer, and service and AMC reminder limits.'

const FAQ = [
  {
    question: 'Is there a free trial?',
    answer: 'New businesses can start with a 30-day free trial.',
  },
  {
    question: 'When does the introductory offer end for my business?',
    answer:
      `Eligible Growth and Scale customers get the offer for ${RO_INTRO_MONTHS} months from their first paid billing date. The standard monthly price applies from month ${RO_INTRO_MONTHS + 1}. If you pay yearly upfront, the standard yearly price applies at your next annual renewal. Billing shows your price and the date the standard rate starts before you pay.`,
  },
  {
    question: 'What do the reminder limits cover?',
    answer:
      'Service-due and AMC reminders share one allowance each calendar month. Connect WhatsApp to send reminders from LeadBuddie RO. Starter drafts are ready for you to review and send.',
  },
  {
    question: 'Does Growth include the Engineer app?',
    answer:
      'Yes. The LeadBuddie Engineer app is included with Growth. Field engineers get assigned jobs, digital job cards and job completion on their phone.',
  },
  {
    question: 'Do I need WhatsApp?',
    answer:
      'You can manage customers, book visits, assign engineers, record payments and track AMC renewals without WhatsApp. Connect WhatsApp to send reminders and follow-ups. WhatsApp charges may apply separately through your Meta account.',
  },
]

export const metadata: Metadata = roMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: RO_PRICING_PATH,
  keywords:
    'LeadBuddie RO pricing, RO service management software price India, AMC management software for RO dealers price, LeadBuddie RO Growth Rs 1999, LeadBuddie Engineer app',
})

export default function LeadbuddieRoPricingPage() {
  const pageUrl = `${SITE_URL}${RO_PRICING_PATH}`
  return (
    <>
      <JsonLd
        data={[
          leadbuddieRoSoftwareSchema({
            path: RO_PRICING_PATH,
            name: 'LeadBuddie RO',
            description: DESCRIPTION,
            inLanguage: 'en-IN',
          }),
          {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: 'LeadBuddie RO',
            description: DESCRIPTION,
            brand: { '@type': 'Brand', name: 'LeadBuddie RO' },
            url: pageUrl,
            offers: roPriceOffers(pageUrl),
          },
          roFaqSchema(FAQ),
          roBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'LeadBuddie RO', path: RO_PATH },
            { name: 'Pricing', path: RO_PRICING_PATH },
          ]),
        ]}
      />

      <section className="bg-[#061722] px-4 pb-14 pt-28 text-white sm:px-6 md:pt-36 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-extrabold text-[#9af3c1]">LeadBuddie RO</p>
          <h1 className="mt-4 font-heading text-[2.15rem] font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-5xl">
            LeadBuddie RO pricing
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">{DESCRIPTION}</p>
          <a
            href={APP_URL}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#67f3bd] px-5 py-3.5 text-sm font-extrabold text-[#06271f] sm:w-auto"
          >
            Sign up and upload your Excel
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'LeadBuddie RO', href: RO_PATH },
              { label: 'Pricing' },
            ]}
          />

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-700">
            The introductory offer is available to eligible Growth and Scale customers for their first {RO_INTRO_MONTHS} paid months.
            Yearly plans are paid upfront.
          </p>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {RO_PLAN_LIST.map((plan) => {
              const rates = plan.offer ?? plan.standard
              const isGrowth = plan.name === 'Growth'

              return (
                <article
                  key={plan.name}
                  className={`flex flex-col rounded-[28px] border p-6 sm:p-8 ${isGrowth ? 'border-[#087c5a] bg-[#06271f] text-white' : 'border-slate-200 bg-white text-slate-950'}`}
                >
                  <h2 className="font-heading text-3xl font-extrabold tracking-[-0.04em]">{plan.name}</h2>
                  <dl className="mt-5 space-y-4 text-sm">
                    <div>
                      <dt className="font-semibold">Monthly billing</dt>
                      <dd className="mt-1">
                        <strong className="font-heading text-3xl font-extrabold tracking-[-0.04em]">{formatRoPrice(rates.monthly)}</strong> / month
                        {plan.offer && <span className="block opacity-85">First {RO_INTRO_MONTHS} months, then {formatRoPrice(plan.standard.monthly)} / month</span>}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold">Yearly billing</dt>
                      <dd className="mt-1">
                        <strong className="font-heading text-2xl font-extrabold tracking-[-0.04em]">{formatRoPrice(rates.yearly)}</strong> / year
                        {plan.offer && <span className="block opacity-85">First year, then {formatRoPrice(plan.standard.yearly)} / year</span>}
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
                      Get started with {plan.name}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              )
            })}
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-600">
            Service and AMC reminders share a monthly allowance. WhatsApp message charges may apply separately through your Meta account.
          </p>
          <p className="mt-6 text-sm text-slate-600">
            Support: <a className="font-bold text-[#087c5a]" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </p>

          <h2 className="mt-14 font-heading text-2xl font-extrabold tracking-[-0.04em] text-slate-950">Questions</h2>
          <div className="mt-5">
            <FAQAccordion items={FAQ} reveal={false} />
          </div>

          <p className="mt-10 text-sm text-slate-600">
            <Link href={RO_PATH} className="font-extrabold text-[#087c5a] underline-offset-2 hover:underline">
              Back to LeadBuddie RO
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
