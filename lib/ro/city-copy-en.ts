import { CITY_CHROME } from './city-chrome'
import type { RoCitySlug } from './cities'
import type { RoCityCopy } from './city-types'

const price = CITY_CHROME.en.priceLine

/**
 * English city pages. Each city is written as its own service day.
 * Product claims stay inside CITY_CHROME and match /ro.
 */
export const cityCopyEn: Record<RoCitySlug, RoCityCopy> = {
  coimbatore: {
    title: 'RO service software in Coimbatore | LeadBuddie',
    description:
      'RO service software for Coimbatore water-purifier shops. Customers, AMC renewals, filter-change reminders and technician jobs in one place. Starts from ₹999. Every new signup gets 1 month of Growth free.',
    keywords:
      'RO service software Coimbatore, water purifier AMC app Coimbatore, RO service CRM Coimbatore, RO service management Coimbatore, water purifier service software Coimbatore, LeadBuddie RO Coimbatore',
    eyebrow: 'For RO and water-purifier shops in Coimbatore',
    h1: 'RO service software for Coimbatore shops',
    lede:
      'A Coimbatore shop can have an RS Puram house in the morning, a Peelamedu call at noon and a Saravanampatti flat before evening. LeadBuddie RO keeps the customer, the purifier, the next filter change and the AMC date on one record.',
    intro:
      'This page is for owners who install and service RO and water purifiers in Coimbatore, and on the road toward Tiruppur. Add your first job when you sign up. WhatsApp is optional.',
    trust: [
      'RS Puram, Gandhipuram, Peelamedu and Saravanampatti on one list',
      'Filter-change dates and AMC end dates sit with the customer',
      'The engineer gets a job card instead of a forwarded chat',
    ],
    localEyebrow: 'How Coimbatore shops actually work',
    localTitle: 'Two sides of the city, and often a Tiruppur stop.',
    localParagraphs: [
      'Coimbatore is not one kind of service call. Older houses around RS Puram, Town Hall and Gandhipuram sit next to a different kind of work: flats along Saravanampatti, Peelamedu and Ganapathy, where the office needs the block and the flat, not only the street.',
      'Many shops also take work toward Kuniyamuthur, Singanallur or Tiruppur on the same day. The person at the counter cannot keep that in a register that stays at the shop while the engineer is already on the bike.',
      'LeadBuddie RO is the service list for that day. It does not ask you to change how you sell purifiers. It keeps the customer you already service, the unit you installed, and the date you said you would come back.',
    ],
    localPoints: [
      {
        title: 'Houses and flats on one list',
        copy: 'An independent house in Vadavalli and a flat in Saibaba Colony do not need two books. The address and the purifier stay on the same customer.',
      },
      {
        title: 'The counter and the bike',
        copy: 'When the phone rings at the shop, the next service date should be on the record. The engineer should not have to call back and ask which unit it was.',
      },
      {
        title: 'Coimbatore and the Tiruppur road',
        copy: 'A job in Tiruppur is a different trip from a job near Race Course. The area is on the record, so the office can group the day before anyone leaves.',
      },
    ],
    audienceEyebrow: 'Who in Coimbatore it is for',
    audienceTitle: 'Dealers and AMC shops that have outgrown the notebook.',
    audienceLede:
      'You already know the houses. The gap is the next visit: which purifier, which filter change, which AMC ends this month, and who is riding out to Gandhipuram.',
    audiences: [
      {
        title: 'Residential dealers',
        copy: 'Homes you fitted in RS Puram, Ramnagar or Singanallur, and still service. The complaint and the installation live on one customer, not in a second diary.',
      },
      {
        title: 'Installers',
        copy: 'The model, the day you installed it and the address stay together, whether the job was a new unit in Saravanampatti or a replacement in Peelamedu.',
      },
      {
        title: 'Service centres',
        copy: 'A missed call from Ganapathy becomes a service request on that customer. The office assigns it. It does not live only in someone’s phone.',
      },
      {
        title: 'AMC shops',
        copy: 'Contract start, end and amount sit on the Coimbatore customer. Renewal is a list you can open, not a date you hope you remember in a side file.',
      },
    ],
    capabilityEyebrow: 'What you can run',
    capabilityTitle: 'The Coimbatore service day, on the record.',
    capabilityLede:
      'These are parts of an RO service business LeadBuddie RO already keeps. Nothing on this page is a feature we are still building.',
    capabilities: [
      {
        id: 'customers',
        title: 'One customer database for the city',
        copy: 'Houses, flats and the occasional Tiruppur address sit in one database. Excel import is on every plan if the office already has a sheet. You can also add a customer when the first job comes in.',
      },
      {
        id: 'installations',
        title: 'The purifier that was actually fitted',
        copy: 'Model, installation date and address stay on the customer. The next time a Saibaba Colony flat calls, nobody has to guess which unit is under the sink.',
      },
      {
        id: 'dues',
        title: 'Filter changes and service dues',
        copy: 'See upcoming filter changes and other service visits for Coimbatore customers, instead of flipping a register or an old sheet at the counter.',
      },
      {
        id: 'requests',
        title: 'A service request on the customer',
        copy: 'When someone in Kuniyamuthur asks for service, the request sits on their record for the office to assign. It is not a loose note beside the phone.',
      },
      {
        id: 'engineers',
        title: 'Assign the engineer a job card',
        copy: 'Hand the engineer a digital job card with the customer, the area and the purifier. A Gandhipuram visit and a Saravanampatti visit do not get mixed up in a chat thread.',
      },
      {
        id: 'history',
        title: 'Close the visit and record the payment',
        copy: 'Mark the job complete, keep what was done, and record what that visit paid. The next person at the Coimbatore counter can see the last visit.',
      },
      {
        id: 'amc',
        title: 'AMC dates for the customers you already cover',
        copy: 'Start, end and amount stay on the customer. A renewal in Peelamedu is a row on the list, not a date stored in a side file.',
      },
    ],
    dayEyebrow: 'A Coimbatore working day',
    dayTitle: 'From the phone call to a closed job.',
    dayLede:
      'The same customer record carries the purifier, the due date, the engineer’s job and the AMC. The office does not retype it at each step.',
    day: [
      {
        title: 'The shop takes the call',
        copy: 'Name, area and what they asked for go on the customer. A new complaint does not start a new notebook.',
      },
      {
        title: 'See who is due today',
        copy: 'Filter changes and open requests for RS Puram, Peelamedu and the rest of the city sit on one list.',
      },
      {
        title: 'Send the engineer with a job card',
        copy: 'Address, purifier and the reason for the visit travel with the job, including a stop on the way toward Tiruppur.',
      },
      {
        title: 'Close it and check the AMC',
        copy: 'Completion, history and the payment stay on that job. The AMC end date is still on the same customer when you look next week.',
      },
    ],
    engineerTitle: 'The engineer’s phone, between RS Puram and Saravanampatti.',
    engineerLede:
      'On Growth, the LeadBuddie Engineer app shows the visit you assign. The engineer opens the job card on the phone and marks the job complete when the work in that house or flat is done. Your Coimbatore office still decides who goes.',
    manualTitle: 'Run the Coimbatore list by hand. Add WhatsApp when you want it.',
    manualLede:
      'Plenty of counters here still remind a customer with a phone call. You can keep doing that. LeadBuddie RO runs customers, dues, booking, job cards, payments and AMC renewals without WhatsApp. Connect WhatsApp only when you want reminders and follow-ups to go out from the product.',
    pricingTitle: 'The same monthly prices for a Coimbatore shop.',
    pricingLede:
      'A single-counter shop and a shop with field engineers use the same monthly prices. Reminder limits sit on the pricing page.',
    faqTitle: 'Questions Coimbatore RO shops ask',
    faqLede: 'Support is a real person.',
    faq: [
      {
        question: 'Can one Coimbatore shop keep houses and flats on the same list?',
        answer:
          'Yes. A house in RS Puram and a flat in Saravanampatti are both customers. The address, the purifier and the next service sit on that record.',
      },
      {
        question: 'Do I need WhatsApp to run jobs in Coimbatore?',
        answer:
          'No. The counter can book the visit, assign the engineer, hand over the job card, record the payment and track the AMC without WhatsApp. Connect it when you want those reminders to go out on their own. WhatsApp conversation charges may apply separately via your Meta account.',
      },
      {
        question: 'What does LeadBuddie RO cost for a Coimbatore shop?',
        answer: `A Coimbatore shop pays the same monthly prices as every other shop. ${price}`,
      },
      {
        question: 'Can the engineer close a Coimbatore job from the bike?',
        answer:
          'On Growth, the LeadBuddie Engineer app shows the assigned job, the digital job card and a way to mark the job complete on the phone. The office still assigns the work.',
      },
      {
        question: 'Do I have to bring my whole customer list before the first job?',
        answer:
          'No. Add the first job — the customer, the area and the visit — when you sign up. Excel import is included on every plan if you already keep a sheet. You are not asked to load the whole list before you can work.',
      },
    ],
    nearbyTitle: 'RO service software in nearby cities',
    nearbyLede:
      'The same LeadBuddie RO, written for the day shops in those cities actually run. Tiruppur, Erode and Salem are the trips next door to Coimbatore.',
    finalTitle: 'Add the first Coimbatore job today.',
    finalLede:
      'Sign up, add the customer and the visit, and keep the next filter change on the record. Connect WhatsApp when you want reminders to go out on their own.',
  },
}
