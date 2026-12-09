import {
  APP_URL,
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
import {
  COMPETITOR_CHECKED,
  leadbuddieAmcCell,
  leadbuddieBillingCell,
  leadbuddieCustomerCell,
  leadbuddieDueCell,
  leadbuddieEngineerCell,
  leadbuddieFit,
  leadbuddieJobCell,
  leadbuddiePriceParagraph,
  leadbuddiePurifierCell,
  leadbuddieWhatsappCell,
} from '@/lib/seo-pages/facts'
import type { SeoPageContent } from '@/lib/seo-pages/types'

const readingNote = `Details for the other product were taken from the public pages linked below, read on ${COMPETITOR_CHECKED}. LeadBuddie’s column is limited to what this website already says. Where a public page does not state something, this page says it is not listed publicly.`

const lbBuiltFor =
  'RO and water-purifier service businesses. The same monthly prices are published for other businesses on the main pricing page. Tamil Nadu is a key market. Customer addresses can be anywhere in India.'

const sharedRelated = [
  { href: RO_PATH, label: 'LeadBuddie RO' },
  { href: RO_PRICING_PATH, label: 'LeadBuddie RO pricing' },
  { href: RO_AMC_SOFTWARE_PATH, label: 'RO AMC software' },
  { href: RO_AMC_SOFTWARE_TA_PATH, label: 'RO AMC software in Tamil' },
  { href: RO_WATER_SOFTWARE_PATH, label: 'Water purifier service software' },
  { href: RO_WATER_SOFTWARE_TA_PATH, label: 'Water purifier service software in Tamil' },
  { href: RO_AMC_PATH, label: 'RO AMC renewal tracking' },
  { href: RO_DUE_PATH, label: 'RO service due reminders' },
  { href: RO_EXCEL_PATH, label: 'RO customers from Excel' },
  { href: RO_TA_PATH, label: 'LeadBuddie RO in Tamil' },
]

export const servewellComparison: SeoPageContent = {
  path: RO_VS_SERVEWELL_PATH,
  metaTitle: 'LeadBuddie vs ServeWell for RO service teams',
  metaDescription:
    'A fair LeadBuddie vs ServeWell comparison for RO and water-purifier dealers. Public features and prices only, including yearly ServeWell plans and LeadBuddie from ₹999 a month.',
  keywords:
    'LeadBuddie vs ServeWell, ServeWell CRM alternative, ServeWell pricing, RO AMC software, water purifier service software India',
  crumb: 'LeadBuddie vs ServeWell',
  eyebrow: 'Comparison',
  h1: 'LeadBuddie vs ServeWell',
  lede:
    'Both products are used by Indian service businesses that look after RO and water purifiers. This page sets the public feature lists and prices next to each other, without a winner and without filling gaps.',
  cta: 'Sign up and upload your Excel',
  ctaTitle: 'Start from the customer file you have.',
  ctaBody: 'Every new signup gets 1 month of Growth free. Starts from ₹999.',
  pricingLabel: 'Compare monthly prices',
  faqTitle: 'Questions',
  relatedTitle: 'Related',
  related: [
    { href: RO_VS_AMCFLOW_PATH, label: 'LeadBuddie vs AMCFlow' },
    { href: RO_VS_VYAPAR_PATH, label: 'LeadBuddie vs Vyapar' },
    ...sharedRelated,
  ],
  blocks: [
    {
      type: 'p',
      text: 'ServeWell CRM, at servewellcrm.in, is AMC and field-service software. Its homepage names water purifier and RO alongside AC, CCTV, pest control, elevators and other trades. LeadBuddie RO is the service list for RO and water-purifier businesses: customers, purifiers, dues, engineer jobs and AMC dates. The wider LeadBuddie product also covers WhatsApp enquiries for other businesses. This comparison stays on the service work an RO office does.',
    },
    {
      type: 'p',
      text: readingNote,
    },
    {
      type: 'h2',
      id: 'side-by-side',
      text: 'Side by side',
    },
    {
      type: 'table',
      caption: 'LeadBuddie and ServeWell, from public pages',
      headers: ['What the office needs', 'LeadBuddie', 'ServeWell'],
      rows: [
        ['Who it is built for', lbBuiltFor, 'AMC and field-service software for many trades. Water purifier and RO is listed on the homepage as tracking installations, service visits and recurring maintenance.'],
        ['Customer list', leadbuddieCustomerCell, 'Customer records on the field-service page, searchable by name, mobile or serial id, and filterable by category, area and reference. Special instructions, and separate billing and service addresses, are listed. Uploading an existing customer Excel is an add-on at ₹1,035, once, on the pricing page. It is not in the base CRM price.'],
        ['Purifier on the record', leadbuddiePurifierCell, 'Installations, service visits and recurring maintenance are named for water purifier and RO on the homepage. The field-service page lists a product serial id, more than one product per customer, and an automatic AMC service schedule. A field named for the filter-change date is not listed publicly.'],
        ['AMC renewal list', leadbuddieAmcCell, 'The field-service page lists an AMC contract, an automatic service schedule, contract status, and date-wise alerts for today, this week and this month. It also lists an automatic SMS to the customer about AMC service and contract expiry. An AMC amount stored on the contract is not listed publicly.'],
        ['Service due', leadbuddieDueCell, 'Automatic AMC service schedule, searchable by address, service count, date and product, and one-click appointment scheduling. A list labelled as filter changes is not listed publicly.'],
        ['Complaints and job cards', leadbuddieJobCell, 'A job, call, appointment and complaint module. Each job has a serial id and can be filtered by work, type, priority, technician and date. The record can store work done, labour and spare charges. SMS and email are listed when a job is registered and when it is completed.'],
        ['Field engineer', leadbuddieEngineerCell, 'The technician app is not in CRM Starter. The pricing page includes it in CRM Professional and in the one-time licence. The field-service page says the technician sees today’s, yesterday’s and this week’s schedule, and that the app stays in sync with the CRM. Visit photos are a paid add-on at ₹1,800 a year, limited to 2 images.'],
        ['WhatsApp and SMS', leadbuddieWhatsappCell, 'SMS and email are listed for payments, AMC expiry, and job registration and completion. WhatsApp is sold as message quantity from the business’s own mobile number. Starter includes 500 messages once. Professional and the one-time licence include 1,500 once. A pack of 2,500 messages is ₹1,350, with 6 months’ validity. The pricing page says the phone needs a strong internet connection, and that this WhatsApp use is for transactions and information, not promotion.'],
        ['Bills and payments', leadbuddieBillingCell, 'GST and non-GST invoice PDFs, a separate bill-number series for each, proforma invoices, and payments recorded as cash, cheque, Paytm, NEFT and similar. Pending amounts are tracked. An SMS and email after payment, with the date and amount, is listed.'],
        ['Price', leadbuddiePriceParagraph, 'CRM Starter is ₹6,480 a year, plus GST at 18%, paid in full for the year. The package list says web CRM only, no technician app, up to 5,000 customers, then ₹810 per extra 1,000, renewal ₹6,480 a year. The page also shows ₹540 a month. CRM Professional is ₹8,100 a year, plus GST at 18%, with the technician app, unlimited customers, complaints and AMCs, up to 35 users, renewal ₹8,100 a year. The page also shows ₹675 a month. A one-time licence is ₹13,500, then ₹4,050 a year, GST extra, with the technician app and the same unlimited records and 35 users. Each plan lists one live online training. The cards repeat a tagline that mentions a single-page website. The package lists do not match that tagline, so the prices here follow the package lists.'],
      ],
    },
    {
      type: 'p',
      text: 'ServeWell’s pricing page also says only two add-ons can be turned on with a new purchase, and further add-ons after 35 days. Add-on prices are excluded from the CRM subscription. Read that list before comparing a LeadBuddie monthly price with a ServeWell year, because a photo upload, Excel import or extra module changes the ServeWell total.',
    },
    {
      type: 'h2',
      id: 'which-fits',
      text: 'Which one fits the office',
    },
    {
      type: 'p',
      text: 'Pick by the job, not by a slogan. An office that needs GST invoices, SMS and a technician schedule inside one yearly contract will find those items written up on ServeWell’s pages. An office that wants to open Monday’s due list from the Excel it already keeps, and add WhatsApp later on its own Meta account, will find that written up on this site.',
    },
    {
      type: 'choices',
      items: [
        {
          title: 'LeadBuddie fits when',
          text: leadbuddieFit,
          href: APP_URL,
          label: 'Sign up and upload your Excel',
        },
        {
          title: 'ServeWell fits when',
          text: 'You want the AMC schedule, the complaint, the technician app, SMS and a GST invoice in one product, and you can pay the year up front. Check the current package list, GST and add-ons on ServeWell’s site before you buy.',
          href: 'https://www.servewellcrm.in/pricing/',
          label: 'Read ServeWell’s pricing',
          external: true,
        },
      ],
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'sources',
      intro: `ServeWell pages read on ${COMPETITOR_CHECKED}. LeadBuddie features are from the RO and pricing pages on this site.`,
      items: [
        { label: 'ServeWell homepage', href: 'https://www.servewellcrm.in/' },
        { label: 'ServeWell pricing', href: 'https://www.servewellcrm.in/pricing/' },
        {
          label: 'ServeWell field-service feature list',
          href: 'https://www.servewellcrm.in/field-service-management-software-for-small-business.php',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is LeadBuddie the same kind of product as ServeWell?',
      answer:
        'They overlap on customers, AMC dates, service visits and technician work. ServeWell’s public pages also list GST invoices, SMS and a yearly licence. LeadBuddie’s public pages list an Excel upload, a manual service flow without WhatsApp, and optional WhatsApp reminders on your Meta account. GST invoices are not listed publicly for LeadBuddie.',
    },
    {
      question: 'Does ServeWell include a technician app?',
      answer:
        'Not on CRM Starter. ServeWell’s pricing page includes the technician app in CRM Professional at ₹8,100 a year plus GST, and in the one-time licence at ₹13,500 plus a yearly charge of ₹4,050. The field-service page says the technician sees a date-wise schedule and that the app stays in sync with the CRM.',
    },
    {
      question: 'What does LeadBuddie cost next to ServeWell?',
      answer: leadbuddiePriceParagraph,
    },
    {
      question: 'Can I move my existing customer Excel?',
      answer:
        'On LeadBuddie, yes. Excel import is on every plan, including Free. Sign up and upload the Excel you already use. A sample file is on the Excel guide. On ServeWell, the pricing page lists Excel upload of existing customers as an add-on at ₹1,035, once, not as part of the base CRM price.',
    },
    {
      question: 'Do I have to use WhatsApp?',
      answer:
        'On LeadBuddie, no. Customers, service due, booking, engineer assignment, job cards, payments and AMC renewals work without WhatsApp. Connecting it automates reminders and follow-ups. WhatsApp conversation charges may apply separately via your Meta account. ServeWell lists SMS and email inside the service flow, and sells WhatsApp as message packs from the business’s own mobile number.',
    },
  ],
}

export const amcflowComparison: SeoPageContent = {
  path: RO_VS_AMCFLOW_PATH,
  metaTitle: 'LeadBuddie vs AMCFlow for AMC and RO teams',
  metaDescription:
    'A fair LeadBuddie vs AMCFlow comparison for Indian AMC and RO service teams. Public plans only, from AMCFlow’s ₹0 Starter and founding prices to LeadBuddie from ₹999 a month.',
  keywords:
    'LeadBuddie vs AMCFlow, AMCFlow pricing, AMCFlow alternative, RO AMC software, AMC management software India',
  crumb: 'LeadBuddie vs AMCFlow',
  eyebrow: 'Comparison',
  h1: 'LeadBuddie vs AMCFlow',
  lede:
    'AMCFlow and LeadBuddie both keep AMC contracts and service visits for Indian service businesses. RO and water-purifier teams are one of the trades AMCFlow names, and they are the trade LeadBuddie RO is written for.',
  cta: 'Sign up and upload your Excel',
  ctaTitle: 'Start from the customer file you have.',
  ctaBody: 'Every new signup gets 1 month of Growth free. Starts from ₹999.',
  pricingLabel: 'Compare monthly prices',
  faqTitle: 'Questions',
  relatedTitle: 'Related',
  related: [
    { href: RO_VS_SERVEWELL_PATH, label: 'LeadBuddie vs ServeWell' },
    { href: RO_VS_VYAPAR_PATH, label: 'LeadBuddie vs Vyapar' },
    ...sharedRelated,
  ],
  blocks: [
    {
      type: 'p',
      text: 'AMCFlow, at amcflow.com, describes itself as AMC software for Indian service businesses. Its pricing page names RO and water-purifier service providers next to AC, CCTV, elevators, generators and others. LeadBuddie RO keeps the customer, the purifier, the due visit, the engineer’s job and the AMC dates in one record. Use the table for what each site actually publishes.',
    },
    {
      type: 'p',
      text: readingNote,
    },
    {
      type: 'h2',
      id: 'side-by-side',
      text: 'Side by side',
    },
    {
      type: 'table',
      caption: 'LeadBuddie and AMCFlow, from public pages',
      headers: ['What the office needs', 'LeadBuddie', 'AMCFlow'],
      rows: [
        [
          'Who it is built for',
          lbBuiltFor,
          'Indian businesses that run AMC contracts, service visits and technicians. The pricing page includes RO and water-purifier service providers in that list, along with other maintenance trades.',
        ],
        [
          'Customer list',
          leadbuddieCustomerCell,
          'Customer records with contacts and addresses, an installed-products register, and a product and brand catalog, on the features page. Excel import and export are marked on Growth and above in the pricing comparison. The free Starter row does not include Excel import.',
        ],
        [
          'Purifier on the record',
          leadbuddiePurifierCell,
          'Installed equipment is linked to the customer, with your own product and brand list. A purifier model and installation date, in those words, are not listed publicly. The setup offer does say they can load products, brands and serial numbers.',
        ],
        [
          'AMC renewal list',
          leadbuddieAmcCell,
          'Contracts per customer and equipment, with start and end dates, and a list of upcoming expiries so the team can follow up. The done-for-you setup lists contract value and service frequency among the fields they can load. A renewal message sent to the customer is not listed publicly.',
        ],
        [
          'Service due',
          leadbuddieDueCell,
          'Today’s services and overdue services are marked on every plan in the pricing table, including the free plan. Each visit can be recorded against the customer and the AMC.',
        ],
        [
          'Complaints and job cards',
          leadbuddieJobCell,
          'Complaints are numbered and can be logged against the AMC. Complaint registration is on the free plan. Assigning the complaint to a technician is marked from Growth upward. A customer portal, with a WhatsApp one-time code, is also marked from Growth upward. The customer can raise a complaint and see its status.',
        ],
        [
          'Field engineer',
          leadbuddieEngineerCell,
          'From Growth upward, technicians and staff get a login in the phone or computer browser. Nothing to install. Assigning a complaint sends the technician a WhatsApp message with the customer name, mobile, address, product, problem and complaint number. The FAQ says this does not need your own WhatsApp Business API account. A separate engineer app is not listed publicly.',
        ],
        [
          'WhatsApp and SMS',
          leadbuddieWhatsappCell,
          'The WhatsApp described on the features and FAQ pages is the job alert to the technician, plus the one-time code for the customer portal. Automatic service or AMC reminders to the customer are not listed publicly. SMS reminders are not listed publicly.',
        ],
        [
          'Bills and payments',
          leadbuddieBillingCell,
          'GST invoices, e-invoices and e-way bills are not listed publicly. Reports for services, AMC status, complaints and technicians are marked from Growth upward. Payment tracking on a visit is not listed publicly.',
        ],
        [
          'Price',
          leadbuddiePriceParagraph,
          'Starter is listed at ₹0 for 1 user and 1 business: customers and brands, complaint registration, and AMC creation and expiry. The terms say this is free of charge with no time limit, and no card is required. Growth is ₹399 a month for 5 users, or ₹3,999 a year. Business is ₹950 a month for 10 users, or ₹9,499 a year. Extra users are ₹150 a month. Enterprise is custom from 20 users. These paid rates are founding prices for the first 50 businesses, held for 24 months. The later list price is not listed publicly. The page says GST is not applicable, and the first payment has a 15-day money-back. Standard data setup is listed at ₹2,999 for up to 250 customers and 250 contracts, and the page says that setup is free for the first 10 businesses on a paid plan. Bulk setup is ₹7,999 for up to 1,000 records.',
        ],
      ],
    },
    {
      type: 'p',
      text: 'AMCFlow’s ₹399 and ₹950 rates are not described as the ordinary list price. The pricing page says they apply to the first 50 businesses and stay for 24 months, and that list pricing applies after that offer closes. It does not print the later list price. Compare the founding price with LeadBuddie’s published monthly price only while that offer is still open, and re-check the page.',
    },
    {
      type: 'h2',
      id: 'which-fits',
      text: 'Which one fits the office',
    },
    {
      type: 'p',
      text: 'AMCFlow publishes a one-user plan at ₹0, a customer portal, technician logins in the browser, and a WhatsApp job alert that does not need your own WhatsApp Business API account. LeadBuddie publishes the Engineer app on Growth, payment on the visit, and service and AMC reminders to customers when you connect WhatsApp. Neither page lists everything the other lists.',
    },
    {
      type: 'choices',
      items: [
        {
          title: 'LeadBuddie fits when',
          text: leadbuddieFit,
          href: APP_URL,
          label: 'Sign up and upload your Excel',
        },
        {
          title: 'AMCFlow fits when',
          text: 'You want a browser login for the technician, a numbered complaint, an expiry list, and a customer portal, and the founding price on AMCFlow’s page still applies to you. A one-user account is listed at ₹0 if you do not need technician logins or Excel import yet.',
          href: 'https://amcflow.com/en-in/pricing',
          label: 'Read AMCFlow’s pricing',
          external: true,
        },
      ],
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'sources',
      intro: `AMCFlow pages read on ${COMPETITOR_CHECKED}. LeadBuddie features are from the RO and pricing pages on this site.`,
      items: [
        { label: 'AMCFlow homepage', href: 'https://amcflow.com/en-in' },
        { label: 'AMCFlow features', href: 'https://amcflow.com/en-in/features' },
        { label: 'AMCFlow pricing', href: 'https://amcflow.com/en-in/pricing' },
        { label: 'AMCFlow FAQ', href: 'https://amcflow.com/en-in/faq' },
      ],
    },
  ],
  faq: [
    {
      question: 'Does AMCFlow have a free plan?',
      answer:
        'AMCFlow’s pricing page lists Starter at ₹0 for one user and one business, with customer and brand records, complaint registration, and AMC creation and expiry tracking. The terms say it is free of charge with no time limit. Technician logins, WhatsApp job alerts, the customer portal, reports and Excel import are marked on the paid plans.',
    },
    {
      question: 'How does WhatsApp differ?',
      answer:
        'LeadBuddie uses WhatsApp as an optional layer on top of a manual service flow. Connecting it automates service and AMC reminders and follow-ups, and WhatsApp conversation charges may apply separately via your Meta account. AMCFlow’s pages describe WhatsApp as a job alert to the technician, and as a one-time code for the customer portal, from Growth upward. The FAQ says you do not register your own WhatsApp Business API account for that job alert. Customer renewal messages on WhatsApp are not listed publicly for AMCFlow.',
    },
    {
      question: 'What does LeadBuddie cost next to AMCFlow?',
      answer: leadbuddiePriceParagraph,
    },
    {
      question: 'Is the ₹399 AMCFlow price the lasting price?',
      answer:
        'AMCFlow calls ₹399 a month and ₹950 a month Founding Customer Pricing for the first 50 businesses, locked for 24 months. The page says list pricing applies to new customers after that offer closes. That later list price is not listed publicly.',
    },
    {
      question: 'Can the technician work from a phone?',
      answer:
        'On LeadBuddie Growth, the LeadBuddie Engineer app shows assigned jobs and a digital job card, and the engineer marks the job complete on the phone. On AMCFlow Growth, the technician uses a browser login, with nothing to install, and receives the job on WhatsApp when it is assigned. A separate AMCFlow engineer app is not listed publicly.',
    },
  ],
}

export const vyaparComparison: SeoPageContent = {
  path: RO_VS_VYAPAR_PATH,
  metaTitle: 'LeadBuddie vs Vyapar for RO service businesses',
  metaDescription:
    'A fair LeadBuddie vs Vyapar comparison for RO dealers who bill in a GST app and still track service and AMC in a register. Public prices only. LeadBuddie starts from ₹999 a month.',
  keywords:
    'LeadBuddie vs Vyapar, Vyapar for RO dealers, Vyapar AMC, water purifier service software, RO AMC software India',
  crumb: 'LeadBuddie vs Vyapar',
  eyebrow: 'Comparison',
  h1: 'LeadBuddie vs Vyapar',
  lede:
    'Vyapar is GST billing, accounting and inventory software used by a lot of Indian counters. LeadBuddie RO is the service list for water-purifier businesses. Many offices need a bill and a service list. These are different jobs, and the public pages describe them differently.',
  cta: 'Sign up and upload your Excel',
  ctaTitle: 'Start from the customer file you have.',
  ctaBody: 'Every new signup gets 1 month of Growth free. Starts from ₹999.',
  pricingLabel: 'Compare monthly prices',
  faqTitle: 'Questions',
  relatedTitle: 'Related',
  related: [
    { href: RO_VS_SERVEWELL_PATH, label: 'LeadBuddie vs ServeWell' },
    { href: RO_VS_AMCFLOW_PATH, label: 'LeadBuddie vs AMCFlow' },
    ...sharedRelated,
  ],
  blocks: [
    {
      type: 'p',
      text: 'Vyapar’s homepage presents billing software: GST invoices, inventory, payment reminders on WhatsApp, estimates, e-invoice and e-way bills. Its RO-relevant pages do not present a field-service desk for purifier dealers. Where a Vyapar page does describe service, job cards or AMC invoices, for another trade or in a glossary, this page says so.',
    },
    {
      type: 'p',
      text: `${readingNote} Vyapar’s own pages do not all state the same price or the same free-plan limits. Those disagreements are in the price row, not smoothed over.`,
    },
    {
      type: 'h2',
      id: 'side-by-side',
      text: 'Side by side',
    },
    {
      type: 'table',
      caption: 'LeadBuddie and Vyapar, from public pages',
      headers: ['What the office needs', 'LeadBuddie', 'Vyapar'],
      rows: [
        [
          'Who it is built for',
          lbBuiltFor,
          'GST billing, accounting and inventory for Indian small businesses, on the homepage and on Vyapar’s own llms.txt summary. Retail and distributor pages are about bills and stock. An RO service desk is not listed publicly.',
        ],
        [
          'Customer list',
          leadbuddieCustomerCell,
          'Parties for billing. Desktop plan cards list “Import parties”. A customer sheet with purifier model, installation date, next service and AMC end, in those columns, is not listed publicly.',
        ],
        [
          'Purifier on the record',
          leadbuddiePurifierCell,
          'The appliance inventory page credits Vyapar with serial-number and batch tracking, and with warranty tracking. A later paragraph on that page describes service alerts and a service history as “the appliance service feature in inventory software”, without the same Vyapar credit. An RO installation date and home address on a service record are not listed publicly.',
        ],
        [
          'AMC renewal list',
          leadbuddieAmcCell,
          'The AMC invoice glossary, updated 31 March 2025, explains an invoice with start and end dates and a payment schedule. It says the Vyapar app can create AMC invoices, send payment reminders, track services and sales, and send an alert when it is time for a service or a renewal. A list of AMC end dates beside the purifier and the last visit is not listed publicly.',
        ],
        [
          'Service due',
          leadbuddieDueCell,
          'The auto-repair invoicing page, which is about vehicle workshops, describes service reminders by SMS and WhatsApp. The AMC glossary mentions an alert for a service or a renewal. A filter-change due list for RO homes is not listed publicly.',
        ],
        [
          'Complaints and job cards',
          leadbuddieJobCell,
          'The car-dealer accounting page says Vyapar can generate service job cards that bill labour and parts, and keep a service history per vehicle. That page is about automobile dealerships. A complaint queue for RO service calls is not listed publicly.',
        ],
        [
          'Field engineer',
          leadbuddieEngineerCell,
          'An engineer phone app for RO visits, with the customer, address and purifier on a job card, is not listed publicly. The car-dealer page’s job card is a service invoice for a vehicle.',
        ],
        [
          'WhatsApp and SMS',
          leadbuddieWhatsappCell,
          'The homepage says bills and payment reminders can be sent on WhatsApp. The auto-repair page describes service reminders by SMS and WhatsApp for vehicle workshops. Connecting those reminders to an RO AMC list is not listed publicly.',
        ],
        [
          'Bills and payments',
          leadbuddieBillingCell,
          'This is the product the homepage describes: GST invoices, more than one tax rate, estimates and quotations, e-invoice and e-way bills, barcode billing, inventory, expenses and bill-wise profit. The retail billing page also lists GSTR reports on the free mobile plan.',
        ],
        [
          'Price',
          leadbuddiePriceParagraph,
          'Vyapar’s pages do not agree, so both are quoted. The retail billing page, which shows a modified date of 2 December 2026, lists a mobile free plan with limited access: 1 firm, invoices, GSTR reports, expense tracking and an audit trail. Mobile Silver is ₹699 a year, Gold ₹799 a year, Retail Pro ₹2,099 a year. Desktop on that page is a 7-day trial, then Silver ₹3,799 a year, Gold ₹4,099 a year, Retail Pro ₹8,999 a year. The desktop billing page labels those same desktop amounts as per month. The accounting-pricing page says the Android app’s functionalities are free with no limitations, that a paid option removes invoice branding and syncs devices, and it does not print a rupee price. It also says the app is not yet compatible with iOS. Vyapar’s llms.txt says the mobile app is on Android and iOS and that core features are free. Use the page you are buying from, and ask Vyapar which figure is current.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'which-fits',
      text: 'Which one fits the office',
    },
    {
      type: 'p',
      text: 'A counter that lives on GST bills, stock and the accountant’s export will find that work described on Vyapar’s pages. A service desk that lives on whose filter is due, whose AMC ends, and which engineer has the address will find that work described on LeadBuddie’s RO pages. Using a billing app for the invoice and a service list for the visit is a normal split. This page does not ask you to throw away a billing tool that already files your GST.',
    },
    {
      type: 'choices',
      items: [
        {
          title: 'LeadBuddie fits when',
          text: leadbuddieFit,
          href: APP_URL,
          label: 'Sign up and upload your Excel',
        },
        {
          title: 'Vyapar fits when',
          text: 'The job in front of you is the GST bill, the stock, the e-way bill or the payment reminder. Vyapar’s homepage is written for that. For an RO due list and an engineer job card, the public RO pages do not list those features. Check the plan page you would actually pay, because Vyapar’s public prices are not consistent.',
          href: 'https://vyaparapp.in/free/billing-software-for-retail-shop',
          label: 'Read Vyapar’s retail plan list',
          external: true,
        },
      ],
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'sources',
      intro: `Vyapar pages read on ${COMPETITOR_CHECKED}. The AMC glossary shows its own update date of 31 March 2025. The retail billing page shows a modified date of 2 December 2026. LeadBuddie features are from the RO and pricing pages on this site.`,
      items: [
        { label: 'Vyapar homepage', href: 'https://vyaparapp.in/' },
        { label: 'Vyapar accounting pricing', href: 'https://vyaparapp.in/accounting-pricing' },
        { label: 'Vyapar retail billing plans', href: 'https://vyaparapp.in/free/billing-software-for-retail-shop' },
        { label: 'Vyapar desktop billing page', href: 'https://vyaparapp.in/gst-accounting-pc' },
        { label: 'Vyapar appliance inventory', href: 'https://vyaparapp.in/free/inventory-management-software/appliance' },
        { label: 'Vyapar AMC invoice glossary', href: 'https://vyaparapp.in/glossaries/invoicing/what-is-amc-invoice' },
        { label: 'Vyapar car-dealer accounting', href: 'https://vyaparapp.in/free/small-business-accounting-software/car-dealer' },
        { label: 'Vyapar auto-repair invoicing', href: 'https://vyaparapp.in/free/invoicing-software/auto-repair' },
        { label: 'Vyapar llms.txt', href: 'https://vyaparapp.in/llms.txt' },
      ],
    },
  ],
  faq: [
    {
      question: 'Can Vyapar replace RO service software?',
      answer:
        'Vyapar’s public pages describe GST billing, inventory, payment reminders and, in an AMC glossary, AMC invoices plus an alert for a service or a renewal. They do not describe an RO customer record with the purifier, the filter due date, the AMC amount and an engineer job card together. For that service list, Vyapar is not a like-for-like substitute on the pages checked. For the tax invoice, LeadBuddie does not list GST billing.',
    },
    {
      question: 'Can an RO dealer use both?',
      answer:
        'Yes. Nothing on either site says you must pick only one. Vyapar is written for the bill. LeadBuddie RO is written for the visit and the renewal. This page does not invent a sync between them. A sync is not listed publicly.',
    },
    {
      question: 'What does LeadBuddie cost next to Vyapar?',
      answer: leadbuddiePriceParagraph,
    },
    {
      question: 'Why are Vyapar’s prices quoted two ways?',
      answer:
        'The retail billing page lists desktop Silver at ₹3,799 a year, Gold at ₹4,099 a year and Retail Pro at ₹8,999 a year. The desktop billing page labels those same amounts as per month. The accounting-pricing page describes a free Android app and does not print those rupee prices. The free mobile plan is “limited access” on the retail page and “no limitations” on the accounting-pricing page. Both wordings are on Vyapar’s site.',
    },
    {
      question: 'Does LeadBuddie make GST invoices?',
      answer:
        'GST invoices, e-invoices and e-way bills are not listed publicly for LeadBuddie. LeadBuddie records the payment against the visit. If the office needs a GST invoice, that remains a billing tool’s job on the pages checked here.',
    },
  ],
}
