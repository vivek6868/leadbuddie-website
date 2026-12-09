export type SeoFaq = {
  question: string
  answer: string
}

export type SeoChoice = {
  title: string
  text: string
  href: string
  label: string
  external?: boolean
}

export type SeoBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'callout'; title: string; text: string }
  | { type: 'table'; caption: string; headers: string[]; rows: string[][] }
  | { type: 'choices'; items: SeoChoice[] }
  | { type: 'sources'; intro: string; items: { label: string; href: string }[] }

export type SeoAlternate = {
  href: string
  label: string
  hrefLang: string
}

export type SeoPageContent = {
  path: string
  metaTitle: string
  metaDescription: string
  keywords: string
  crumb: string
  eyebrow: string
  h1: string
  lede: string
  cta: string
  ctaTitle: string
  ctaBody: string
  pricingLabel: string
  faqTitle: string
  relatedTitle: string
  alternate?: SeoAlternate
  blocks: SeoBlock[]
  faq: SeoFaq[]
  related: { href: string; label: string }[]
}
