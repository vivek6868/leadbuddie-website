import { CONTACT } from '@/lib/constants'
import { RO_AMC_TEMPLATE_PATH, APP_URL, RO_EXCEL_ALTERNATIVE_PATH, RO_REMINDER_APP_PATH, RO_HI_PATH, RO_TA_PATH } from '@/lib/ro/paths'
import { RO_PLANS, formatRoPrice } from '@/lib/ro/pricing'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Droplet, MessageCircle } from 'lucide-react'
import { RoJourney } from './RoJourney'
import styles from './RoJourney.module.css'

const plans = [
  ['starter', 'Starter', 'Solo owners', 'Visits & billing'],
  ['growth', 'Growth', 'For teams', 'Engineer app'],
  ['scale', 'Scale', 'Autopilot', 'Auto reminders'],
] as const

function chat(message: string) {
  return CONTACT.whatsappUrl + '?text=' + encodeURIComponent(message)
}

export function RoHero({ lede }: { lede: string }) {
  return (
    <RoJourney>
      <div className={styles.intro} data-cta-location="ro-hero">
        <div className={styles.eyebrow}>
          <Droplet size={18} aria-hidden /> RO service software for India
          <nav aria-label="Language">
            <Link href={RO_HI_PATH} lang="hi" hrefLang="hi-IN">हिन्दी</Link>
            <Link href={RO_TA_PATH} lang="ta" hrefLang="ta-IN">தமிழ்</Link>
          </nav>
        </div>
        <h1 className="font-heading">Run your entire<br />RO business <span>in one app.</span></h1>
        <p>{lede}</p>
        <div className={styles.actions}>
          <a href={APP_URL + '/signup'} data-cta="signup">Start 30-day free trial <ArrowRight size={17} aria-hidden /></a>
          <a href={chat('Hi, can I see a LeadBuddie RO demo?')} data-cta="whatsapp" data-cta-location="ro-demo">
            <MessageCircle size={18} aria-hidden /> WhatsApp demo
          </a>
        </div>
        <div className={styles.help}>
          <CheckCircle2 size={16} aria-hidden /> No card needed
          <a href={chat('Hi, I need free help importing my RO customer Excel file.')} data-cta="whatsapp" data-cta-location="ro-excel">Free setup &amp; Excel upload help ↗</a>
        </div>
        <div className={styles.help}>
          <Link href={RO_AMC_TEMPLATE_PATH}>Free RO AMC register and service card</Link>
          <Link href={RO_EXCEL_ALTERNATIVE_PATH}>Excel/register alternative</Link>
          <span aria-hidden="true">·</span>
          <Link href={RO_REMINDER_APP_PATH}>AMC renewal reminder app</Link>
        </div>
      </div>
    </RoJourney>
  )
}

export function RoOverview() {
  return (
    <div className="mx-auto mb-8 max-w-4xl px-4">
      <div className="mt-4 grid grid-cols-3 gap-1.5 sm:gap-3">
        {plans.map(([key, name, audience, benefit]) => (
          <a key={key} href="#pricing" className={key === 'growth'
            ? 'rounded-2xl bg-brand px-1 py-4 text-center text-white hover:bg-blue-800'
            : 'rounded-2xl border border-blue-200 bg-white px-1 py-4 text-center text-slate-900 hover:border-brand'}>
            <span className="block text-xs">{audience}</span>
            <strong className="mt-1 block text-base">{name}</strong>
            <span className="block text-lg font-extrabold sm:text-2xl">{formatRoPrice(RO_PLANS[key].monthly)}<small className="text-xs">/mo</small></span>
            <span className="text-xs">{benefit}</span>
          </a>
        ))}
      </div>
      <p className="mt-3 text-center text-sm font-semibold">Try Growth for field teams. Your trial plan depends on team size. Mini is paid from day one. <a href="#ro-tour" className="text-brand underline">Watch the 60-second tour</a></p>
    </div>
  )
}

const rows = [
  ['Free trial', '30 days, based on team size', '14 days'],
  ['Service and AMC', 'Due lists and manual reminders. Scale adds automatic follow-ups.', 'Filter schedules, AMC and one-tap WhatsApp reminders'],
  ['Engineer jobs', 'Growth and Scale include the engineer app', 'Technicians can close visits on site'],
  ['GST invoices', 'Starter, Growth and Scale', 'Sales, spares and service'],
]

export function RoComparison() {
  return (
    <section className="mx-auto max-w-5xl px-4 pb-14 text-slate-900">
      <h2 className="font-heading text-3xl font-bold">Comparing RO software?</h2>
      <table className="mt-5 w-full table-fixed text-left text-xs sm:text-base">
        <thead><tr><th className="w-1/4 p-2">Feature</th><th className="bg-blue-50 p-2">LeadBuddie</th><th className="p-2">UV CRM</th></tr></thead>
        <tbody>{rows.map(([label, ours, uv]) => (
          <tr key={label} className="border-t border-slate-200 align-top">
            <th scope="row" className="p-2">{label}</th><td className="bg-blue-50 p-2">{ours}</td><td className="p-2">{uv}</td>
          </tr>
        ))}</tbody>
      </table>
      <p className="mt-4 text-sm text-slate-600">Based on <a className="underline" href="https://uvcrm.in/software/ro-water-purifier">UV CRM’s RO page</a> on 16 December 2026.</p>
    </section>
  )
}
