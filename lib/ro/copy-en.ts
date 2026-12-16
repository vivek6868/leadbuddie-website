import { RO_PAID_TRIAL_LINE } from '@/lib/ro/mini-plan'
import { formatRoPrice, RO_PLANS } from '@/lib/ro/pricing'
import { quotationsGstLine } from '@/lib/seo-pages/facts'
import type { RoCopy } from '@/lib/ro/types'
import {
  RO_AMC_PATH,
  RO_AMC_SOFTWARE_PATH,
  RO_DUE_PATH,
  RO_EXCEL_PATH,
  RO_VS_AMCFLOW_PATH,
  RO_VS_SERVEWELL_PATH,
  RO_VS_VYAPAR_PATH,
  RO_WATER_SOFTWARE_PATH,
  SUPPORT_EMAIL,
} from '@/lib/ro/paths'

const starterPrice = formatRoPrice(RO_PLANS.starter.monthly)
const growthPrice = formatRoPrice(RO_PLANS.growth.monthly)
const scalePrice = formatRoPrice(RO_PLANS.scale.monthly)
const counts = {
  starter: RO_PLANS.starter.reminders.count.toLocaleString('en-IN'),
  growth: RO_PLANS.growth.reminders.count.toLocaleString('en-IN'),
  scale: RO_PLANS.scale.reminders.count.toLocaleString('en-IN'),
}

export const roCopyEn: RoCopy = {
  eyebrow: 'For RO and water-purifier service businesses across India',
  productName: 'LeadBuddie RO',
  h1: 'Run your full RO business in one app, not only AMC reminders',
  lede:
    'Turn a WhatsApp enquiry into an installation, assign the next service visit and see what the engineer collected. Keep every job, bill and renewal with the customer.',
  intro:
    'LeadBuddie RO is for owners who service RO and water purifiers anywhere in India. Tamil Nadu shops have their own city pages, linked below. Start from the customer list you already keep. WhatsApp is optional.',
  priceLine: `Mini from ₹499/month. ${RO_PAID_TRIAL_LINE}`,
  plansLink: 'See plans',
  primaryCta: 'Sign up and upload your Excel',
  secondaryCta: 'See the customer Excel template',
  trust: [
    'No WhatsApp needed to start',
    'Bring the customer file you already have',
    'Service dues, job cards and AMC dates together',
  ],
  audienceEyebrow: 'Who it is for',
  audienceTitle: 'The RO businesses that have outgrown a register.',
  audienceLede:
    'You already have the customers. The trouble is finding the purifier, the next service and Cover to when the phone rings.',
  audiences: [
    {
      title: 'Residential RO dealers',
      copy: 'Homes you installed and still service, without a second list for complaints.',
    },
    {
      title: 'Installers',
      copy: 'The purifier model, the installation date and the address stay on one record.',
    },
    {
      title: 'Service centres',
      copy: 'Service requests, engineer jobs and what was done last time, in one list.',
    },
    {
      title: 'AMC businesses',
      copy: 'Cover from, Cover to and the amount sit on the AMC Renewals list, not in a side file.',
    },
  ],
  capabilityEyebrow: 'What you can run',
  capabilityTitle: 'From the first enquiry to repeat service',
  capabilityLede:
    'Choose Growth for a field team. Add Scale when you want automatic service and AMC reminders.',
  capabilities: [
    {
      id: 'customers',
      title: 'Customer database and Excel import',
      copy: 'Keep every customer in one database. Sign up and upload the Excel file your office already uses.',
    },
    {
      id: 'installations',
      title: 'Installation requests',
      copy: 'On Growth and Scale, paste installation orders from WhatsApp or Excel for review. Save the model, date and address together.',
    },
    {
      id: 'dues',
      title: 'Service Due list',
      copy: 'See filter changes and other service visits that are coming up, instead of hunting through a register or an old sheet. The service interval is 4, 6, 8 or 12 months, or Custom.',
    },
    {
      id: 'requests',
      title: 'WhatsApp enquiries and support',
      copy: 'Connect WhatsApp on Growth or Scale to capture leads, send automatic replies and handle support requests.',
    },
    {
      id: 'engineers',
      title: 'Engineer assignment and digital job cards',
      copy: 'Book a visit and assign a job card. With location permission, the engineer can record GPS coordinates on arrival.',
    },
    {
      id: 'history',
      title: 'GST invoices, payments and feedback',
      copy: 'Issue a GST invoice, record what the customer paid and ask for feedback after the visit.',
    },
    {
      id: 'stock',
      title: 'Spare parts and stock',
      copy: 'See what remains in the office and what each engineer carries. Stock tracking is rolling out gradually. Ask us about access.',
    },
    {
      id: 'reports',
      title: 'Owner dashboard and reports',
      copy: 'Compare booked visits with completed jobs, check engineer reports and review collections before closing the day.',
    },
    {
      id: 'roles',
      title: 'Staff roles and permissions',
      copy: 'On Growth and Scale, give office staff and engineers separate access. The office assigns visits and engineers report on their jobs.',
    },
    {
      id: 'amc',
      title: 'AMC Renewals list',
      copy: 'Check the coverage dates and amount before you call. Scale can send service and AMC reminders automatically with WhatsApp and Autopilot enabled.',
    },
  ],
  whatsappEyebrow: 'WhatsApp is optional',
  whatsappTitle: 'Choose who sends the next reminder',
  whatsappLede:
    'Use your due lists without connecting WhatsApp. Mini tracks dates only. Starter and Growth let you send reminders yourself.',
  withoutKicker: 'Without WhatsApp',
  withoutTitle: 'The whole flow works manually',
  withoutPoints: [
    'Customers',
    'Service Due list',
    'Booking',
    'Engineer assignment',
    'Job cards',
    'Payments',
    'AMC Renewals list',
  ],
  withKicker: 'When you connect WhatsApp',
  withTitle: 'Reminders, follow-ups and more',
  withCopy:
    'Growth adds automatic replies and support. Scale adds automatic service reminders and AMC follow-ups when you enable Autopilot with your connected number and approved templates. Meta charges may apply.',
  engineerEyebrow: 'Included with Growth',
  engineerTitle: 'LeadBuddie Engineer, on the engineer’s phone.',
  engineerLede:
    'The LeadBuddie Engineer app is live for field engineers. They see the jobs you assign, open a digital job card, and mark the job complete from their phone.',
  engineerPoints: [
    { title: 'Assigned jobs', copy: 'The visit you assign shows up on the engineer’s phone.' },
    { title: 'Digital job cards', copy: 'Customer, address and purifier travel with the job.' },
    { title: 'Job completion', copy: 'The engineer closes the job from the phone when the visit is done.' },
  ],
  engineerFoot: 'Included with Growth. Your office still assigns the work.',
  flowEyebrow: 'A normal working day',
  flowTitle: 'From the Excel file to a closed job.',
  flowLede:
    'The same customer record carries the purifier, the due date, the engineer’s job and the AMC. Your office does not retype it at each step.',
  flow: [
    { title: 'Upload the Excel you have', copy: 'Names, phones, addresses, models and the dates you already keep.' },
    { title: 'See who is due', copy: 'Upcoming services and open service requests on the Service Due list.' },
    { title: 'Assign the engineer', copy: 'A digital job card with the customer and the purifier.' },
    { title: 'Close the visit', copy: 'Completion, service history and the payment on that job.' },
    { title: 'Catch the renewal', copy: 'Cover from and Cover to sit on the AMC Renewals list, ready for a follow-up.' },
  ],
  exampleLabel: 'Example layout',
  exampleTitle: 'What the office looks at',
  exampleRows: [
    { label: 'Service Due', detail: 'Next service date on the Service Due list' },
    { label: 'Service request', detail: 'Waiting for an engineer to be assigned' },
    { label: 'AMC Renewals', detail: 'Cover to and the amount on the same record' },
  ],
  jobCardTitle: 'On the digital job card',
  jobCardItems: ['Customer and address', 'Area and phone', 'Purifier model', 'What the visit is for'],
  pricingEyebrow: 'LeadBuddie RO pricing',
  pricingTitle: 'Compare LeadBuddie RO plans',
  pricingLede: `Mini from ₹499/month. ${RO_PLANS.starter.name} is ${starterPrice} a month, Growth is ${growthPrice} a month, and Scale is ${scalePrice} a month. ${quotationsGstLine}`,
  priceListLabel: 'See monthly prices and reminder limits',
  growthName: 'Growth',
  growthKicker: 'The plan for an RO service centre',
  growthPrice,
  growthIncludes: 'What you run on Growth',
  growthPoints: [
    `${counts.growth} service and AMC reminders a month. Your team sends these manually`,
    'Customer database (Excel import on every plan)',
    'RO purifier and installation records',
    'Service Due list',
    'Customer service requests',
    'Engineer assignment and digital job cards',
    'Job completion, service history and payment tracking',
    'AMC Renewals list, with Cover from and Cover to',
    'LeadBuddie Engineer app for field engineers',
    'Full manual use without WhatsApp',
  ],
  growthCta: 'Start 30-day free trial',
  scaleName: 'Scale',
  scalePrice,
  scaleKicker: 'More room for a growing team',
  scaleCopy: 'Scale adds Service Autopilot and more engineer logins to Growth.',
  scalePoints: [
    `${counts.scale} service and AMC reminders a month. Enable Autopilot for automatic sends`,
    'Your team can send payment reminders manually',
    'Priority support',
  ],
  scaleCta: 'Start 30-day free trial',
  starterNote: `${RO_PLANS.starter.name} is ${starterPrice} per month and includes ${counts.starter} service and AMC reminders a month. Your team sends these manually.`,
  pricingNote:
    'WhatsApp conversation charges may apply separately via your Meta account. You can use LeadBuddie RO fully without connecting WhatsApp.',
  guidesEyebrow: 'Practical guides',
  guidesTitle: 'Read the part you are stuck on.',
  guidesLede:
    'Guides for AMC, service due and the customer file, plus RO AMC software, water purifier service software, and fair comparisons. No case studies and no invented numbers.',
  guidesCta: 'Read the guide',
  guides: [
    {
      href: RO_AMC_PATH,
      label: 'AMC',
      title: 'RO AMC renewal tracking',
      copy: 'Keep Cover from, Cover to and the amount on the AMC Renewals list, and see renewals before they lapse.',
    },
    {
      href: RO_DUE_PATH,
      label: 'Service Due',
      title: 'RO service due reminders',
      copy: 'Upcoming services, customer requests and the engineer job that closes the visit.',
    },
    {
      href: RO_EXCEL_PATH,
      label: 'Excel',
      title: 'RO customers from Excel',
      copy: 'Download a sample customer sheet and upload the file you already maintain.',
    },
    {
      href: RO_AMC_SOFTWARE_PATH,
      label: 'RO AMC software',
      title: 'RO AMC software',
      copy: 'Whose contract ends, on which purifier, for what amount.',
    },
    {
      href: RO_WATER_SOFTWARE_PATH,
      label: 'Service software',
      title: 'Water purifier service software',
      copy: 'The unit, the due visit, the engineer and the AMC on one record.',
    },
    {
      href: RO_VS_SERVEWELL_PATH,
      label: 'Compare',
      title: 'LeadBuddie vs ServeWell',
      copy: 'Public features and yearly prices, with gaps left as not listed publicly.',
    },
    {
      href: RO_VS_AMCFLOW_PATH,
      label: 'Compare',
      title: 'LeadBuddie vs AMCFlow',
      copy: 'Founding prices, the ₹0 plan, and the service list side by side.',
    },
    {
      href: RO_VS_VYAPAR_PATH,
      label: 'Compare',
      title: 'LeadBuddie vs Vyapar',
      copy: 'GST billing on one side, the RO service list on the other.',
    },
    {
      href: '/amc-revenue-calculator',
      label: 'Calculator',
      title: 'AMC revenue calculator',
      copy: 'Enter your customers, average AMC value and renewals missed each month. The result is an estimate from your numbers.',
    },
  ],
  faqTitle: 'Questions RO dealers ask first',
  faqLede: `Support is a real person at ${SUPPORT_EMAIL}.`,
  faq: [
    {
      question: 'Do I need WhatsApp?',
      answer:
        'No. Use the service and AMC lists without WhatsApp. Scale adds automatic customer reminders after you connect WhatsApp and enable Autopilot. Meta charges may apply.',
    },
    {
      question: 'Can I import my Excel?',
      answer:
        'Yes. Sign up at app.leadbuddie.com and upload the customer Excel you already use. A sample file, with the columns we expect, is on the Excel guide.',
    },
    {
      question: 'Is there a free trial?',
      answer: RO_PAID_TRIAL_LINE,
    },
    {
      question: 'How do I contact support?',
      answer: `Email ${SUPPORT_EMAIL}. Write from the address you used to sign up and tell us what you were trying to do.`,
    },
    {
      question: 'Who is LeadBuddie RO for?',
      answer:
        'RO and water-purifier service businesses across India — dealers, installers, service centres and AMC businesses that currently track customers in Excel, a register, or disconnected software. Tamil Nadu is one region, not the limit.',
    },
    {
      question: 'What does Scale add?',
      answer:
        `Scale includes more engineer logins and ${counts.scale} service and AMC reminders a month. Enable Autopilot to send routine reminders automatically.`,
    },
  ],
  supportLabel: 'Email support',
  finalEyebrow: 'Start from the file you have',
  finalTitle: 'Upload your customer Excel and open the service list.',
  finalLede: `${RO_PAID_TRIAL_LINE} Connect WhatsApp when you are ready to send reminders.`,
  finalCta: 'Sign up and upload your Excel',
}
