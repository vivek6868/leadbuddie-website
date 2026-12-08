import type { RoCapability, RoFaq } from './types'

export type RoCityCopy = {
  title: string
  description: string
  keywords: string
  eyebrow: string
  h1: string
  lede: string
  intro: string
  trust: string[]
  localEyebrow: string
  localTitle: string
  localParagraphs: string[]
  localPoints: { title: string; copy: string }[]
  audienceEyebrow: string
  audienceTitle: string
  audienceLede: string
  audiences: { title: string; copy: string }[]
  capabilityEyebrow: string
  capabilityTitle: string
  capabilityLede: string
  capabilities: { id: RoCapability['id']; title: string; copy: string }[]
  dayEyebrow: string
  dayTitle: string
  dayLede: string
  day: { title: string; copy: string }[]
  engineerTitle: string
  engineerLede: string
  manualTitle: string
  manualLede: string
  pricingTitle: string
  pricingLede: string
  faqTitle: string
  faqLede: string
  faq: RoFaq[]
  nearbyTitle: string
  nearbyLede: string
  finalTitle: string
  finalLede: string
}
