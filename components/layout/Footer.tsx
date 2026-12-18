import { RO_AMC_TEMPLATE_PATH } from '@/lib/ro/paths'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { CustomerDataTrust } from '@/components/trust/CustomerDataTrust'
import { BRAND, CONTACT, LEGAL_LINKS } from '@/lib/constants'

const columns = [
  {
    title: 'Product',
    links: [
      { name: 'Product', href: '/product' },
      { name: 'How it works', href: '/how-it-works' },
      { name: 'Features', href: '/features' },
      { name: 'Pricing', href: '/pricing' },
      { name: 'Product demo', href: '/demo' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { name: 'LeadBuddie RO', href: '/ro' },
      { name: 'LeadBuddie RO pricing', href: '/ro/pricing' },
      { name: 'LeadBuddie RO in Hindi', href: '/ro/hi' },
      { name: 'LeadBuddie RO in Tamil', href: '/ro/ta' },
      { name: 'Travel agencies', href: '/travel-agencies' },
      { name: 'Retail businesses', href: '/retail-businesses' },
      { name: 'Buddie agent', href: '/ai-employee' },
    ],
  },
  {
    title: 'RO software',
    links: [
      { name: 'Free RO AMC template', href: RO_AMC_TEMPLATE_PATH },
      { name: 'RO AMC software', href: '/ro/amc-software' },
      { name: 'RO AMC software in Tamil', href: '/ro/ta/amc-software' },
      { name: 'Water purifier service software', href: '/ro/water-purifier-service-software' },
      { name: 'Water purifier service software in Tamil', href: '/ro/ta/water-purifier-service-software' },
      { name: 'LeadBuddie vs ServeWell', href: '/ro/leadbuddie-vs-servewell' },
      { name: 'LeadBuddie vs AMCFlow', href: '/ro/leadbuddie-vs-amcflow' },
      { name: 'LeadBuddie vs Vyapar', href: '/ro/leadbuddie-vs-vyapar' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { name: 'Resources', href: '/resources' },
      { name: 'Blog', href: '/blog' },
      { name: 'AMC revenue calculator', href: '/amc-revenue-calculator' },
      { name: 'Customer story', href: '/case-study' },
      { name: 'About', href: '/about' },
      { name: 'Contact', href: '/contact' },
    ],
  },
] as const

export function Footer() {
  return (
    <footer className="border-t border-border bg-white text-text-primary">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_2.2fr]">
          <div className="max-w-md">
            <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight"><Image src="/images/logo.png" width={38} height={38} alt="" />LeadBuddie</Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">LeadBuddie keeps track of your customers, service visits, renewals and enquiries — and tells your team what needs doing today. Built in India for water treatment, travel and retail businesses.</p>
            <a href="https://app.leadbuddie.com" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-hover">Start free <ArrowUpRight className="h-4 w-4" /></a>
            <CustomerDataTrust tone="light" layout="stack" className="mt-5" />
            <div className="mt-8 space-y-3 text-sm text-slate-600">
              <a href={`mailto:${CONTACT.general}`} className="flex items-center gap-2 hover:text-brand"><Mail className="h-4 w-4" />{CONTACT.general}</a>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4" />{CONTACT.address}</p>
            </div>
          </div>

          <div className="grid gap-9 sm:grid-cols-2 xl:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-brand">{column.title}</h2>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => <li key={link.href}><Link href={link.href} className="text-sm text-slate-600 transition hover:text-brand">{link.name}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-border pt-7 text-xs text-slate-500 lg:flex-row lg:items-center lg:justify-between">
          <p>© {new Date().getFullYear()} {BRAND.name}. A product of {BRAND.company}, India.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL_LINKS.map((link) => <Link key={link.href} href={link.href} className="transition hover:text-brand">{link.name}</Link>)}
          </div>
        </div>
      </div>
    </footer>
  )
}
