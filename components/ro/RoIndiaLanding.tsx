import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Check } from 'lucide-react'
import { FAQAccordion } from '@/components/ui/FAQAccordion'
import { AmcListMock, CustomerListMock, JobCardMock, ServiceDueMock } from '@/components/ro/RoMocks'
import { INDIA_CHROME } from '@/lib/ro/india-chrome'
import { cityPath, citySignupUrl, linkedCities, type IndiaCityEntry } from '@/lib/ro/india-cities'
import { INDIA_SAMPLES } from '@/lib/ro/india-samples'
import type { IndiaCityCopy } from '@/lib/ro/india-types'
import { RO_PATH, RO_PRICING_PATH, SUPPORT_EMAIL } from '@/lib/ro/paths'
import { visualsEn, visualsHi, type RoVisualCopy } from '@/lib/ro/visuals'

function visualsFor(lang: 'en' | 'hi', place: string): RoVisualCopy {
  const base = lang === 'hi' ? visualsHi : visualsEn
  const caption =
    lang === 'hi'
      ? `नमूना चित्र। ${place} के काल्पनिक नाम। ग्राहक नहीं। लाइव खाता नहीं।`
      : `Sample illustration. Fictional names in ${place}, not a customer and not a live account.`
  const patch = <T extends { caption: string; alt: string }>(block: T): T => ({ ...block, caption, alt: caption })
  return { ...base, customers: patch(base.customers), dues: patch(base.dues), amc: patch(base.amc), job: patch(base.job) }
}

function Signup({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#67f3bd] px-5 py-3.5 text-sm font-extrabold text-[#06271f] sm:w-auto">
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </a>
  )
}

export function RoIndiaLanding({ city, copy, lang }: { city: IndiaCityEntry; copy: IndiaCityCopy; lang: 'en' | 'hi' }) {
  const chrome = INDIA_CHROME[lang]
  const place = lang === 'hi' && city.nameHi ? city.nameHi : city.nameEn
  const visuals = visualsFor(lang, place)
  const people = INDIA_SAMPLES[city.slug]
  const signupHref = citySignupUrl(city.slug)
  const parent = RO_PATH
  const locales = [
    { href: cityPath(city.slug, 'en'), label: 'English', hrefLang: 'en-IN', current: lang === 'en' },
    ...(city.nameHi
      ? [{ href: cityPath(city.slug, 'hi'), label: 'हिन्दी', hrefLang: 'hi-IN', current: lang === 'hi' }]
      : []),
  ]
  const nearby = linkedCities(city).map((linked) => ({
    href: lang === 'hi' && linked.nameHi ? cityPath(linked.slug, 'hi') : cityPath(linked.slug, 'en'),
    label: lang === 'hi' && linked.nameHi ? linked.nameHi : linked.nameEn,
  }))

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#061722] px-4 pb-16 pt-28 text-white sm:px-6 md:pb-24 md:pt-36 lg:px-8">
        <Image src="/images/brand/water-operations-hero-v1.jpg" alt="An RO service team reviewing customer work in the office" fill priority sizes="100vw" className="object-cover object-[70%_center]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#061722_0%,rgba(6,23,34,0.96)_38%,rgba(6,23,34,0.72)_68%,rgba(6,23,34,0.45)_100%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-extrabold text-[#9af3c1]">LeadBuddie RO</p>
              <nav aria-label={chrome.language} className="flex flex-wrap gap-2">
                {locales.map((locale) => {
                  const className = locale.current
                    ? 'rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#06271f]'
                    : 'rounded-full border border-white/15 px-3 py-1 text-xs font-bold text-slate-200'
                  return locale.current ? (
                    <span key={locale.href} lang={locale.hrefLang} aria-current="page" className={className}>{locale.label}</span>
                  ) : (
                    <Link key={locale.href} href={locale.href} hrefLang={locale.hrefLang} className={className}><span lang={locale.hrefLang}>{locale.label}</span></Link>
                  )
                })}
              </nav>
            </div>
            <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-400">{copy.eyebrow}</p>
            <h1 className="mt-4 font-heading text-[2.15rem] font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-5xl">{copy.h1}</h1>
            <p className="mt-4 text-sm font-extrabold text-[#9af3c1]">{chrome.priceLine}</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">{copy.lede}</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">{copy.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Signup href={signupHref}>{chrome.cta}</Signup>
              <Link href={RO_PRICING_PATH} className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3.5 text-sm font-bold text-white">{chrome.plans}</Link>
              <Link href={parent} className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3.5 text-sm font-bold text-white">{chrome.parent}</Link>
            </div>
            <ul className="mt-6 space-y-2 text-sm font-semibold text-slate-300">
              {copy.trust.map((item) => (
                <li key={item} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#67f3bd]" aria-hidden="true" /><span>{item}</span></li>
              ))}
            </ul>
          </div>
          <CustomerListMock copy={visuals} tone="dark" people={people} />
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl font-heading text-3xl font-extrabold tracking-[-0.045em] text-slate-950 sm:text-5xl">{copy.localTitle}</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-slate-600">
            {copy.localParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {copy.points.map((item) => (
              <article key={item.title} className="rounded-[24px] border border-slate-200 bg-white p-5">
                <h3 className="text-base font-extrabold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eaf3f0] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {copy.audiences.map((item) => (
            <article key={item.title} className="rounded-[24px] border border-slate-200 bg-white p-5">
              <h2 className="text-base font-extrabold text-slate-950">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="capabilities" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="max-w-3xl text-base leading-relaxed text-slate-700">{chrome.productNote}</p>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <article className="rounded-[24px] border border-slate-200 p-6">
              <h2 className="text-xl font-extrabold text-slate-950">Service Due</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{copy.duesCopy}</p>
            </article>
            <article className="rounded-[24px] border border-slate-200 p-6">
              <h2 className="text-xl font-extrabold text-slate-950">AMC Renewals</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{copy.amcCopy}</p>
            </article>
          </div>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            <ServiceDueMock copy={visuals} people={people} />
            <AmcListMock copy={visuals} people={people} />
          </div>
        </div>
      </section>

      <section className="bg-[#06271f] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-extrabold">{copy.dayTitle}</h2>
            <ol className="mt-6 space-y-3">
              {copy.day.map((step, index) => (
                <li key={step.title} className="rounded-[22px] border border-white/10 bg-white/[0.05] p-4">
                  <h3 className="text-sm font-extrabold">{index + 1}. {step.title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{step.copy}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-xl font-extrabold">LeadBuddie Engineer</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{copy.engineerLede}</p>
            <div className="mt-6"><JobCardMock copy={visuals} tone="dark" people={people} /></div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-base leading-relaxed text-slate-700">{copy.manualLede}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {chrome.manualPoints.map((item) => (
              <li key={item} className="rounded-full bg-[#e9faf3] px-3 py-1 text-xs font-extrabold text-[#087c5a]">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="pricing" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="max-w-3xl text-base font-extrabold text-slate-950">{chrome.priceLine}</p>
          <ul className="mt-6 grid gap-3 lg:grid-cols-3">
            {[chrome.starterBlurb, chrome.growthBlurb, chrome.scaleBlurb].map((item) => (
              <li key={item} className="rounded-[24px] border border-slate-200 p-5 text-sm leading-relaxed text-slate-700">{item}</li>
            ))}
          </ul>
          <p className="mt-4 max-w-3xl text-sm text-slate-600">{chrome.excelNote}</p>
          <div className="mt-6"><Signup href={signupHref}>{chrome.cta}</Signup></div>
        </div>
      </section>

      <section id="cities" className="bg-[#eaf3f0] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-extrabold text-slate-950">{copy.nearbyTitle}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">{copy.nearbyLede}</p>
          <ul className="mt-5 flex flex-wrap gap-3">
            <li><Link href={parent} className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-extrabold">{chrome.parent}</Link></li>
            <li><Link href={RO_PRICING_PATH} className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-extrabold">{chrome.pricing}</Link></li>
            {nearby.map((link) => (
              <li key={link.href}><Link href={link.href} className="inline-flex rounded-full bg-[#06271f] px-4 py-2 text-sm font-extrabold text-white">{link.label}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-heading text-3xl font-extrabold">{lang === 'hi' ? 'सवाल' : 'Questions'}</h2>
          <p className="mt-3 text-center text-sm text-slate-600">
            <a className="font-bold text-[#087c5a]" href={`mailto:${SUPPORT_EMAIL}`}>{chrome.support}</a>
          </p>
          <div className="mt-8"><FAQAccordion items={copy.faq} reveal={false} /></div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-[#092331] px-6 py-14 text-center text-white">
          <h2 className="font-heading text-3xl font-extrabold">{copy.finalTitle}</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">{copy.finalLede}</p>
          <div className="mt-8 flex justify-center"><Signup href={signupHref}>{chrome.cta}</Signup></div>
        </div>
      </section>
    </>
  )
}
