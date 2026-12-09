import { GROWTH_FREE_LINE, PUBLIC_MONTHLY, STARTER_NAME } from '@/lib/public-pricing'

export const BRAND = {
  name: 'LeadBuddie',
  tagline: 'Your AI Sales Employee for WhatsApp — built for growing businesses',
  company: 'Hutliv Technologies LLP',
  founded: 2025,
} as const

export const CONTACT = {
  general: 'hello@hutliv.com',
  support: 'hello@hutliv.com',
  // Official LeadBuddie WhatsApp + call number. If customers WhatsApp this number, they reach
  // the LeadBuddie team. Keep display + URL in sync — Google's tel: handler uses the display
  // string; wa.me uses the digits-only country-code-prefixed form.
  phone: '+91 88707 33673',
  address: 'India',
  /** WhatsApp link for "Chat on WhatsApp" CTA */
  whatsappUrl: 'https://wa.me/918870733673',
} as const

/** Public Google Play listing for com.hutliv.leadbuddie. */
export const PLAY_STORE = {
  url: 'https://play.google.com/store/apps/details?id=com.hutliv.leadbuddie',
  appName: 'LeadBuddie',
  developer: 'Hutliv Technologies LLP',
} as const

export const NAVIGATION = [
  { name: 'Product', href: '/product' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Demo', href: '/demo' },
  { name: 'Blog', href: '/blog' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
] as const

export const LEGAL_LINKS = [
  { name: 'Privacy Policy', href: '/privacy-policy' },
  { name: 'Terms of Service', href: '/terms' },
  { name: 'Refund Policy', href: '/refund-policy' },
  { name: 'Shipping Policy', href: '/shipping-policy' },
  { name: 'Data Deletion Instructions', href: '/data-deletion-instructions' },
] as const

// Features shown on /features. Reordered to lead with Buddie (the AI Sales Employee) since
// that's the headline value-prop after V1 ship — replies, sends brochures, follows up,
// escalates. The old "AI Reply Copilot" entry is retired (it described V0's manual
// click-to-suggest; the product now auto-acts within owner-chosen autonomy bounds). Mirror
// the live product so the marketing page never overpromises.
export const FEATURES = [
  {
    id: 'buddie-ai-sales-employee',
    title: 'Buddie — your AI sales employee',
    description: 'When enabled for your plan and business rules, Buddie can reply to WhatsApp enquiries, share approved product information, and help your team follow up on quiet leads.',
    icon: 'Sparkles',
  },
  {
    id: 'train-buddie',
    title: 'Train Buddie by chat or voice',
    description: 'Teach Buddie in plain language by text or voice: what to answer, what to ask, and what it should not promise. Review the proposed changes before they go live.',
    icon: 'GraduationCap',
  },
  {
    id: 'ai-product-builder',
    title: 'Create products with AI',
    description: 'On Growth and Scale, describe what you sell in one sentence. Buddie prepares a product or service draft for you to review before anything is saved.',
    icon: 'PackagePlus',
  },
  {
    id: 'one-tap-bookings-quotes',
    title: 'One-tap bookings & quotes',
    description: 'Instead of a long back-and-forth, Buddie can send a tap-to-fill card in WhatsApp so your team receives a complete, structured booking or quote request.',
    icon: 'ListChecks',
  },
  {
    id: 'voice-notes-transcription',
    title: 'Understands and replies in voice',
    description: 'Buddie understands customer voice notes, captures the details on a request, and on Growth and Scale can reply with a natural voice note in English, Hindi, Tamil or Malayalam.',
    icon: 'Mic',
  },
  {
    id: 'multilingual-translation',
    title: 'Language-aware replies and inbox translation',
    description: 'Buddie can match the customer\'s language and script, including commonly used Indian languages. Inbox translation is available where supported.',
    icon: 'Languages',
  },
  {
    id: 'autonomy-modes',
    title: 'Automatic replies with business controls',
    description: 'Buddie replies on its own, but only within what you have approved. Pause a delicate conversation, stop a follow-up, or step in yourself whenever you want to.',
    icon: 'Hand',
  },
  {
    id: 'amc-renewal-reminders',
    title: 'Pre-filled AMC reminders',
    description: 'Buddie opens a pre-filled WhatsApp message 60, 30, 15 and 7 days before an AMC runs out. The owner taps Send. How many reminders you get depends on your plan.',
    icon: 'RefreshCcw',
  },
  {
    id: 'winback-lapsed-amc',
    title: 'Win back lapsed AMCs',
    description: 'Customers whose AMC already lapsed get their own win-back message, ready for you to check before it goes.',
    icon: 'RefreshCcw',
  },
  {
    id: 'revive-dormant-leads',
    title: 'Revive dormant leads',
    description: 'Leads who went quiet get one polite nudge instead of being forgotten. Buddie prepares the message, it opens pre-filled in WhatsApp, and the owner taps Send.',
    icon: 'Clock',
  },
  {
    id: 'followup-automation',
    title: 'Day 1/3/7 & Quiet-lead Follow-ups',
    description: 'A nudge on day 1, day 3 and day 7 for leads who went quiet — and you can pause, mute or take over any conversation at any time.',
    icon: 'Zap',
  },
  {
    id: 'approval-desk',
    title: 'Approval Desk & Full History',
    description: 'Review, edit and send Buddie drafts in one place, with a visible history of recent activity.',
    icon: 'CheckCircle2',
  },
  {
    id: 'no-invent-guardrail',
    title: 'It will not invent a price',
    description: 'Buddie only says what you have told it. If a price or a fact is missing, it brings your team in — and you can take over a chat any time to stop automatic replies.',
    icon: 'ShieldCheck',
  },
  {
    id: 'chat-inbox',
    title: 'Unified Inbox (WhatsApp + Instagram)',
    description: 'Bring connected WhatsApp and Instagram conversations into one inbox, with lead context, ownership and next actions.',
    icon: 'MessageSquare',
  },
  {
    id: 'lead-crm',
    title: 'Lead CRM with dashboard suggestions',
    description: 'Status, tags and AMC details right next to the chat, and a dashboard that tells you which customers are waiting on you today.',
    icon: 'Kanban',
  },
  {
    id: 'safe-whatsapp',
    title: 'WhatsApp policy controls',
    description: 'LeadBuddie connects to WhatsApp Business services and provides controls for templates, campaigns and customer messaging. You remain responsible for consent and compliance with WhatsApp policies.',
    icon: 'ShieldCheck',
  },
] as const

// Plan feature lists shown on /pricing. These mirror the live product tiers and must not drift
// from them: Free has no WhatsApp number and no Buddie, Starter adds Buddie replies but no
// catalogue or campaigns, Growth is the full system of record for a water-treatment business, and
// Scale is the only tier where Buddie does the chasing itself (shown as "Autopilot" to
// water-treatment businesses). Keep limits and conditions explicit — a plan never bypasses
// WhatsApp template, consent or policy rules. Verified against the product's plan config, Sep 2026.
export const PLAN_VISIBLE_FEATURES: Record<string, string[]> = {
  basic: [
    'Manually add and organise up to 10 leads',
    '1 pipeline · 3 stages',
    'No connected WhatsApp number or Buddie AI',
    'No product catalog, bookings or campaigns',
  ],
  starter: [
    'Buddie auto-replies to WhatsApp enquiries — up to 100 AI replies a day',
    'Understands customer voice notes',
    '1 WhatsApp number · 2 team members',
    'Lead statuses, notes and manual follow-up reminders',
    'No product catalog, Booking Agent, follow-ups or campaigns',
  ],
  growth: [
    'Everything in Starter, plus:',
    'Buddie Auto mode and configurable follow-up nudges',
    'Buddie Voice — replies with a natural voice note · 60 min/month',
    'AI product builder — describe an item and review the draft before saving',
    'Product Awareness Agent — shares approved product details and assets, and can offer a booking request',
    'Booking Agent — captures booking requests for demos, callbacks and site visits in chat',
    'Products & Services catalog (up to 20 products)',
    '2 WhatsApp numbers · 5 team members',
    'WhatsApp campaigns · 3/month (up to 3,000 recipients) + asset library',
    'Water treatment: run the whole service business — customers, installed units, service due, visits and AMC renewals',
    'Win back lapsed AMCs and nudge leads who went quiet',
  ],
  scale: [
    'Everything in Growth, plus:',
    'Water treatment — Autopilot: Buddie chases the renewals, books the service from a customer’s reply, assigns the engineer and follows up on payment. Your team handles the exceptions.',
    'An evening summary of anything that needs you tomorrow',
    '5 WhatsApp numbers · 10 team members',
    'Unlimited products & ad → product mappings',
    'Campaigns · 20/month · 50,000 recipients · scheduling, auto-retry & analytics',
    'Team performance analytics',
    'Buddie Voice · 200 min/month · choose from 4 voices',
    'Priority support',
  ],
} as const

// Public monthly prices. Same ladder for every business: Starter (LeadBuddie Lite),
// Growth and Scale. Growth is highlighted as recommended. No yearly total and no
// later-year rate — those were not confirmed.
export const PRICING_PLANS = [
  {
    id: 'basic',
    name: 'Free',
    price: 0,
    currency: '₹',
    period: 'month',
    description: 'See your WhatsApp leads in one inbox. Manual replies — Buddie not included.',
    features: PLAN_VISIBLE_FEATURES.basic,
    cta: 'Start Free',
    highlighted: false,
  },
  {
    id: 'starter_v3',
    name: STARTER_NAME,
    price: PUBLIC_MONTHLY.starter,
    currency: '₹',
    period: 'month',
    description: 'Buddie auto-replies to WhatsApp enquiries — up to 100 AI replies a day.',
    features: PLAN_VISIBLE_FEATURES.starter,
    cta: 'Get started',
    highlighted: false,
  },
  {
    id: 'growth_v2',
    name: 'Growth',
    price: PUBLIC_MONTHLY.growth,
    currency: '₹',
    period: 'month',
    description: 'Run your service business here — product-aware replies, booking requests, follow-ups, AMC renewals and campaigns.',
    features: PLAN_VISIBLE_FEATURES.growth,
    cta: 'Get started',
    highlighted: true,
  },
  {
    id: 'scale',
    name: 'Scale',
    price: PUBLIC_MONTHLY.scale,
    currency: '₹',
    period: 'month',
    description: 'Buddie does the chasing, not just the reminding. Shown as Autopilot for water-treatment businesses.',
    features: PLAN_VISIBLE_FEATURES.scale,
    cta: 'Get started',
    highlighted: false,
  },
] as const

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: 'Create your workspace',
    description: `${GROWTH_FREE_LINE} No credit card is required, and the account falls back to the Free plan unless you choose a paid plan.`,
    icon: 'UserPlus',
  },
  {
    step: 2,
    title: 'Connect your WhatsApp Business number',
    description: 'Follow the guided Meta connection flow. New supported conversations can appear in LeadBuddie after the number is connected.',
    icon: 'Link',
  },
  {
    step: 3,
    title: 'Give Buddie the business basics',
    description: 'Paste the important information or import it from your website, then review what Buddie found: business scope, services, prices, rules and restrictions.',
    icon: 'BookOpen',
  },
  {
    step: 4,
    title: 'Define what happens after interest',
    description: 'Add at least one product or service and choose the useful outcome: answer only, quote request, booking request, order request or team handover. Set the details Buddie should collect.',
    icon: 'ListChecks',
  },
  {
    step: 5,
    title: 'Test each customer journey',
    description: 'Use the practice chat to try real enquiries, confirm the questions and handover, and correct the business knowledge before customers see it.',
    icon: 'MessagesSquare',
  },
  {
    step: 6,
    title: 'Choose the operating mode',
    description: 'Start in Watch or Approval if you want review, or enable Auto for eligible actions when you are satisfied with the test. Plan limits and WhatsApp rules still apply.',
    icon: 'ShieldCheck',
  },
  {
    step: 7,
    title: 'Receive a request your team can finish',
    description: 'Buddie collects the configured details and creates a clear quote, booking, order or handover request. Your team confirms the final business action.',
    icon: 'CheckCircle',
  },
] as const

export const COMPLIANCE_STATEMENTS = [
  'We help you manage and organize WhatsApp leads',
  'We receive leads from your WhatsApp Business number',
  'We organize conversations in a CRM',
  'We generate AI insights from conversations',
  'Businesses must use approved templates, consent and policy-compliant messaging',
  'Service providers process data only as described in our Privacy Policy',
  'Owners remain responsible for consent and WhatsApp Business Policy compliance',
] as const

// Only the verified, consented customer quote below may be displayed. Add no further
// testimonial without a source record and explicit permission.
export const TESTIMONIALS = [
  {
    quote: 'Handling more than 100 leads per day was very time-consuming. After LeadBuddie, responses and follow-ups became much easier.',
    author: 'Master Water Purifier',
    company: 'Master Water Purifier',
    location: 'London, UK',
    rating: 5,
    metrics: {
      primary: '100+',
      primaryLabel: 'leads per day',
      secondary: 'Easier',
      secondaryLabel: 'follow-ups',
    },
  },
] as const

export const SEO = {
  title: 'LeadBuddie for RO & Water-Treatment Service Businesses',
  description:
    'RO and water-treatment service software for businesses across India. Your customers, AMC renewals, filter changes, technician jobs and WhatsApp reminders.',
  keywords:
    'water purifier service management software, RO service management software India, water treatment business software, AMC renewal software India, water purifier dealer software, service due management software, RO service CRM, AMC reminder app India, travel agency software India, retail business software India, WhatsApp CRM India, WhatsApp automation for business',
} as const

/** Social proof stats for homepage (CustomerProofSection)
 * NOTE: leadsManaged + businessesOnboarded are aggregate numbers across the
 * platform. Founder: update these to match actual production figures. */
export const SOCIAL_PROOF_STATS = {
  leadsManaged: '5000+',
  businessesOnboarded: '20+',
  trustLine: 'Built for service and repair teams — more growing businesses onboarding',
} as const
