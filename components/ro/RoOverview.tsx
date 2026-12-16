import { CONTACT } from '@/lib/constants'
import { APP_URL } from '@/lib/ro/paths'
import { RO_PLANS, formatRoPrice } from '@/lib/ro/pricing'
import { CalendarClock, ClipboardCheck, CreditCard, Droplets, MessageCircle, RefreshCw, User, Wrench } from 'lucide-react'

const steps = [
  ['Lead capture', MessageCircle], ['Customer', User], ['Installation', Droplets], ['Visit', CalendarClock],
  ['Engineer', Wrench], ['Payment', CreditCard], ['AMC renewal', RefreshCw], ['Feedback', ClipboardCheck],
] as const

const plans = [
  ['starter', 'Starter', 'Solo owners', 'Visits & billing'],
  ['growth', 'Growth', 'For teams', 'Engineer app'],
  ['scale', 'Scale', 'Autopilot', 'Auto reminders'],
] as const

function chat(message: string) {
  return CONTACT.whatsappUrl + '?text=' + encodeURIComponent(message)
}

export function RoActions() {
  return (
    <div data-cta-location="ro-hero" className="mt-5">
      <div className="flex flex-wrap items-center gap-2 text-sm font-bold">
        <a href={APP_URL + '/signup'} data-cta="signup" className="rounded-full bg-brand px-5 py-3 text-white hover:bg-blue-800">Start 30-day free trial</a>
        <a href={chat('Hi, can I see a LeadBuddie RO demo?')} data-cta="whatsapp" data-cta-location="ro-demo" className="rounded-full bg-emerald-800 px-4 py-3 text-white hover:bg-emerald-900">WhatsApp demo</a>
        <a href={chat('Hi, I need free help importing my RO customer Excel file.')} data-cta="whatsapp" data-cta-location="ro-excel" className="py-3 text-blue-800 underline underline-offset-4">Free Excel upload help</a>
      </div>
      <p className="mt-2 text-sm text-slate-700">Free setup. No card needed. Your trial plan depends on team size. Mini is paid from day one.</p>
    </div>
  )
}

export function RoOverview() {
  return (
    <div className="min-w-0">
      <ol className="grid grid-cols-4 gap-x-1 gap-y-5 rounded-3xl bg-[#091b3e] px-2 py-6 text-white shadow-lg sm:px-5">
        {steps.map(([label, Icon], index) => (
          <li key={label} className="relative flex flex-col items-center gap-2 text-center text-[11px] font-semibold sm:text-sm">
            <Icon className="h-9 w-9 rounded-xl bg-white/10 p-2 text-cyan-200" aria-hidden />
            {index + 1}. {label}
            {index % 4 !== 3 && <span aria-hidden className="absolute -right-2 top-1 text-lg text-blue-300">→</span>}
          </li>
        ))}
      </ol>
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
      <p className="mt-3 text-center text-sm font-semibold">Have field engineers? Try Growth. <a href="#ro-tour" className="text-brand underline">Watch the 60-second tour</a></p>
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
      <p className="mt-4 text-sm text-slate-600">Based on <a className="underline" href="https://uvcrm.in/software/ro-water-purifier">UV CRM’s RO page</a> on 16 December 2026. If you’re also evaluating FrogBill, ask each vendor to show a filter change, the engineer’s bill and the next reminder for the same purifier.</p>
    </section>
  )
}
