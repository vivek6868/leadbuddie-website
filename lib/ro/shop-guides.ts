import { MINI_COPY, MINI_MONTHLY } from './mini-plan'
import { RO_AMC_PATH, RO_EXCEL_PATH, RO_PATH, RO_PRICING_PATH, RO_REMINDER_APP_PATH, RO_EXCEL_ALTERNATIVE_PATH, SHOP_GUIDES_UPDATED } from './paths'
import { formatRoPrice, RO_PLANS } from './pricing'
import type { RoGuideContent } from './types'

const { starter, growth, scale } = RO_PLANS
const cost = {
  question: 'What does it cost?',
  answer: `Mini costs ${formatRoPrice(MINI_MONTHLY)}/month for the customer and due lists. ${MINI_COPY.en.limit} Starter costs ${formatRoPrice(starter.monthly)}, Growth ${formatRoPrice(growth.monthly)} and Scale ${formatRoPrice(scale.monthly)} per month. Each of these three plans has a 30-day free trial. See pricing for exact limits.`,
}

const related = [
  { href: RO_PATH, label: 'LeadBuddie RO' },
  { href: RO_PRICING_PATH, label: 'Compare RO plans' },
]

export const reminderAppGuide: RoGuideContent = {
  path: RO_REMINDER_APP_PATH,
  updated: SHOP_GUIDES_UPDATED,
  eyebrow: 'AMC renewal reminder app',
  title: 'AMC renewal reminders for RO shops — no renewal missed in a notebook',
  description: 'Never miss an RO AMC renewal again. LeadBuddie shows due and overdue AMC renewals, service dues and follow-ups in one list, with optional WhatsApp reminders. 30-day free trial.',
  keywords: 'AMC renewal reminder app for RO shops, WhatsApp AMC reminders, RO service dues',
  intro: 'If AMC renewals live in a register, Excel sheet or one staff member’s memory, some renewals will be missed. LeadBuddie RO keeps every customer’s AMC end date, service due date and follow-up in one due list. Open it each morning to see who is due, who is overdue and who needs a call.',
  blocks: [
    { type: 'h2', id: 'daily-list', text: 'What you see every day' },
    {
      type: 'ul',
      items: [
        'AMC renewals due this week and overdue renewals',
        'Service dues by customer and area, and by engineer on Growth and Scale',
        'Follow-up calls that are still pending',
        'Payments collected and amounts still pending on Starter, Growth and Scale',
      ],
    },
    { type: 'h2', id: 'reminders', text: 'Reminders, your way' },
    { type: 'p', text: 'LeadBuddie works fully without WhatsApp. Work from the due list and call customers yourself.' },
    {
      type: 'p',
      text: `Prefer WhatsApp? On Starter and Growth, open a reminder from the due list, check the message and tap Send. Service and AMC reminders share a monthly allowance of ${starter.reminders.count} on Starter, ${growth.reminders.count} on Growth and ${scale.reminders.count.toLocaleString('en-IN')} on Scale.`,
    },
    {
      type: 'p',
      text: 'Only Scale supports automatic service and AMC reminders. Connect WhatsApp, get your templates approved and switch Auto on in Autopilot. WhatsApp charges may apply separately. Check the pricing page for plan limits before you buy.',
    },
    {
      type: 'callout',
      title: 'Sample WhatsApp reminder',
      text: 'Vanakkam sir, your RO AMC is due for renewal this week. Shall we book the service visit? Reply here and we will confirm a time. — [Your shop name]',
    },
    { type: 'h2', id: 'start', text: 'Start in one step' },
    { type: 'p', text: 'Send your customer Excel file or a photo of your register on WhatsApp. We will help upload it and show your AMC renewal and service due list. Then start the 30-day free trial on Starter, Growth or Scale.' },
  ],
  faq: [
    { question: 'Does LeadBuddie work without WhatsApp?', answer: 'Yes. Your customer list, service dues and AMC renewals work without WhatsApp. So do visits and payments on plans that include them. WhatsApp is optional for reminders.' },
    { question: 'Will reminders go automatically?', answer: 'Only on Scale when WhatsApp is connected, templates are approved and Auto is switched on in Autopilot. On Starter and Growth, your team taps Send for each reminder.' },
    { question: 'I only have a notebook register. Can I start?', answer: 'Yes. Send a register photo or Excel file on WhatsApp and we will help upload it.' },
    cost,
  ],
  related: [
    ...related,
    { href: RO_EXCEL_ALTERNATIVE_PATH, label: 'Excel/register alternative' },
    { href: RO_AMC_PATH, label: 'How to track AMC end dates' },
  ],
}

export const excelAlternativeGuide: RoGuideContent = {
  path: RO_EXCEL_ALTERNATIVE_PATH,
  updated: SHOP_GUIDES_UPDATED,
  eyebrow: 'Excel alternative for RO dealers',
  title: 'Still running your RO shop on Excel or a register?',
  description: 'Still tracking RO customers, service dues and AMC renewals in Excel or a register? Move to LeadBuddie: one customer list, daily due list, engineer visits and payments. We help upload your Excel.',
  keywords: 'Excel alternative for RO dealers, RO customer service due list software, RO register alternative',
  intro: 'Excel is fine until the day a service due is missed, an AMC renewal expires, or the one person who knows the sheet is on leave. LeadBuddie RO turns your customer Excel or register into a daily working list. See who needs service, whose AMC is ending, which engineer is going where and who has paid.',
  blocks: [
    { type: 'h2', id: 'comparison', text: 'Excel vs LeadBuddie' },
    {
      type: 'table',
      caption: 'Daily tasks at an RO shop',
      headers: ['Task', 'Excel', 'LeadBuddie RO'],
      rows: [
        ['Finding today’s dues', 'Filter and search every morning.', 'Open the app to see due and overdue customers.'],
        ['AMC renewals', 'Look through rows for end dates.', 'See renewals due this week separately.'],
        ['Engineer visits', 'Call the engineer and remember to follow up.', 'On Growth and Scale, assign a visit. The engineer sees the job and records completion in the app.'],
        ['Payments', 'Update another sheet.', 'Track collected and pending amounts with each customer on Starter, Growth and Scale.'],
        ['WhatsApp reminders', 'Copy numbers one by one.', 'Send optional reminders from the due list on Starter, Growth and Scale. Plan limits apply.'],
      ],
    },
    { type: 'h2', id: 'upload', text: 'You do not need to type everything again' },
    { type: 'p', text: 'Send your existing customer Excel file, or a photo of your register pages, on WhatsApp. We will help upload it and show your service due and AMC renewal list. Your data stays yours. You can start with the customers you already have.' },
    { type: 'h2', id: 'workflow', text: 'From the first call to AMC renewal' },
    { type: 'p', text: 'Capture a lead, add the customer and record the installation. When service is due, assign an engineer, record the payment and follow up for AMC renewal and customer feedback. Growth and Scale include the Engineer app. WhatsApp is optional at every step.' },
  ],
  faq: [
    { question: 'Can you upload my Excel for me?', answer: 'Yes. Send the Excel file or register photo on WhatsApp and we will help upload it and show your due list.' },
    { question: 'My Excel is messy. Is that a problem?', answer: 'No. Start with the customer’s name, phone, area, installation or service date and AMC end date if you have them. You can add missing details later.' },
    { question: 'Do I need WhatsApp to use LeadBuddie?', answer: 'No. LeadBuddie works fully without WhatsApp. WhatsApp reminders are optional.' },
    cost,
  ],
  related: [
    ...related,
    { href: RO_REMINDER_APP_PATH, label: 'AMC renewal reminder app' },
    { href: RO_EXCEL_PATH, label: 'How to import Excel customers' },
  ],
}
