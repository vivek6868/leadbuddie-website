import type { Metadata } from 'next'
import { AmcCalculator } from '@/components/tools/AmcCalculator'
import { JsonLd } from '@/components/seo/JsonLd'
import { GROWTH_FREE_LINE, PUBLIC_MONTHLY } from '@/lib/public-pricing'
import { faqSchema, breadcrumbSchema, pageMetadata, SITE_URL } from '@/lib/seo'
import { formatInr } from '@/lib/tools/amc-estimate'

const PATH = '/amc-revenue-calculator'
const TITLE = 'AMC Revenue Calculator for RO Owners | LeadBuddie'
const DESCRIPTION =
  'Enter your AMC customers, average AMC value and missed renewals per month. The revenue you lose is an estimate from your own numbers.'

const PRICE_LINE = `Starter is ${formatInr(PUBLIC_MONTHLY.starter)}/month, Growth is ${formatInr(PUBLIC_MONTHLY.growth)}/month and Scale is ${formatInr(PUBLIC_MONTHLY.scale)}/month. ${GROWTH_FREE_LINE}`

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords:
    'AMC revenue calculator, RO AMC renewal calculator, missed AMC renewal revenue, water purifier AMC calculator, RO dealer renewal reminder',
})

const FAQ = [
  {
    question: 'What does this calculator estimate?',
    answer:
      'It multiplies the renewals you say you miss each month by the average AMC value you enter. That is the monthly estimate. The 12-month figure repeats that month twelve times. Every figure is an estimate from your inputs. It does not use an industry average.',
  },
  {
    question: 'How is the amount I could recover with reminders worked out?',
    answer:
      'It is the same 12-month total. A reminder is aimed at each renewal you said you miss. The estimate assumes each of those renewals is paid at your average AMC value. It is not a forecast of how many customers will renew.',
  },
  {
    question: 'What happens when I tap Send my recovery plan?',
    answer: `WhatsApp opens with a message to the LeadBuddie team that includes the numbers you entered and the estimates on this page. You can edit the message before you send it. You can also start on the app. ${PRICE_LINE}`,
  },
]

export default function AmcRevenueCalculatorPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'AMC Revenue Calculator',
            url: `${SITE_URL}${PATH}`,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            description: DESCRIPTION,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
          faqSchema(FAQ),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'AMC revenue calculator', path: PATH },
          ]),
        ]}
      />

      <section className="cloud-hero relative overflow-hidden bg-white px-4 pb-14 pt-28 text-text-primary sm:px-6 md:pb-20 md:pt-36 lg:px-8">
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:54px_54px]" />
        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#1258f6]/20 blur-[100px]" />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand">Free tool for RO owners</p>
          <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[0.98] tracking-[-0.055em] sm:text-6xl">
            See what missed AMC renewals cost
          </h1>
          {/* Tamil label for Vivek to check. English is the page copy. */}
          <p lang="ta" className="mt-4 text-sm font-semibold text-brand">
            AMC வருவாய் கணிப்பான்
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Enter how many AMC customers you have, what one AMC is worth, and how many renewals you miss in a month. The result is the revenue those misses cost, and the revenue a reminder is aimed at.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-semibold text-slate-600">
            Every figure is an estimate from the numbers you enter. This page does not use an industry average.
          </p>
        </div>
      </section>

      <section className="bg-[#f4f7f6] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-5xl">
          <AmcCalculator faq={FAQ} />
        </div>
      </section>
    </>
  )
}
