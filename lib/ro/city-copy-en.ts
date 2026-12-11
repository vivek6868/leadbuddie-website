import { restCityCopyEn } from './city-copy-rest-en'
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
        copy: 'Houses, flats and the occasional Tiruppur address sit in one database. Excel import is included in Mini, Starter, Growth and Scale if the office already has a sheet. You can also add a customer when the first job comes in.',
      },
      {
        id: 'installations',
        title: 'The purifier that was actually fitted',
        copy: 'Model, installation date and address stay on the customer. The next time a Saibaba Colony flat calls, nobody has to guess which unit is under the sink.',
      },
      {
        id: 'dues',
        title: 'Filter changes on the Service Due list',
        copy: 'The Service Due list shows upcoming filter changes for Coimbatore customers. Set the interval to 4, 6, 8 or 12 months, or Custom, instead of flipping a register at the counter.',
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
        title: 'AMC Renewals for the customers you already cover',
        copy: 'Cover from and Cover to sit on the customer in the AMC Renewals list. A Peelamedu renewal is a row there, not a date stored in a side file.',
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
      'Plenty of counters here still remind a customer with a phone call. You can keep doing that. LeadBuddie RO runs customers, the Service Due list, booking, job cards, payments and the AMC Renewals list without WhatsApp. Connect WhatsApp when you want the reminder to open pre-filled, so you can tap send.',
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
          'No. The counter can book the visit, assign the engineer, hand over the job card, record the payment and track the AMC without WhatsApp. With WhatsApp, the reminder opens pre-filled and you tap send. WhatsApp conversation charges may apply separately via your Meta account.',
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
          'No. Add the first job — the customer, the area and the visit — when you sign up. Excel import is included on every paid plan if you already keep a sheet. You are not asked to load the whole list before you can work.',
      },
    ],
    nearbyTitle: 'RO service software in nearby cities',
    nearbyLede:
      'The same LeadBuddie RO, written for the day shops in those cities actually run. Tiruppur, Erode and Salem are the trips next door to Coimbatore.',
    finalTitle: 'Add the first Coimbatore job today.',
    finalLede:
      'Sign up, add the customer and the visit, and keep the next filter change on the Service Due list. When you connect WhatsApp, the reminder opens pre-filled and you tap send.',
  },
  chennai: {
    title: 'Water purifier AMC app for Chennai RO shops | LeadBuddie',
    description:
      'Water purifier AMC app for Chennai RO shops. Customers, filter-change reminders, technician routes and AMC renewals in one place. Starts from ₹999. Every new signup gets 1 month of Growth free.',
    keywords:
      'water purifier AMC app Chennai, RO service software Chennai, RO service CRM Chennai, RO AMC software Chennai, water purifier service software Chennai, LeadBuddie RO Chennai',
    eyebrow: 'For RO and water-purifier shops in Chennai',
    h1: 'A water purifier AMC app for Chennai shops',
    lede:
      'In Chennai the street is not the job. A Velachery tower, an Anna Nagar flat and a Tambaram house can all call before noon, and the engineer still has to know the block, the flat and which purifier is inside.',
    intro:
      'This page is for shops that install and service RO and water purifiers across Chennai, from Ambattur and Perambur to OMR, Adyar and Chromepet. Sign up and add the first job. WhatsApp can wait.',
    trust: [
      'Tower, flat and purifier on the job card',
      'OMR, Anna Nagar and Tambaram visible before anyone leaves',
      'AMC end date on the customer, not in a separate sheet',
    ],
    localEyebrow: 'How Chennai shops actually work',
    localTitle: 'A Chennai service day is a route, not a lane.',
    localParagraphs: [
      'Chennai shops rarely work one neighbourhood. A south-side counter may take Velachery, Sholinganallur and the OMR flats in a morning, then still have Adyar or T. Nagar on the list. A north-side shop is doing Ambattur, Perambur and Anna Nagar. Those are different trips.',
      'The address that matters is often inside a gate: the tower, the block, the flat. A rider who only has the street name calls the office again, and the rest of the route slips. Older houses in Mylapore or West Mambalam are a different kind of stop from a new block in Porur, and the record should show which one it is.',
      'LeadBuddie RO is the list for that route. The customer, the installed purifier, the filter change you promised and the AMC end date stay together, so the counter can build today’s run before the engineer is in traffic.',
    ],
    localPoints: [
      {
        title: 'The gate, not only the street',
        copy: 'Velachery and Sholinganallur calls need the tower and the flat on the job. The street alone does not get the engineer to the right door.',
      },
      {
        title: 'South route and north route',
        copy: 'OMR and Ambattur do not belong on the same ride. The area is on the customer, so the office can split the day instead of discovering it at the signal.',
      },
      {
        title: 'Renewals while the rider is out',
        copy: 'An AMC ending in Adyar or Tambaram should be a row the counter can see, even when nobody is free to flip a paper file.',
      },
    ],
    audienceEyebrow: 'Who in Chennai it is for',
    audienceTitle: 'Shops whose notebook cannot keep up with the city’s size.',
    audienceLede:
      'You already cover the buildings. The miss is the next visit: which tower, which purifier, which filter change, and which AMC ends while the rider is still on the OMR.',
    audiences: [
      {
        title: 'Apartment-belt dealers',
        copy: 'Flats you fitted along OMR, Velachery, Porur or Anna Nagar. The association and the flat number live with the installation, not in a chat you cannot search.',
      },
      {
        title: 'Shops with two belts',
        copy: 'A counter that takes both Tambaram and the city side, or both Ambattur and Perambur. Each job shows its area before it is assigned.',
      },
      {
        title: 'Service centres',
        copy: 'The phone at the counter and the rider on the road are not looking at the same notebook. The open request sits on the Chennai customer until someone assigns it.',
      },
      {
        title: 'AMC desks',
        copy: 'Start, end and amount stay on the customer. A Chromepet renewal does not depend on who remembers the contract month.',
      },
    ],
    capabilityEyebrow: 'What you can run',
    capabilityTitle: 'The Chennai route, written on the customer.',
    capabilityLede:
      'LeadBuddie RO already keeps these parts of an RO service business. This page does not add a feature that is still being built.',
    capabilities: [
      {
        id: 'customers',
        title: 'Customers across a large city',
        copy: 'Velachery towers and Mylapore houses can sit in one database. Excel import is included in Mini, Starter, Growth and Scale when a sheet already exists. The first Chennai job can also be added on its own.',
      },
      {
        id: 'installations',
        title: 'Which purifier is in that flat',
        copy: 'Model, installation date and the full address stay on the customer. The next call from the same Anna Nagar block does not start with “which unit did we fit?”',
      },
      {
        id: 'dues',
        title: 'Today’s route on the Service Due list',
        copy: 'The Service Due list shows the next visit for each Chennai customer. Pick 4, 6, 8 or 12 months, or Custom, so a Tambaram run and an Adyar run are visible before the bike leaves.',
      },
      {
        id: 'requests',
        title: 'A request that survives the missed call',
        copy: 'When a Porur flat asks for service and the rider is already out, the request stays on that customer for the counter to assign. It is not a scrap next to the phone.',
      },
      {
        id: 'engineers',
        title: 'A job card the rider can use at the gate',
        copy: 'Assign the engineer a digital job card with the customer, the area and the purifier. An OMR stop and an Ambattur stop cannot be swapped by accident in a forwarded message.',
      },
      {
        id: 'history',
        title: 'What happened on the last Chennai visit',
        copy: 'Close the job, keep the work that was done, and record the payment for that visit. The next person at the counter can see it without calling the rider.',
      },
      {
        id: 'amc',
        title: 'AMC Renewals for the buildings you cover',
        copy: 'Cover from and Cover to stay on the customer in the AMC Renewals list. A renewal in T. Nagar or Chromepet is a row there, not a file that only one person opens.',
      },
    ],
    dayEyebrow: 'A Chennai working day',
    dayTitle: 'Build the route, then close the visits.',
    dayLede:
      'One customer record holds the purifier, the due date, the engineer’s job and the AMC. The counter does not type it again at every signal.',
    day: [
      {
        title: 'Take the call with the flat number',
        copy: 'Name, tower or street, and what they asked for go on the customer. A new complaint from the same block does not open a fresh book.',
      },
      {
        title: 'Sort the dues into routes',
        copy: 'Filter changes and open requests show together, so OMR jobs are not mixed into an Ambattur ride.',
      },
      {
        title: 'Send the job card before the gate',
        copy: 'Address, purifier and the reason for the visit travel with the engineer. The rider should not have to phone the shop from the lobby.',
      },
      {
        title: 'Close the visit, then look at the AMC',
        copy: 'Completion, history and payment stay on that job. The contract end date is still there when the counter plans next week’s renewals.',
      },
    ],
    engineerTitle: 'The engineer’s phone, from the gate to the flat.',
    engineerLede:
      'Growth includes the LeadBuddie Engineer app. The Chennai visit you assign appears on the phone, with the job card, and the engineer marks it complete when that flat is done. The office still chooses who rides where.',
    manualTitle: 'Run Chennai jobs by hand. Connect WhatsApp only if you want it.',
    manualLede:
      'A lot of Chennai counters still call the customer themselves. That can continue. Customers, the Service Due list, booking, job cards, payments and the AMC Renewals list all work with no WhatsApp connection. Connect it when you want the reminder to open pre-filled, and you tap send.',
    pricingTitle: 'Chennai shops use the same monthly prices.',
    pricingLede:
      'A one-person counter in Tambaram and a shop with riders on OMR pay the same monthly prices. Reminder limits are on the pricing page.',
    faqTitle: 'Questions Chennai RO shops ask',
    faqLede: 'Support is a real person.',
    faq: [
      {
        question: 'Can a Chennai job card carry the tower and the flat?',
        answer:
          'Yes. The customer record holds the address you enter, including the block and flat, plus the purifier and the reason for the visit. The street name does not have to be the whole address.',
      },
      {
        question: 'We get calls from OMR and from Ambattur. Is that one list?',
        answer:
          'Yes, if it is the same shop. Both areas sit on their customers so the counter can see they are different routes before anyone is assigned.',
      },
      {
        question: 'What does the AMC app cost for a Chennai shop?',
        answer: `Chennai uses the same monthly prices. ${price}`,
      },
      {
        question: 'Do riders in Chennai need WhatsApp to receive a job?',
        answer:
          'No. On Growth the LeadBuddie Engineer app shows assigned jobs, the digital job card and job completion on the phone. A WhatsApp reminder opens pre-filled and the owner taps send. Meta may charge conversations on your own account.',
      },
      {
        question: 'Must we load every Chennai customer before the first job?',
        answer:
          'No. Sign up and add the first job. Excel import is included on every paid plan if a sheet is already in the office. The product does not ask you to load the full list first.',
      },
    ],
    nearbyTitle: 'RO service software in other Tamil Nadu cities',
    nearbyLede:
      'The same LeadBuddie RO, with a page for the way shops in that city run the day. Chennai’s routes are on this page.',
    finalTitle: 'Add the first Chennai job today.',
    finalLede:
      'Sign up, put the flat and the purifier on the record, and send the engineer with a job card. A WhatsApp reminder opens pre-filled, and you tap send.',
  },
  ...restCityCopyEn,
}
