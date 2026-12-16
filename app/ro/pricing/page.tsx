import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { FAQAccordion } from '@/components/ui/FAQAccordion'
import { CustomerDataTrust } from '@/components/trust/CustomerDataTrust'
import { roMetadata } from '@/lib/ro/metadata'
import { APP_URL, RO_PATH, RO_PRICING_PATH, SUPPORT_EMAIL } from '@/lib/ro/paths'
import { leadbuddieRoSoftwareSchema, roBreadcrumbSchema, roFaqSchema, roPriceOffers } from '@/lib/ro/schema'
import { MiniPlanCard } from '@/components/ro/MiniPlanCard'
import { MINI_MONTHLY, RO_PAID_TRIAL_LINE } from '@/lib/ro/mini-plan'
import { formatRoPrice, RO_EXCEL_IMPORT_FEATURE, RO_PLAN_LIST, RO_PLANS, roReminderAllowance } from '@/lib/ro/pricing'
import { quotationsGstLine } from '@/lib/seo-pages/facts'
import { SITE_URL } from '@/lib/seo'

const TITLE = `LeadBuddie RO pricing | Starts from ${formatRoPrice(MINI_MONTHLY)}`
const DESCRIPTION = `Mini is ${formatRoPrice(MINI_MONTHLY)} a month for solo RO shops. ${RO_PLANS.starter.name} is ${formatRoPrice(RO_PLANS.starter.monthly)} a month, Growth is ${formatRoPrice(RO_PLANS.growth.monthly)} a month, and Scale is ${formatRoPrice(RO_PLANS.scale.monthly)} a month. ${RO_PAID_TRIAL_LINE}`

const FAQ = [
  {
    question: 'Is there a free trial?',
    answer: RO_PAID_TRIAL_LINE,
  },
  {
    question: 'What are the monthly prices?',
    answer: DESCRIPTION,
  },
  {
    question: 'What do the reminder limits cover?',
    answer:
      'Service Due and AMC Renewals reminders share one allowance each calendar month. Starter and Growth are manual. Scale also supports automatic reminders.',
  },
  {
    question: 'Does Growth include the Engineer app?',
    answer:
      'Yes. The LeadBuddie Engineer app is included with Growth. Field engineers get assigned jobs, digital job cards and job completion on their phone.',
  },
  {
    question: 'Do I need WhatsApp?',
    answer:
      'You can manage customers, book visits, assign engineers, record payments and track the AMC Renewals list without WhatsApp. Connect WhatsApp on Scale to enable automatic service and AMC reminders. WhatsApp charges may apply separately through your Meta account.',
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

      <section className="cloud-hero bg-white px-4 pb-14 pt-28 text-text-primary sm:px-6 md:pt-36 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-extrabold text-brand">LeadBuddie RO</p>
          <h1 className="mt-4 font-heading text-[2.15rem] font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-5xl">
            LeadBuddie RO pricing
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">{DESCRIPTION}</p>
          <a
            href={APP_URL}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-3.5 text-sm font-extrabold text-white sm:w-auto"
          >
            Sign up and upload your Excel
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <CustomerDataTrust compact className="mt-6" />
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
            {RO_PAID_TRIAL_LINE}
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700">
            Included on every plan, including Free: {RO_EXCEL_IMPORT_FEATURE}
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700">{quotationsGstLine}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MiniPlanCard />
            {RO_PLAN_LIST.map((plan) => {
              const isGrowth = plan.name === 'Growth'

              return (
                <article
                  key={plan.name}
                  className={`flex flex-col rounded-[28px] border p-6 sm:p-8 ${isGrowth ? 'border-[#1258f6] bg-[#0b2046] text-white' : 'border-slate-200 bg-white text-slate-950'}`}
                >
                  <h2 className="font-heading text-3xl font-extrabold tracking-[-0.04em]">{plan.name}</h2>
                  <dl className="mt-5 space-y-4 text-sm">
                    <div>
                      <dt className="font-semibold">Monthly billing</dt>
                      <dd className="mt-1">
                        <strong className="font-heading text-3xl font-extrabold tracking-[-0.04em]">{formatRoPrice(plan.monthly)}</strong> / month
                      </dd>
                    </div>
                  </dl>
                  <p className={`mt-5 border-t pt-5 text-sm font-bold ${isGrowth ? 'border-white/20 text-[#a6cfff]' : 'border-slate-200 text-[#1258f6]'}`}>
                    {roReminderAllowance(plan.reminders)}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {plan.features.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${isGrowth ? 'text-[#86caff]' : 'text-[#1258f6]'}`} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <a
                      href={APP_URL}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-extrabold ${isGrowth ? 'bg-brand text-white' : 'border border-slate-300 text-slate-900'}`}
                    >
                      Get started with {plan.name}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              )
            })}
          </div>

          <CustomerDataTrust className="mt-6" />

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-600">
            Service Due and AMC Renewals reminders share a monthly allowance. Automatic service and AMC reminders require Scale, a connected WhatsApp number and Autopilot enabled. WhatsApp message charges may apply separately through your Meta account.
          </p>
          <p className="mt-6 text-sm text-slate-600">
            Support: <a className="font-bold text-[#1258f6]" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </p>

          <h2 className="mt-14 font-heading text-2xl font-extrabold tracking-[-0.04em] text-slate-950">Questions</h2>
          <div className="mt-5">
            <FAQAccordion items={FAQ} reveal={false} />
          </div>

          <p className="mt-10 text-sm text-slate-600">
            <Link href={RO_PATH} className="font-extrabold text-[#1258f6] underline-offset-2 hover:underline">
              Back to LeadBuddie RO
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
