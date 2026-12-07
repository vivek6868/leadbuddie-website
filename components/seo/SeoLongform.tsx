import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { FAQAccordion } from '@/components/ui/FAQAccordion'
import { APP_URL, RO_PATH, RO_PRICING_PATH } from '@/lib/ro/paths'
import type { SeoBlock, SeoPageContent } from '@/lib/seo-pages/types'

function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = []
  const linkPattern = /\[([^\]]+)\]\(([^)\s]+)\)/g
  let last = 0
  let key = 0
  for (const match of text.matchAll(linkPattern)) {
    const index = match.index ?? 0
    if (index > last) parts.push(text.slice(last, index))
    const label = match[1]
    const href = match[2]
    const className = 'font-bold text-[#087c5a] underline underline-offset-2'
    if (href.startsWith('https://') || href.startsWith('http://')) {
      parts.push(
        <a key={key++} href={href} className={className} rel="noopener noreferrer" target="_blank">
          {label}
        </a>,
      )
    } else if (href.startsWith('/')) {
      parts.push(
        <Link key={key++} href={href} className={className}>
          {label}
        </Link>,
      )
    } else {
      parts.push(match[0])
    }
    last = index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

function Block({ block }: { block: SeoBlock }) {
  if (block.type === 'p') {
    return (
      <p>
        <RichText text={block.text} />
      </p>
    )
  }
  if (block.type === 'h2') {
    return (
      <h2
        id={block.id}
        className="scroll-mt-28 pt-6 font-heading text-2xl font-extrabold tracking-[-0.04em] text-slate-950 sm:text-3xl"
      >
        {block.text}
      </h2>
    )
  }
  if (block.type === 'ul') {
    return (
      <ul className="list-disc space-y-2 pl-5">
        {block.items.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    )
  }
  if (block.type === 'callout') {
    return (
      <aside className="rounded-[24px] border border-[#bcebd8] bg-[#e9faf3] p-5">
        <p className="text-sm font-extrabold text-[#0b3c31]">{block.title}</p>
        <p className="mt-2 text-sm leading-relaxed text-[#24584a]">
          <RichText text={block.text} />
        </p>
      </aside>
    )
  }
  if (block.type === 'table') {
    const captionId = `compare-${block.caption.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`
    return (
      <div className="overflow-hidden rounded-[24px] border border-slate-200">
        <p id={captionId} className="border-b border-slate-200 px-4 py-3 text-left text-xs font-extrabold uppercase tracking-[0.12em] text-slate-500">
          {block.caption}
        </p>
        <div role="table" aria-labelledby={captionId} className="text-left text-sm">
          <div role="row" className="hidden bg-slate-50 text-slate-900 md:grid md:grid-cols-[9.5rem_1fr_1fr]">
            {block.headers.map((header) => (
              <div key={header} role="columnheader" className="px-4 py-3 font-bold">
                {header}
              </div>
            ))}
          </div>
          {block.rows.map((row) => (
            <div
              key={row[0]}
              role="row"
              className="grid gap-3 border-t border-slate-100 px-4 py-4 md:grid-cols-[9.5rem_1fr_1fr] md:gap-0 md:px-0 md:py-0"
            >
              <div role="rowheader" className="font-bold text-slate-950 md:px-4 md:py-3">
                {row[0]}
              </div>
              {row.slice(1).map((cell, index) => (
                <div key={`${row[0]}-${index}`} role="cell" className="text-slate-700 md:px-4 md:py-3">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-slate-500 md:hidden">
                    {block.headers[index + 1]}
                  </p>
                  <div className="mt-1 leading-relaxed md:mt-0">
                    <RichText text={cell} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    )
  }
  if (block.type === 'choices') {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {block.items.map((item) => (
          <article key={item.title} className="flex flex-col rounded-[24px] border border-slate-200 bg-white p-5">
            <h3 className="font-heading text-lg font-extrabold tracking-[-0.03em] text-slate-950">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              <RichText text={item.text} />
            </p>
            {item.external ? (
              <a
                href={item.href}
                className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[#087c5a]"
                rel="noopener noreferrer"
                target="_blank"
              >
                {item.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <Link href={item.href} className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-[#087c5a]">
                {item.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </article>
        ))}
      </div>
    )
  }
  return (
    <section>
      <p>{block.intro}</p>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        {block.items.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="font-semibold text-[#087c5a] underline underline-offset-2" rel="noopener noreferrer" target="_blank">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function SeoLongform({ page }: { page: SeoPageContent }) {
  return (
    <>
      <section className="bg-[#061722] px-4 pb-14 pt-28 text-white sm:px-6 md:pt-36 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#9af3c1]">{page.eyebrow}</p>
          {page.alternate ? (
            <p className="mt-4">
              <Link
                href={page.alternate.href}
                hrefLang={page.alternate.hrefLang}
                className="text-sm font-bold text-[#9af3c1] underline underline-offset-2"
              >
                {page.alternate.label}
              </Link>
            </p>
          ) : null}
          <h1 className="mt-4 font-heading text-[2.1rem] font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-5xl">
            {page.h1}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">{page.lede}</p>
          <a
            href={APP_URL}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#67f3bd] px-5 py-3.5 text-sm font-extrabold text-[#06271f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            {page.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <article className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'LeadBuddie RO', href: RO_PATH },
              { label: page.crumb },
            ]}
          />
          <div className="space-y-5 text-base leading-relaxed text-slate-700">
            {page.blocks.map((block, index) => (
              <Block key={block.type === 'h2' ? block.id : `${block.type}-${index}`} block={block} />
            ))}
          </div>

          <h2 className="mt-14 font-heading text-2xl font-extrabold tracking-[-0.04em] text-slate-950">{page.faqTitle}</h2>
          <div className="mt-5">
            <FAQAccordion items={page.faq} reveal={false} />
          </div>

          <div className="mt-12 rounded-[28px] bg-[#06271f] p-6 text-white sm:p-8">
            <h2 className="font-heading text-2xl font-extrabold tracking-[-0.04em]">{page.ctaTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {page.ctaBody}{' '}
              <Link href={RO_PRICING_PATH} className="font-bold text-[#9af3c1] underline underline-offset-2">
                {page.pricingLabel}
              </Link>
              .
            </p>
            <a
              href={APP_URL}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#67f3bd] px-5 py-3.5 text-sm font-extrabold text-[#06271f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              {page.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <nav className="mt-10" aria-label={page.relatedTitle}>
            <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-slate-500">{page.relatedTitle}</h2>
            <ul className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {page.related.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#087c5a] hover:text-[#087c5a]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </article>
    </>
  )
}
