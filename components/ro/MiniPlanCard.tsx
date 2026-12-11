import { Check } from 'lucide-react'
import { MINI_PLAN_COPY, MINI_SIGNUP_EN, MINI_SIGNUP_TA, miniWhatsappDemoUrl } from '@/lib/ro/mini-plan'

type Props = {
  locale: 'en' | 'ta'
  className?: string
}

export function MiniPlanCard({ locale, className = '' }: Props) {
  const copy = MINI_PLAN_COPY[locale]
  const signupUrl = locale === 'ta' ? MINI_SIGNUP_TA : MINI_SIGNUP_EN
  const demoUrl = miniWhatsappDemoUrl(locale)

  return (
    <article
      className={`flex flex-col rounded-[24px] border border-slate-200 bg-white p-5 text-slate-950 shadow-sm sm:p-6 ${className}`}
    >
      <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#087c5a]">{copy.tagline}</p>
      <h3 className="mt-1 font-heading text-2xl font-extrabold tracking-[-0.04em]">{copy.name}</h3>
      <p className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.04em] text-[#087c5a]">{copy.priceLabel}</p>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">{copy.line}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate-700">
        {copy.features.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#087c5a]" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <a
          href={signupUrl}
          className="inline-flex flex-1 items-center justify-center rounded-full bg-[#06271f] px-4 py-3 text-center text-sm font-extrabold text-white transition hover:bg-[#087c5a]"
        >
          {copy.primaryCta}
        </a>
        <a
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center rounded-full border border-slate-300 px-4 py-3 text-center text-sm font-extrabold text-slate-900 transition hover:border-[#087c5a] hover:text-[#087c5a]"
        >
          {copy.secondaryCta}
        </a>
      </div>
      <p className="mt-4 text-xs font-bold leading-relaxed text-slate-800">{copy.guaranteeHeading}</p>
      <p className="mt-1 text-xs leading-relaxed text-slate-600">{copy.guaranteeBody}</p>
      <p className="mt-2 text-[11px] text-slate-500">{copy.whatsAppNote}</p>
    </article>
  )
}