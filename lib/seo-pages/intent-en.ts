import {
  RO_AMC_PATH,
  RO_AMC_SOFTWARE_PATH,
  RO_AMC_SOFTWARE_TA_PATH,
  RO_DUE_PATH,
  RO_EXCEL_PATH,
  RO_PATH,
  RO_PRICING_PATH,
  RO_TA_PATH,
  RO_VS_AMCFLOW_PATH,
  RO_VS_SERVEWELL_PATH,
  RO_VS_VYAPAR_PATH,
  RO_WATER_SOFTWARE_PATH,
  RO_WATER_SOFTWARE_TA_PATH,
} from '@/lib/ro/paths'
import { gstInvoiceFaq, leadbuddiePriceParagraph } from '@/lib/seo-pages/facts'
import type { SeoPageContent } from '@/lib/seo-pages/types'

const priceFaq = {
  question: 'What does it cost?',
  answer: leadbuddiePriceParagraph,
}

export const amcSoftwareEn: SeoPageContent = {
  path: RO_AMC_SOFTWARE_PATH,
  metaTitle: 'RO AMC software for Indian dealers | LeadBuddie',
  metaDescription:
    'RO AMC software for dealers who still keep contract dates in Excel. AMC start, end and amount stay on the customer. Starts from ₹999 a month, with 1 month of Growth free.',
  keywords:
    'RO AMC software, RO AMC software India, AMC management software for RO dealers, water purifier AMC software, LeadBuddie RO',
  crumb: 'RO AMC software',
  eyebrow: 'RO AMC software',
  h1: 'RO AMC software',
  lede:
    'RO AMC software has one job: show whose contract ends, for which purifier, and for what amount, before the month gets away from the office.',
  cta: 'Sign up and upload your Excel',
  ctaTitle: 'Open the renewal list from the file you have.',
  ctaBody: 'Every new signup gets 1 month of Growth free. Starts from ₹999.',
  pricingLabel: 'Compare monthly prices',
  faqTitle: 'Questions',
  relatedTitle: 'Related',
  alternate: {
    href: RO_AMC_SOFTWARE_TA_PATH,
    label: 'தமிழில் படிக்க',
    hrefLang: 'ta-IN',
  },
  related: [
    { href: RO_AMC_SOFTWARE_TA_PATH, label: 'RO AMC software in Tamil' },
    { href: RO_WATER_SOFTWARE_PATH, label: 'Water purifier service software' },
    { href: RO_AMC_PATH, label: 'RO AMC renewal tracking' },
    { href: RO_DUE_PATH, label: 'RO service due reminders' },
    { href: RO_EXCEL_PATH, label: 'RO customers from Excel' },
    { href: RO_PRICING_PATH, label: 'LeadBuddie RO pricing' },
    { href: RO_PATH, label: 'LeadBuddie RO' },
    { href: RO_TA_PATH, label: 'LeadBuddie RO in Tamil' },
    { href: RO_VS_SERVEWELL_PATH, label: 'LeadBuddie vs ServeWell' },
    { href: RO_VS_AMCFLOW_PATH, label: 'LeadBuddie vs AMCFlow' },
    { href: RO_VS_VYAPAR_PATH, label: 'LeadBuddie vs Vyapar' },
  ],
  blocks: [
    {
      type: 'p',
      text: 'An annual maintenance contract on an RO is easy to sell and easy to lose. The end date sits in a register, a notebook, or a column nobody filters. The month it expires, the office is on installations and complaints. The customer takes the next service somewhere else, and the amount you already agreed never gets asked for.',
    },
    {
      type: 'p',
      text: '[LeadBuddie RO](/ro) is RO AMC software for dealers, installers, service centres and AMC businesses. AMC start, AMC end and AMC amount stay on the same customer as the purifier and the service history. You can run that list without connecting WhatsApp. Tamil Nadu is a key market. The customer’s home can be anywhere in India. The address and area stay on the record.',
    },
    {
      type: 'h2',
      id: 'what-to-keep',
      text: 'What RO AMC software should keep on the customer',
    },
    {
      type: 'p',
      text: 'A renewal call is short when the record is complete. These are the fields LeadBuddie RO keeps together. They are the same columns as the [sample customer Excel](/ro/excel-customers).',
    },
    {
      type: 'ul',
      items: [
        'Customer name and phone, so the right person is called.',
        'Address and area, so the engineer knows which locality the home is in.',
        'Purifier model and installation date, so the conversation is about their unit.',
        'AMC start, AMC end and AMC amount.',
        'Last service date and next service due. A renewal is easier when the last visit is on the same screen. The day-to-day due list is covered in [service due reminders](/ro/service-due-reminders).',
      ],
    },
    {
      type: 'h2',
      id: 'how-it-runs',
      text: 'How the renewal list actually gets used',
    },
    {
      type: 'p',
      text: 'Sign up and upload the customer Excel you already keep. If the sheet is messy, start from the sample template and copy your rows into those columns. After the import, AMC tracking and renewals live on the customer. The office can see who is coming to an end without opening a second file.',
    },
    {
      type: 'p',
      text: 'Service history and the payment from earlier visits stay on that same record, so the renewal conversation is about a home you already service. A longer walk-through of the same flow is on the [AMC renewal guide](/ro/amc-renewal-tracking).',
    },
    {
      type: 'callout',
      title: 'WhatsApp is not required',
      text: 'Without WhatsApp the whole flow works manually: customers, service due, booking, engineer assignment, job cards, payments and AMC renewals. Connecting WhatsApp opens a pre-filled message for a reminder or a follow-up. The owner taps Send. Conversation charges may apply separately via your Meta account.',
    },
    {
      type: 'h2',
      id: 'price',
      text: 'What it costs',
    },
    {
      type: 'p',
      text: `${leadbuddiePriceParagraph} Monthly prices are on the [RO pricing page](/ro/pricing).`,
    },
    {
      type: 'p',
      text: 'Growth is the plan that includes the LeadBuddie Engineer app: assigned jobs, a digital job card, and job completion on the engineer’s phone. The office still assigns the work. Scale adds more engineer logins, a larger reminder allowance, and priority support. A payment reminder opens as a pre-filled WhatsApp message, and the owner taps Send.',
    },
    {
      type: 'h2',
      id: 'comparisons',
      text: 'If you are comparing other software',
    },
    {
      type: 'p',
      text: 'Three public products come up next to this search. The comparisons cite only what those companies publish, and they say “not listed publicly” where a page is silent. [LeadBuddie vs ServeWell](/ro/leadbuddie-vs-servewell), [LeadBuddie vs AMCFlow](/ro/leadbuddie-vs-amcflow), and [LeadBuddie vs Vyapar](/ro/leadbuddie-vs-vyapar). The same page in Tamil is [RO AMC சாப்ட்வேர்](/ro/ta/amc-software).',
    },
  ],
  faq: [
    {
      question: 'What is RO AMC software?',
      answer:
        'RO AMC software keeps the annual maintenance contract on the customer who owns the purifier: start date, end date and amount, next to the model and the service history. LeadBuddie RO is that record, plus the service due list and the engineer’s job. It is not a separate renewal spreadsheet.',
    },
    {
      question: 'What should I track on every contract?',
      answer:
        'Customer name and phone, address and area, purifier model and installation date, AMC start, AMC end, AMC amount, last service date and next service due. Those are the columns on the sample Excel.',
    },
    {
      question: 'Do I need WhatsApp to track AMC renewals?',
      answer:
        'No. AMC renewals, customers, service due, booking, engineer assignment, job cards and payments work without WhatsApp. Connecting WhatsApp opens a pre-filled message for a reminder or a follow-up. The owner taps Send. WhatsApp conversation charges may apply separately via your Meta account.',
    },
    priceFaq,
    {
      question: 'Can I import the Excel I already have?',
      answer:
        'Yes. Excel import is included in Mini, Starter, Growth and Scale. If you do not upgrade after the trial, your data stays viewable and exportable. Sign up at app.leadbuddie.com and upload the customer Excel you already use. A sample file, with the columns LeadBuddie expects, is on the Excel guide.',
    },
    {
      question: 'Is this only for Tamil Nadu?',
      answer:
        'LeadBuddie RO is for RO and water-purifier service businesses in India. Tamil Nadu is a key market. The customer address on the record can be anywhere in India. There is a Tamil version of this page.',
    },
  ],
}

export const waterSoftwareEn: SeoPageContent = {
  path: RO_WATER_SOFTWARE_PATH,
  metaTitle: 'Water purifier service software for India | LeadBuddie',
  metaDescription:
    'Water purifier service software for the call, the filter change, the engineer’s job and the AMC date. Starts from ₹999 a month. Every new signup gets 1 month of Growth free.',
  keywords:
    'water purifier service software, water purifier service software India, RO service management software, RO service due reminders, LeadBuddie RO',
  crumb: 'Water purifier service software',
  eyebrow: 'Water purifier service software',
  h1: 'Water purifier service software',
  lede:
    'Water purifier service software is the list your office opens when the phone rings: which unit, when it was last serviced, who is going, and whether the AMC is still live.',
  cta: 'Sign up and upload your Excel',
  ctaTitle: 'Put today’s due list on one screen.',
  ctaBody: 'Every new signup gets 1 month of Growth free. Starts from ₹999.',
  pricingLabel: 'Compare monthly prices',
  faqTitle: 'Questions',
  relatedTitle: 'Related',
  alternate: {
    href: RO_WATER_SOFTWARE_TA_PATH,
    label: 'தமிழில் படிக்க',
    hrefLang: 'ta-IN',
  },
  related: [
    { href: RO_WATER_SOFTWARE_TA_PATH, label: 'Water purifier service software in Tamil' },
    { href: RO_AMC_SOFTWARE_PATH, label: 'RO AMC software' },
    { href: RO_DUE_PATH, label: 'RO service due reminders' },
    { href: RO_AMC_PATH, label: 'RO AMC renewal tracking' },
    { href: RO_EXCEL_PATH, label: 'RO customers from Excel' },
    { href: '/blog/water-purifier-service-management-software-guide-2026', label: 'Service software guide' },
    { href: RO_PRICING_PATH, label: 'LeadBuddie RO pricing' },
    { href: RO_PATH, label: 'LeadBuddie RO' },
    { href: RO_TA_PATH, label: 'LeadBuddie RO in Tamil' },
    { href: RO_VS_SERVEWELL_PATH, label: 'LeadBuddie vs ServeWell' },
    { href: RO_VS_AMCFLOW_PATH, label: 'LeadBuddie vs AMCFlow' },
    { href: RO_VS_VYAPAR_PATH, label: 'LeadBuddie vs Vyapar' },
  ],
  blocks: [
    {
      type: 'p',
      text: 'The call is usually short. The customer wants a filter change, or the water taste is off, or the AMC is “somewhere in the file”. The person who picks up needs the purifier model, the address, the last visit and the next due date without walking to a register.',
    },
    {
      type: 'p',
      text: '[LeadBuddie RO](/ro) is water purifier service software for that moment. Customers, installed units, service schedules, service requests, engineer jobs and AMC renewals sit on one record. Dealers across India can keep homes on that list. Tamil Nadu is a key market. WhatsApp can wait until you want a reminder to open as a pre-filled message you send yourself.',
    },
    {
      type: 'h2',
      id: 'what-it-runs',
      text: 'What the service desk can run',
    },
    {
      type: 'p',
      text: 'These are the parts LeadBuddie RO keeps. They are the same capabilities published on the RO page, not a roadmap.',
    },
    {
      type: 'ul',
      items: [
        'A customer database, filled by uploading the Excel the office already uses. Excel import is included in Mini, Starter, Growth and Scale. If you do not upgrade after the trial, your data stays viewable and exportable. The [sample sheet](/ro/excel-customers) shows the columns.',
        'Purifier model, installation date and address on that customer.',
        'Service schedules and upcoming dues, including filter changes, so Monday is a list. See [service due reminders](/ro/service-due-reminders).',
        'A service request on the customer when they ask for a visit.',
        'Engineer assignment and a digital job card with the customer, the address and the purifier.',
        'Job completion, service history, and the payment recorded against that visit.',
        'AMC start, end and amount on the same record. The renewal side is [RO AMC software](/ro/amc-software).',
      ],
    },
    {
      type: 'h2',
      id: 'engineer',
      text: 'The visit, on the engineer’s phone',
    },
    {
      type: 'p',
      text: 'Starter can share a job card by link with an occasional helper. Growth includes the LeadBuddie Engineer app. The engineer sees the jobs you assign, opens the digital job card, and marks the job complete from the phone. The office still assigns the work. Scale adds more engineer logins. A headcount for each plan is not listed publicly, beyond Scale having more than Growth.',
    },
    {
      type: 'callout',
      title: 'The whole flow works manually',
      text: 'Without WhatsApp you can still run customers, service due, booking, engineer assignment, job cards, payments and AMC renewals. Connecting WhatsApp opens a pre-filled message for a reminder or a follow-up. The owner taps Send. Conversation charges may apply separately via your Meta account.',
    },
    {
      type: 'h2',
      id: 'a-working-day',
      text: 'A normal working day',
    },
    {
      type: 'ul',
      items: [
        'Upload the Excel you have: names, phones, addresses, models and the dates you already keep.',
        'See who is due: upcoming services and open service requests on one list.',
        'Assign the engineer: a digital job card with the customer and the purifier.',
        'Close the visit: completion, service history and the payment on that job.',
        'Catch the renewal: the AMC end date is already on the customer.',
      ],
    },
    {
      type: 'h2',
      id: 'price',
      text: 'What it costs',
    },
    {
      type: 'p',
      text: `${leadbuddiePriceParagraph} The plan breakdown is on [RO pricing](/ro/pricing). A longer buying guide, still without invented customer counts, is the [2026 service-software guide](/blog/water-purifier-service-management-software-guide-2026).`,
    },
    {
      type: 'h2',
      id: 'comparisons',
      text: 'If you are comparing other software',
    },
    {
      type: 'p',
      text: 'ServeWell, AMCFlow and Vyapar publish different slices of this work. The comparisons stay with what each site says. [LeadBuddie vs ServeWell](/ro/leadbuddie-vs-servewell), [LeadBuddie vs AMCFlow](/ro/leadbuddie-vs-amcflow), and [LeadBuddie vs Vyapar](/ro/leadbuddie-vs-vyapar). In Tamil: [வாட்டர் பியூரிஃபயர் சர்வீஸ் சாப்ட்வேர்](/ro/ta/water-purifier-service-software).',
    },
  ],
  faq: [
    {
      question: 'What is water purifier service software?',
      answer:
        'It is the system an RO or water-purifier service office uses to keep customers, installed purifiers, upcoming filter changes and other service visits, engineer jobs and AMC dates in one place. LeadBuddie RO is that system. WhatsApp reminders are optional.',
    },
    {
      question: 'Can I start from my existing customer Excel?',
      answer:
        'Yes. Excel import is included in Mini, Starter, Growth and Scale. If you do not upgrade after the trial, your data stays viewable and exportable. Sign up at app.leadbuddie.com and upload the file your office already uses. A sample file, with the expected columns, is on the Excel guide.',
    },
    {
      question: 'Does the engineer need a separate login?',
      answer:
        'The LeadBuddie Engineer app is included with Growth. Field engineers see assigned jobs, open a digital job card, and mark the job complete on their phone. Starter can share a job card by link. The office still assigns the work.',
    },
    {
      question: 'Do I need WhatsApp on day one?',
      answer:
        'No. Customers, service due, booking, engineer assignment, job cards, payments and AMC renewals work manually. Connect WhatsApp when you want a reminder or a follow-up to open as a pre-filled message. The owner taps Send. WhatsApp conversation charges may apply separately via your Meta account.',
    },
    priceFaq,
    gstInvoiceFaq,
  ],
}
