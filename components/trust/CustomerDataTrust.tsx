import Link from 'next/link'
import { CUSTOMER_DATA_TRUST } from '@/lib/customer-data-trust'
import { cn } from '@/lib/utils'

type CustomerDataTrustProps = {
  tone?: 'light' | 'dark'
  /** `columns` sits the three promises side by side from the small breakpoint up. `stack` keeps them in one column for narrow spots such as the footer and the mobile menu. */
  layout?: 'columns' | 'stack'
  showPolicyLink?: boolean
  id?: string
  className?: string
}

const { label, points, policy, policyHref } = CUSTOMER_DATA_TRUST

export function CustomerDataTrust({
  tone = 'light',
  layout = 'columns',
  showPolicyLink = true,
  id,
  className,
}: CustomerDataTrustProps) {
  const dark = tone === 'dark'

  return (
    <aside
      id={id}
      data-customer-data-trust=""
      aria-label="Customer data promise"
      className={cn(
        'lb-trust w-full max-w-full scroll-mt-28 rounded-2xl border px-4 py-3.5 text-left [overflow-wrap:anywhere]',
        dark
          ? 'border-white/15 bg-white/[0.06]'
          : 'border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.04)]',
        className,
      )}
    >
      <p className={cn('text-[10px] font-extrabold uppercase tracking-[0.14em]', dark ? 'text-[#9af3c1]' : 'text-[#087c5a]')}>
        <span lang="en">{label.en}</span>
      </p>
      <p lang="hi" className={cn('mt-1 font-hindi text-[13px] font-semibold leading-relaxed', dark ? 'text-slate-100' : 'text-slate-800')}>
        {label.hi}
      </p>
      <p lang="ta" className={cn('mt-0.5 font-tamil text-[13px] font-semibold leading-relaxed', dark ? 'text-slate-100' : 'text-slate-800')}>
        {label.ta}
      </p>

      <ul className={cn('lb-trust-points', layout === 'columns' && 'is-columns')}>
        {points.map((point) => (
          <li key={point.en} className={cn('rounded-xl px-3 py-2.5', dark ? 'bg-black/20' : 'bg-[#f4fbf7]')}>
            <p lang="en" className={cn('text-sm font-semibold leading-snug', dark ? 'text-white' : 'text-slate-950')}>
              {point.en}
            </p>
            <p lang="hi" className={cn('mt-1.5 font-hindi text-[13px] leading-relaxed', dark ? 'text-slate-300' : 'text-slate-700')}>
              {point.hi}
            </p>
            <p lang="ta" className={cn('mt-1 font-tamil text-[13px] leading-relaxed', dark ? 'text-slate-300' : 'text-slate-700')}>
              {point.ta}
            </p>
          </li>
        ))}
      </ul>

      {showPolicyLink ? (
        <p className="mt-3 text-xs font-semibold leading-relaxed">
          <Link
            href={policyHref}
            className={cn(
              'underline-offset-2 hover:underline',
              dark ? 'text-[#9af3c1]' : 'text-[#087c5a]',
            )}
          >
            <span lang="en">{policy.en}</span>
            <span aria-hidden="true"> · </span>
            <span lang="hi" className="font-hindi">{policy.hi}</span>
            <span aria-hidden="true"> · </span>
            <span lang="ta" className="font-tamil">{policy.ta}</span>
          </Link>
        </p>
      ) : null}
    </aside>
  )
}
