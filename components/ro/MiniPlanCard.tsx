import Link from 'next/link'
import { Check } from 'lucide-react'
import { MINI_COPY, MINI_SIGNUP_URL } from '@/lib/ro/mini-plan'

export function MiniPlanCard({ locale = 'en' }: { locale?: keyof typeof MINI_COPY }) {
  const content = MINI_COPY[locale]

  return (
    <article className="flex flex-col rounded-[28px] border border-slate-200 bg-white p-6 text-slate-950 shadow-sm">
      <h3 className="font-heading text-3xl font-extrabold tracking-tight">Mini</h3>
      <p className="mt-3 font-heading text-2xl font-extrabold text-brand">{content.price}</p>
      <p className="mt-4 text-sm leading-relaxed text-slate-700">{content.intro}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate-700">
        {content.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">{content.limit}</p>
      <div className="mt-auto flex flex-col gap-2 pt-6">
        <a href={MINI_SIGNUP_URL} className="inline-flex justify-center rounded-full bg-brand px-4 py-3 text-sm font-extrabold text-white">
          {content.signup}
        </a>
        <Link href="/demo" className="inline-flex justify-center rounded-full border border-slate-300 px-4 py-3 text-sm font-extrabold text-slate-900">
          {content.demo}
        </Link>
      </div>
    </article>
  )
}
