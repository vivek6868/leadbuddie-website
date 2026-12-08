import type { RoFaq } from './types'

export type IndiaCityCopy = {
  title: string
  description: string
  keywords: string
  eyebrow: string
  h1: string
  lede: string
  intro: string
  trust: string[]
  localTitle: string
  localParagraphs: string[]
  points: { title: string; copy: string }[]
  audiences: { title: string; copy: string }[]
  duesCopy: string
  amcCopy: string
  dayTitle: string
  day: { title: string; copy: string }[]
  engineerLede: string
  manualLede: string
  faq: RoFaq[]
  nearbyTitle: string
  nearbyLede: string
  finalTitle: string
  finalLede: string
}
