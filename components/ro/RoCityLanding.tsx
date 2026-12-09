import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  CalendarClock,
  Check,
  ClipboardCheck,
  Droplets,
  FileSpreadsheet,
  Inbox,
  MessageCircle,
  RefreshCw,
  Smartphone,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { FAQAccordion } from '@/components/ui/FAQAccordion'
import {
  AmcListMock,
  CustomerListMock,
  EngineerPhoneMock,
  JobCardMock,
  ServiceDueMock,
} from '@/components/ro/RoMocks'
import { CITY_CHROME } from '@/lib/ro/city-chrome'
import { CITY_SAMPLES } from '@/lib/ro/city-samples'
import type { RoCityCopy } from '@/lib/ro/city-types'
import { cityPath, citySignupUrl, linkedCities, type RoCityEntry } from '@/lib/ro/cities'
import { RO_AMC_PATH, RO_DUE_PATH, RO_PATH, RO_PRICING_PATH, RO_TA_PATH, SUPPORT_EMAIL } from '@/lib/ro/paths'
import type { RoCapability } from '@/lib/ro/types'
import type { RoVisualCopy } from '@/lib/ro/visuals'
import { visualsEn, visualsTa } from '@/lib/ro/visuals'

const ICONS: Record<RoCapability['id'], LucideIcon> = {
  customers: FileSpreadsheet,
  installations: Droplets,
  dues: CalendarClock,
  requests: Inbox,
  engineers: Wrench,
  history: ClipboardCheck,
  amc: RefreshCw,
}

function cityVisuals(lang: 'en' | 'ta', place: string): RoVisualCopy {
  const base = lang === 'ta' ? visualsTa : visualsEn
  const caption =
    lang === 'ta'
      ? `மாதிரி படம். ${place} கற்பனை பெயர்கள். வாடிக்கையாளர் அல்ல. நேரடி கணக்கு அல்ல.`
      : `Sample illustration. Fictional names in ${place}, not a customer and not a live account.`
  const patch = <T extends { caption: string; alt: string }>(block: T): T => ({
    ...block,
    caption,
    alt: caption,
  })
  return {
    ...base,
    customers: patch(base.customers),
    dues: patch(base.dues),
    job: patch(base.job),
    amc: patch(base.amc),
    phone: patch(base.phone),
  }
}

function SignupLink({ href, children, tone = 'solid' }: { href: string; children: React.ReactNode; tone?: 'solid' | 'dark' }) {
  const className =
    tone === 'solid'
      ? 'inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#67f3bd] px-5 py-3.5 text-sm font-extrabold text-[#06271f] shadow-[0_18px_46px_rgba(71,235,173,0.24)] transition hover:-translate-y-0.5 hover:bg-[#8af7cd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67f3bd] sm:w-auto'
      : 'inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-extrabold text-[#06271f] transition hover:bg-[#e7fff5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto'
  return (
    <a href={href} className={className}>
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </a>
  )
}

export function RoCityLanding({ city, copy, lang }: { city: RoCityEntry; copy: RoCityCopy; lang: 'en' | 'ta' }) {
  const chrome = CITY_CHROME[lang]
  const place = lang === 'ta' ? city.nameTa : city.nameEn
  const visuals = cityVisuals(lang, place)
  const people = CITY_SAMPLES[city.slug]
  const signupHref = citySignupUrl(city.slug)
  const parentPath = lang === 'ta' ? RO_TA_PATH : RO_PATH
  const nearby = linkedCities(city).map((linked) => ({
    href: cityPath(linked.slug, lang),
    label: lang === 'ta' ? `${linked.nameTa} RO சேவை மென்பொருள்` : `${linked.nameEn} RO service software`,
  }))
  const locales = [
    { href: cityPath(city.slug, 'en'), label: 'English', hrefLang: 'en-IN', current: lang === 'en' },
    { href: cityPath(city.slug, 'ta'), label: 'தமிழ்', hrefLang: 'ta-IN', current: lang === 'ta' },
  ]
  const engineerPoints =
    lang === 'en'
      ? [
          { title: 'Assigned jobs', copy: 'The visit the office assigns shows on the engineer’s phone.' },
          { title: 'Digital job cards', copy: 'Customer, address and purifier travel with the job.' },
          { title: 'Job completion', copy: 'The engineer marks the job complete from the phone when the visit is done.' },
        ]
      : [
          { title: 'நியமித்த வேலை', copy: 'அலுவலகம் நியமித்த வருகை இன்ஜினியரின் போனில் தெரியும்.' },
          { title: 'டிஜிட்டல் ஜாப் கார்டு', copy: 'வாடிக்கையாளர், முகவரி, பியூரிஃபையர் வேலையுடன் போகும்.' },
          { title: 'வேலை முடிப்பு', copy: 'வருகை முடிந்ததும் இன்ஜினியர் போனிலேயே வேலையை முடிந்ததாகக் குறிப்பார்.' },
        ]
  const alsoLabel = lang === 'en' ? 'Also on LeadBuddie RO' : 'LeadBuddie RO-வில் இன்னும்'

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#061722] px-4 pb-16 pt-28 text-white sm:px-6 md:pb-24 md:pt-36 lg:px-8">
        <Image
          src="/images/brand/water-operations-hero-v1.jpg"
          alt="An RO service team reviewing customer work in the office"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#061722_0%,rgba(6,23,34,0.96)_38%,rgba(6,23,34,0.72)_68%,rgba(6,23,34,0.45)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,23,34,0.2)_0%,#061722_92%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-extrabold tracking-[0.04em] text-[#9af3c1]">LeadBuddie RO</p>
              <nav aria-label={chrome.language} className="flex flex-wrap gap-2">
                {locales.map((locale) => {
                  const className = locale.current
                    ? 'rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#06271f]'
                    : 'rounded-full border border-white/15 px-3 py-1 text-xs font-bold text-slate-200 transition hover:border-white/40 hover:text-white'
                  return locale.current ? (
                    <span key={locale.href} lang={locale.hrefLang} aria-current="page" className={className}>
                      {locale.label}
                    </span>
                  ) : (
                    <Link key={locale.href} href={locale.href} hrefLang={locale.hrefLang} className={className}>
                      <span lang={locale.hrefLang}>{locale.label}</span>
                    </Link>
                  )
                })}
              </nav>
            </div>
            <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-400">{copy.eyebrow}</p>
            <h1 className="mt-4 font-heading text-[2.15rem] font-extrabold leading-[1.05] tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.4rem]">
              {copy.h1}
            </h1>
            <p className="mt-4 text-sm font-extrabold text-[#9af3c1]">{chrome.priceLine}</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">{copy.lede}</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">{copy.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <SignupLink href={signupHref}>{chrome.cta}</SignupLink>
              <Link
                href={RO_PRICING_PATH}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-white/[0.07] px-5 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/[0.13] sm:w-auto"
              >
                {chrome.plans}
              </Link>
              <Link
                href={parentPath}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-white/[0.07] px-5 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/[0.13] sm:w-auto"
              >
                {chrome.parent}
              </Link>
            </div>
            <ul className="mt-6 space-y-2 text-sm font-semibold text-slate-300">
              {copy.trust.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#67f3bd]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <CustomerListMock copy={visuals} tone="dark" people={people} />
        </div>
      </section>

      <section id="local" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#087c5a]">{copy.localEyebrow}</p>
          <h2 className="mt-4 max-w-3xl font-heading text-3xl font-extrabold leading-[1.05] tracking-[-0.045em] text-slate-950 sm:text-5xl">
            {copy.localTitle}
          </h2>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-slate-600">
            {copy.localParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {copy.localPoints.map((item) => (
              <article key={item.title} className="rounded-[24px] border border-slate-200 bg-white p-5">
                <h3 className="text-base font-extrabold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eaf3f0] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#087c5a]">{copy.audienceEyebrow}</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <h2 className="font-heading text-3xl font-extrabold leading-[1.05] tracking-[-0.045em] text-slate-950 sm:text-5xl">
              {copy.audienceTitle}
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-slate-600">{copy.audienceLede}</p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {copy.audiences.map((item) => (
              <article key={item.title} className="rounded-[24px] border border-slate-200 bg-white p-5">
                <h3 className="text-base font-extrabold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="capabilities" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#087c5a]">{copy.capabilityEyebrow}</p>
          <h2 className="mt-4 max-w-3xl font-heading text-3xl font-extrabold leading-[1.05] tracking-[-0.045em] text-slate-950 sm:text-5xl">
            {copy.capabilityTitle}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">{copy.capabilityLede}</p>
          <p className="mt-3 max-w-2xl text-sm font-semibold leading-relaxed text-slate-800">{chrome.productNote}</p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {copy.capabilities.map((item) => {
              const Icon = ICONS[item.id]
              return (
                <article key={item.id} className="rounded-[24px] border border-slate-200 bg-white p-5">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#e9faf3] text-[#087c5a]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-extrabold leading-snug text-slate-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.copy}</p>
                </article>
              )
            })}
          </div>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            <ServiceDueMock copy={visuals} people={people} />
            <AmcListMock copy={visuals} people={people} />
          </div>
        </div>
      </section>

      <section id="engineer-app" className="scroll-mt-24 bg-[#06271f] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#9af3c1]">LeadBuddie Engineer</p>
            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-5xl">
              {copy.engineerTitle}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">{copy.engineerLede}</p>
            <p className="mt-4 text-sm font-semibold text-[#9af3c1]">{chrome.engineerFoot}</p>
          </div>
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <figure className="min-w-0">
              <Image
                src="/images/ro/engineer-using-app.webp"
                alt={visuals.photo.alt}
                width={1672}
                height={941}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="h-auto w-full rounded-[28px] border border-white/10 object-contain"
              />
              <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                {visuals.photo.caption}
              </figcaption>
            </figure>
            <div className="grid items-start gap-8">
              <ol className="grid gap-3">
                {engineerPoints.map((point, index) => {
                  const Icon = [Smartphone, ClipboardCheck, Check][index] ?? Smartphone
                  return (
                    <li key={point.title} className="flex gap-4 rounded-[24px] border border-white/10 bg-white/[0.05] p-5">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#67f3bd] text-[#06271f]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-extrabold">{point.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300">{point.copy}</p>
                      </div>
                    </li>
                  )
                })}
              </ol>
              <div className="grid items-start gap-8 sm:grid-cols-2 lg:grid-cols-1">
                <EngineerPhoneMock copy={visuals} people={people} />
                <JobCardMock copy={visuals} tone="dark" people={people} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl font-heading text-3xl font-extrabold leading-[1.05] tracking-[-0.045em] text-slate-950 sm:text-5xl">
            {copy.manualTitle}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">{copy.manualLede}</p>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <article className="rounded-[28px] border border-[#bcebd8] bg-[#e9faf3] p-6 sm:p-8">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#087c5a]">{chrome.manualKicker}</p>
              <ul className="mt-6 space-y-3 text-sm font-semibold text-slate-700">
                {chrome.manualPoints.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#087c5a]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="rounded-[28px] border border-slate-200 bg-white p-6 sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-700">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-6 text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500">{chrome.whatsappKicker}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">{chrome.whatsappBody}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#061722] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#9af3c1]">{copy.dayEyebrow}</p>
            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-5xl">{copy.dayTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">{copy.dayLede}</p>
          </div>
          <ol className="space-y-3">
            {copy.day.map((step, index) => (
              <li key={step.title} className="flex gap-4 rounded-[22px] border border-white/10 bg-white/[0.05] p-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#67f3bd] text-xs font-extrabold text-[#06271f]">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-white">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#087c5a]">LeadBuddie RO</p>
          <h2 className="mt-4 max-w-3xl font-heading text-3xl font-extrabold leading-[1.05] tracking-[-0.045em] text-slate-950 sm:text-5xl">
            {copy.pricingTitle}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">{copy.pricingLede}</p>
          <p className="mt-4 max-w-3xl text-base font-extrabold text-slate-950">{chrome.priceLine}</p>
          <ul className="mt-8 grid gap-3 lg:grid-cols-3">
            {[chrome.starterBlurb, chrome.growthBlurb, chrome.scaleBlurb].map((item) => (
              <li key={item} className="rounded-[24px] border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-700">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-600">{chrome.excelNote}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <SignupLink href={signupHref}>{chrome.cta}</SignupLink>
            <Link href={RO_PRICING_PATH} className="inline-flex items-center text-sm font-extrabold text-[#087c5a] underline-offset-2 hover:underline">
              {chrome.pricing}
            </Link>
          </div>
        </div>
      </section>

      <section id="cities" className="scroll-mt-24 bg-[#eaf3f0] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-heading text-3xl font-extrabold tracking-[-0.04em] text-slate-950 sm:text-4xl">{alsoLabel}</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            <li>
              <Link href={parentPath} className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-extrabold text-slate-900 hover:border-[#087c5a] hover:text-[#087c5a]">
                {chrome.parent}
              </Link>
            </li>
            <li>
              <Link href={RO_PRICING_PATH} className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-extrabold text-slate-900 hover:border-[#087c5a] hover:text-[#087c5a]">
                {chrome.pricing}
              </Link>
            </li>
            <li>
              <Link href={RO_AMC_PATH} className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-extrabold text-slate-900 hover:border-[#087c5a] hover:text-[#087c5a]">
                {chrome.amcGuide}
              </Link>
            </li>
            <li>
              <Link href={RO_DUE_PATH} className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-extrabold text-slate-900 hover:border-[#087c5a] hover:text-[#087c5a]">
                {chrome.dueGuide}
              </Link>
            </li>
          </ul>
          {nearby.length > 0 ? (
            <div className="mt-10">
              <h3 className="text-xl font-extrabold text-slate-950">{copy.nearbyTitle}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">{copy.nearbyLede}</p>
              <ul className="mt-5 flex flex-wrap gap-3">
                {nearby.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex rounded-full bg-[#06271f] px-4 py-2 text-sm font-extrabold text-white hover:bg-[#087c5a]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-slate-200 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-heading text-3xl font-extrabold tracking-[-0.04em] text-slate-950 sm:text-4xl">
            {copy.faqTitle}
          </h2>
          <p className="mt-3 text-center text-sm text-slate-600">
            {copy.faqLede}{' '}
            <a className="font-bold text-[#087c5a] underline-offset-2 hover:underline" href={`mailto:${SUPPORT_EMAIL}`}>
              {chrome.support}
            </a>
          </p>
          <div className="mt-8">
            <FAQAccordion items={copy.faq} reveal={false} />
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#092331] px-6 py-14 text-center text-white sm:px-12 sm:py-16">
          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-5xl">
            {copy.finalTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">{copy.finalLede}</p>
          <div className="mt-8 flex justify-center">
            <SignupLink href={signupHref} tone="dark">
              {chrome.cta}
            </SignupLink>
          </div>
        </div>
      </section>
    </>
  )
}
