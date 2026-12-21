import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Download, FileSpreadsheet, Printer } from 'lucide-react'
import { JsonLd } from '@/components/seo/JsonLd'
import { attributedUrl } from '@/lib/analytics/signup-touch'
import { roMetadata } from '@/lib/ro/metadata'
import { APP_URL, RO_AMC_REGISTER_XLSX, RO_AMC_TEMPLATE_PATH, RO_PATH, RO_SERVICE_CARD_PDF } from '@/lib/ro/paths'
import { roBreadcrumbSchema, roFaqSchema } from '@/lib/ro/schema'
import { card, comparison, faq, sheets, steps } from './content'

export const metadata = roMetadata({
  title: 'Free RO AMC Excel Sheet & Service Card | LeadBuddie',
  description: 'Free RO AMC and service register in Excel, plus a printable water purifier service card PDF. Track service dues, AMC ends and payments. No signup.',
  path: RO_AMC_TEMPLATE_PATH,
  pageType: 'website',
})

const signup = attributedUrl(APP_URL + '/?src=ro_amc_template', RO_AMC_TEMPLATE_PATH, 'trial', {})
const button = 'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-bold shadow-sm'
const title = 'mb-5 text-2xl font-extrabold tracking-tight text-slate-950 md:text-3xl'

export default function RoAmcTemplate() {
  return (
    <article className="bg-white text-slate-700">
      <JsonLd data={[roFaqSchema(faq), roBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'LeadBuddie RO', path: RO_PATH },
        { name: 'Free RO AMC template', path: RO_AMC_TEMPLATE_PATH },
      ])]} />
      <section className="border-b border-blue-100 bg-gradient-to-br from-white via-blue-50 to-teal-50 px-5 pb-14 pt-24 md:pt-32">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h1 className="text-[2rem] font-extrabold leading-[1.1] tracking-tight text-slate-950 sm:text-5xl">Free RO AMC &amp; Service Register (Excel) and Printable Service Card (PDF)</h1>
            <p className="mt-5 leading-relaxed">Keep every RO customer&apos;s service due date, AMC end date, filter changes and payments in one clean Excel file, and give each customer a printed service card for their purifier. Made for RO and water-treatment service shops in India. Free to download and use, no signup needed.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a download data-cta="download" href={RO_AMC_REGISTER_XLSX} className={button + ' bg-blue-700 text-white hover:bg-blue-800'}><Download size={18} aria-hidden />Download Excel register (.xlsx)</a>
              <a download data-cta="download" href={RO_SERVICE_CARD_PDF} className={button + ' border border-blue-200 bg-white text-blue-900 hover:bg-blue-50'}><Printer size={18} aria-hidden />Download printable service card (PDF)</a>
            </div>
            <p className="mt-4 text-sm leading-relaxed">Works in Microsoft Excel, LibreOffice and Google Sheets (upload the .xlsx to Google Drive). Print the service card on A4; one sheet gives two A5 cards.</p>
          </div>
          <div className="relative mx-auto grid w-full max-w-lg grid-cols-2 items-center gap-3 sm:block">
            <a href="/images/ro/amc-card.webp" className="block cursor-zoom-in">
              <Image src="/images/ro/amc-card.webp" alt="Two printable service cards on one A4 sheet" width={920} height={651} unoptimized preload className="ml-auto w-full rotate-2 rounded-lg bg-white shadow-xl sm:w-[90%]" />
            </a>
            <a href="/images/ro/amc-register.webp" className="relative block cursor-zoom-in sm:-mt-7">
              <Image src="/images/ro/amc-register.webp" alt="Five example customer rows from the AMC register" width={1160} height={343} unoptimized className="w-full -rotate-2 rounded-lg border-4 border-white shadow-xl sm:w-[93%]" />
            </a>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-4xl space-y-14 px-5 py-14 leading-7">
        <section>
          <h2 className={title}>What&apos;s inside the RO AMC Excel sheet</h2>
          <p>Four sheets:</p>
          <ul className="my-5 grid gap-4 sm:grid-cols-2">
            {sheets.map(sheet => {
              const label = sheet.split(':')[0]
              return <li key={label} className="rounded-2xl border border-slate-200 p-5">
                <strong className="mb-2 flex items-center gap-2 text-teal-800"><FileSpreadsheet size={19} aria-hidden />{label}:</strong>{' '}{sheet.slice(label.length + 2)}
              </li>
            })}
          </ul>
          <p>Drop-down lists for AMC plan, job type and payment mode, and colours that turn red for overdue or expired, amber for due soon, and green for upcoming or active. It comes with 5 example rows (made-up details) and 50 ready rows, and you can add more.</p>
        </section>
        <section>
          <h2 className={title}>Water purifier service card PDF</h2>
          <p>One A4 landscape sheet with two A5 cards and a cut line. Each card has:</p>
          <ul className="my-4 list-disc space-y-2 pl-6 marker:text-blue-700">{card.map(item => <li key={item}>{item}</li>)}</ul>
          <p>Print it, cut it in half, and keep one card with the customer&apos;s purifier or in your service file.</p>
        </section>
        <section>
          <h2 className={title}>How to use the RO service register</h2>
          <ol className="list-decimal space-y-3 pl-6 marker:font-bold marker:text-blue-700">{steps.map(step => <li key={step} className="pl-2">{step}</li>)}</ol>
        </section>
        <section>
          <h2 className={title}>When an Excel register is enough, and when an app helps</h2>
          <table className="mb-5 w-full table-fixed text-left text-sm leading-relaxed sm:text-base">
            <thead className="bg-slate-900 text-white"><tr><th className="w-1/4" /><th scope="col" className="p-2">This Excel register</th><th scope="col" className="p-2">LeadBuddie</th></tr></thead>
            <tbody>{comparison.map(([topic, excel, app]) => <tr key={topic} className="align-top even:bg-slate-50"><th scope="row" className="p-2">{topic}</th><td className="p-2">{excel}</td><td className="p-2">{app}</td></tr>)}</tbody>
          </table>
          <p>Excel is a good, free way to start, and many shops run well on it for a long time. An app helps when the sheet stops being updated, when more than one person needs it, or when due dates start slipping.</p>
        </section>
        <section>
          <h2 className={title}>Questions about the RO AMC register and service card</h2>
          {faq.map(({ question, answer }) => <details key={question} className="border-b border-slate-200 py-4"><summary className="cursor-pointer font-bold text-slate-900">{question}</summary><p className="pt-3">{answer}</p></details>)}
        </section>
        <section>
          <div className="rounded-3xl bg-slate-950 p-7 text-white sm:p-10">
            <h2 className="text-3xl font-bold tracking-tight">Tired of checking the sheet every week?</h2>
            <p className="mt-4">LeadBuddie keeps your customers, service due dates and AMC end dates in one list. Track due dates and send pre-filled WhatsApp filter-change reminders from ₹499/month.</p>
            <div className="my-5 flex flex-wrap gap-3">
              <Link href={RO_PATH} className={button + ' bg-white text-blue-900'}>See LeadBuddie for RO shops</Link>
              <a href={signup} className={button + ' bg-blue-600 text-white'}>Start free trial <ArrowRight size={17} aria-hidden /></a>
            </div>
            <p className="text-sm text-blue-100">Signup starts a trial. Every new signup gets 1 month of Growth free. Mini (₹499) is paid from day one.</p>
          </div>
          <p className="my-5">Questions? Call or WhatsApp <a href="tel:+918870733673" className="font-bold">+91 88707 33673</a>.</p>
          <p className="[&_a]:text-blue-700 [&_a]:underline">Related pages: <Link href="/ro/excel-customers">Import your Excel customer list</Link>, <Link href="/ro/amc-software">AMC software for RO service</Link>, <Link href="/ro/service-due-reminders">Service due reminders</Link>, <Link href="/amc-revenue-calculator">AMC revenue calculator</Link>, <Link href="/blog/excel-vs-app-ro-service-businesses">Excel vs app for RO service businesses</Link>.</p>
        </section>
      </div>
    </article>
  )
}
