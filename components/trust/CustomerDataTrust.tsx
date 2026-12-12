import Link from 'next/link'
import { CUSTOMER_DATA_TRUST } from '@/lib/customer-data-trust'
import { cn } from '@/lib/utils'

type CustomerDataTrustProps = {
  compact?: boolean
  tone?: 'light' | 'dark'
  /** `columns` sits the three promises side by side from the small breakpoint up. `stack` keeps them in one column for narrow spots such as the footer and the mobile menu. */
  layout?: 'columns' | 'stack'
  showPolicyLink?: boolean
  id?: string
  className?: string
}

const { label, points, policy, policyHref } = CUSTOMER_DATA_TRUST

export function CustomerDataTrust({
  compact = false,
  tone = 'light',
  layout = 'columns',
  showPolicyLink = true,
  id,
  className,
}: CustomerDataTrustProps) {
  const dark = tone === 'dark'

  const promise = (
    <aside
      id={id}
      data-customer-data-trust=""
      aria-label="Customer data promise"
      className={cn(
        'lb-trust w-full max-w-full scroll-mt-28 rounded-2xl border px-4 py-3.5 text-left break-words',
        dark
          ? 'border-white/15 bg-white/[0.06]'
          : 'border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.04)]',
        className,
      )}
    >
      <p
        className={cn(
          'text-[10px] font-extrabold uppercase tracking-[0.14em]',
          dark ? 'text-[#a6cfff]' : 'text-[#1258f6]',
        )}
      >
        <span lang="en">{label.en}</span>
      </p>
      <p
        lang="hi"
        className={cn(
          'mt-1 font-hindi text-[13px] font-semibold leading-relaxed',
          dark ? 'text-slate-100' : 'text-slate-800',
        )}
      >
        {label.hi}
      </p>
      <p
        lang="ta"
        className={cn(
          'mt-0.5 font-tamil text-[13px] font-semibold leading-relaxed',
          dark ? 'text-slate-100' : 'text-slate-800',
        )}
      >
        {label.ta}
      </p>

      <ul className={cn('lb-trust-points', layout === 'columns' && 'is-columns')}>
        {points.map((point) => (
          <li key={point.en} className={cn('rounded-xl px-3 py-2.5', dark ? 'bg-black/20' : 'bg-[#f4f8ff]')}>
            <p
              lang="en"
              className={cn('text-sm font-semibold leading-snug', dark ? 'text-white' : 'text-slate-950')}
            >
              {point.en}
            </p>
            <p
              lang="hi"
              className={cn(
                'mt-1.5 font-hindi text-[13px] leading-relaxed',
                dark ? 'text-slate-300' : 'text-slate-700',
              )}
            >
              {point.hi}
            </p>
            <p
              lang="ta"
              className={cn(
                'mt-1 font-tamil text-[13px] leading-relaxed',
                dark ? 'text-slate-300' : 'text-slate-700',
              )}
            >
              {point.ta}
            </p>
          </li>
        ))}
      </ul>

      {showPolicyLink ? (
        <p className="mt-3 text-xs font-semibold leading-relaxed">
          <Link
            href={policyHref}
            className={cn('underline-offset-2 hover:underline', dark ? 'text-[#a6cfff]' : 'text-[#1258f6]')}
          >
            <span lang="en">{policy.en}</span>
            <span aria-hidden="true"> · </span>
            <span lang="hi" className="font-hindi">
              {policy.hi}
            </span>
            <span aria-hidden="true"> · </span>
            <span lang="ta" className="font-tamil">
              {policy.ta}
            </span>
          </Link>
        </p>
      ) : null}
    </aside>
  )

  if (!compact) return promise
  return (
    <details className="data-disclosure mt-5">
      <summary className="cursor-pointer text-sm font-semibold text-brand">
        <span lang="en">{label.en}</span> · <span lang="hi">{label.hi}</span> ·{' '}
        <span lang="ta">{label.ta}</span>
      </summary>
      {promise}
    </details>
  )
}
