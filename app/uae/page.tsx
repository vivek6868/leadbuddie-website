import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

const title = 'LeadBuddie for UAE water treatment businesses'
const description = 'Invitation-only access for UAE water treatment teams. Review monthly AED pricing and pilot availability.'
export const metadata: Metadata = {
  title, description, keywords: [], robots: { index: false, follow: false },
  openGraph: { title, description, locale: 'en_AE', url: '/uae', images: [] },
  twitter: { title, description, images: [] },
}

// Informational only. The authenticated shop and billing service determine eligibility.
const rates = [
  ['Mini', 79, 49],
  ['Starter', 149, 99],
  ['Growth', 299, 199],
  ['Scale', 499, 399],
] as const

export default function UaePilot() {
  if (process.env.NEXT_PUBLIC_WT_UAE_PILOT !== '1') notFound()
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-10">
        <p className="text-sm font-semibold tracking-widest">LEADBUDDIE / UAE PILOT</p>
        <h1 className="my-5 text-4xl font-bold leading-tight">Manage water treatment visits and collections in the UAE</h1>
        <p className="text-lg">Track customers, schedule service in Dubai time and record payments in AED. Eligible plans include AED quotations. Customer invoicing is unavailable during the pilot.</p>
      </header>
      <table className="w-full text-right tabular-nums">
        <caption className="pb-4 text-left text-xl font-semibold">Monthly prices in AED</caption>
        <thead><tr><th scope="col" className="text-left">Plan</th><th scope="col">Regular</th><th scope="col">Founding</th></tr></thead>
        <tbody>{rates.map(([name, regular, founding]) => (
          <tr key={name} className="border-b border-current/20">
            <th scope="row" className="py-4 text-left">{name}</th><td>{regular}</td><td>{founding}</td>
          </tr>
        ))}</tbody>
      </table>
      <p className="mt-5">Founding rates require confirmation from Hutliv. Access is by invitation. No automatic trial or online charge.</p>
      <p className="mt-8">Sign in with your own number. Select United Arab Emirates as the business country when creating the shop.</p>
      <a className="mt-5 inline-block rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800" href="https://app.leadbuddie.com/login?src=uae_pilot">Sign in with an invitation</a>
    </article>
  )
}
