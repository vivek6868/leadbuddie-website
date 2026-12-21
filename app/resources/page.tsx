import { RO_AMC_TEMPLATE_PATH } from '@/lib/ro/paths'
import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Calculator, BookOpen, MessageCircle, ShieldCheck } from 'lucide-react'
import { JsonLd } from '@/components/seo/JsonLd'
import { breadcrumbSchema, collectionPageSchema, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Resources — Guides & Tools for Service Businesses | LeadBuddie',
  description:
    'Free guides and tools for Indian service businesses: water purifier service management, trustworthy service-due dates, technician job cards, AMC renewal recovery and a revenue calculator.',
  path: '/resources',
  keywords:
    'water purifier service guides, RO service management guide, AMC renewal guide India, service due date tracking, technician job card template, AMC revenue calculator',
})

const resources = [
  {
    icon: BookOpen,
    title: 'Free RO AMC Excel sheet and printable service card',
    description: 'Track service dues, filter changes, AMC renewals and payments. No signup.',
    href: RO_AMC_TEMPLATE_PATH,
    cta: 'Download the register and card',
  },
  {
    icon: BookOpen,
    title: 'Water-treatment operations guides',
    description: 'Build reliable service cycles, trustworthy due dates and technician workflows for RO and water-treatment teams.',
    href: '/blog/category/operations',
    cta: 'Browse operations guides',
  },
  {
    icon: Calculator,
    title: 'AMC revenue calculator',
    description: 'Enter your AMC customers, average AMC value and renewals missed each month. The result is an estimate from your own numbers.',
    href: '/amc-revenue-calculator',
    cta: 'Calculate renewal revenue',
  },
  {
    icon: MessageCircle,
    title: 'Software for water purifier businesses',
    description: 'See how your customers, installed units, service visits and AMC renewals all come together.',
    href: '/ro',
    cta: 'See LeadBuddie RO',
  },
  {
    icon: BookOpen,
    title: 'RO AMC renewal tracking',
    description: 'Keep AMC start, end and amount on the customer, and work renewals from one list.',
    href: '/ro/amc-renewal-tracking',
    cta: 'Read the AMC guide',
  },
  {
    icon: BookOpen,
    title: 'RO service due reminders',
    description: 'Upcoming services, customer requests and engineer job cards, with or without WhatsApp.',
    href: '/ro/service-due-reminders',
    cta: 'Read the service-due guide',
  },
  {
    icon: BookOpen,
    title: 'RO customers from Excel',
    description: 'Download a sample customer sheet and upload the file your office already keeps.',
    href: '/ro/excel-customers',
    cta: 'Get the Excel template',
  },
  {
    icon: BookOpen,
    title: 'RO AMC software',
    description: 'Whose contract ends, for which purifier, and for what amount. A Tamil version of the same page is linked from it.',
    href: '/ro/amc-software',
    cta: 'See RO AMC software',
  },
  {
    icon: BookOpen,
    title: 'Water purifier service software',
    description: 'The list the office opens when the phone rings: the unit, the due visit, the engineer and the AMC.',
    href: '/ro/water-purifier-service-software',
    cta: 'See the service software',
  },
  {
    icon: BookOpen,
    title: 'LeadBuddie vs ServeWell',
    description: 'Public features and prices for both, including what ServeWell lists and what is not listed publicly.',
    href: '/ro/leadbuddie-vs-servewell',
    cta: 'Compare with ServeWell',
  },
  {
    icon: BookOpen,
    title: 'LeadBuddie vs AMCFlow',
    description: 'A fair look at AMCFlow’s published plans, including the ₹0 Starter, next to LeadBuddie RO.',
    href: '/ro/leadbuddie-vs-amcflow',
    cta: 'Compare with AMCFlow',
  },
  {
    icon: BookOpen,
    title: 'LeadBuddie vs Vyapar',
    description: 'Vyapar’s public billing pages next to the RO service list. Prices are quoted only where the pages agree, and the disagreements are named.',
    href: '/ro/leadbuddie-vs-vyapar',
    cta: 'Compare with Vyapar',
  },
  {
    icon: BookOpen,
    title: 'Water purifier service software guide',
    description: 'What to look for in software that has to run installs, services, renewals and technicians.',
    href: '/blog/water-purifier-service-management-software-guide-2026',
    cta: 'Read the 2026 guide',
  },
  {
    icon: Calculator,
    title: 'Service dates you can trust',
    description: 'How to work out when a purifier is really due — and what to do with old dates nobody can explain.',
    href: '/blog/water-purifier-service-due-date-system',
    cta: 'Read the guide',
  },
  {
    icon: MessageCircle,
    title: 'Technician job cards',
    description: 'From the customer’s call to a closed visit, money collected and the next service date.',
    href: '/blog/ro-technician-job-card-workflow',
    cta: 'Read the guide',
  },
  {
    icon: ShieldCheck,
    title: 'AI control and safety',
    description: 'Understand how approval workflows and business knowledge can keep automated WhatsApp conversations on track.',
    href: '/blog/autonomy-ladder-whatsapp-ai-watch-mode',
    cta: 'Read the safety guide',
  },
]

export default function ResourcesPage() {
  return (
    <>
      <JsonLd
        data={[
          collectionPageSchema({
            name: 'LeadBuddie resources for Indian service businesses',
            description:
              'Guides and tools for water purifier service management, service-due dates, technician job cards, AMC renewal recovery and planning renewal revenue.',
            path: '/resources',
            items: resources.map((r) => ({ name: r.title, path: r.href })),
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Resources', path: '/resources' },
          ]),
        ]}
      />
      <section className="cloud-hero relative isolate overflow-hidden bg-white px-4 pb-20 pt-28 text-text-primary sm:px-6 md:pt-36 lg:px-8">
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:54px_54px]" />
        <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#1258f6]/15 blur-[100px]" />
        <div className="relative mx-auto max-w-4xl text-center"><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">Practical guides for business owners</p><h1 className="mt-5 font-heading text-5xl font-extrabold leading-[0.94] tracking-[-0.065em] sm:text-6xl">Learn the playbook. <span className="text-brand">Run a tighter business.</span></h1><p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">Straightforward guides and tools for service visits, AMC renewals, customer enquiries and using AI without losing control.</p></div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          {resources.map((resource, index) => (
            <Link key={index} href={resource.href} className="group rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_22px_65px_-38px_rgba(15,23,42,0.3)] transition duration-300 hover:-translate-y-1 hover:border-[#b5d4ff] hover:shadow-[0_30px_75px_-36px_rgba(15,23,42,0.35)] sm:p-8">
              <div className="flex items-start justify-between gap-5"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#e5f1ff] text-[#1258f6]"><resource.icon size={22} /></span><span className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-500 transition group-hover:border-[#1258f6] group-hover:text-[#1258f6]"><ArrowRight className="h-4 w-4" /></span></div>
              <h2 className="mt-10 font-heading text-2xl font-extrabold tracking-[-0.04em] text-slate-950">{resource.title}</h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600">{resource.description}</p>
              <p className="mt-7 text-sm font-bold text-[#1258f6]">{resource.cta}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[30px] bg-[#eef6ff] p-7 sm:flex-row sm:items-center sm:p-10"><div><p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#1258f6]">Need a walkthrough?</p><h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.045em] text-slate-950">Map LeadBuddie to your real business flow.</h2><p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">Tell us how your team manages enquiries, service visits, bookings or quotations today.</p></div><Link href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-extrabold text-white shadow-[0_12px_30px_rgba(18,88,246,0.22)]">Talk to the team <ArrowRight className="h-4 w-4" /></Link></div></section>
    </>
  )
}
