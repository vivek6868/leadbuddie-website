import { CITY_CHROME } from './city-chrome'
import type { RoCityCopy } from './city-types'

const price = CITY_CHROME.en.priceLine

/** Madurai, Salem, Erode, Trichy and Tiruppur. Each day is written separately. */
export const restCityCopyEn = {
  madurai: {
    title: 'RO service CRM for Madurai dealers | LeadBuddie',
    description:
      'RO service CRM for Madurai water-purifier dealers. Ward visits, the Service Due list, AMC Renewals and technician jobs in one place. Starts from ₹999. Every new signup gets 1 month of Growth free.',
    keywords:
      'RO service CRM Madurai, RO service software Madurai, water purifier AMC app Madurai, RO dealer software Madurai, water purifier service Madurai, LeadBuddie RO Madurai',
    eyebrow: 'For RO and water-purifier shops in Madurai',
    h1: 'RO service CRM for Madurai shops',
    lede:
      'Madurai is a compact city, and that is the trap. The engineer is already in Sellur or Goripalayam while the notebook is still on the counter near the temple, so the next filter change is a guess.',
    intro:
      'This page is for dealers who service homes around Sellur, Anna Nagar, KK Nagar, Tirupparankundram and the bypass. Add the first job after you sign up. A WhatsApp reminder, if you connect it, opens pre-filled for you to send.',
    trust: [
      'Sellur, Goripalayam and KK Nagar on one customer',
      'Service Due list for the ward you are covering today',
      'AMC Renewals with Cover from and Cover to',
    ],
    localEyebrow: 'How Madurai shops actually work',
    localTitle: 'The city is small. The engineer is still not at the counter.',
    localParagraphs: [
      'A Madurai shop often sits on a main road and covers a handful of wards from there: Sellur, Goripalayam, Simmakkal, Anna Nagar, Palanganatham, Thirunagar. The ride is short. The problem is that the person who answered the phone is not the person standing in the customer’s kitchen.',
      'Older houses near the temple and newer colonies toward Mattuthavani or Tirupparankundram land on the same counter. One needs a lane and a door. The other needs the colony name. If that detail stays in someone’s memory, the second call of the morning starts from zero.',
      'LeadBuddie RO is the counter’s copy of the day. The Service Due list shows who is waiting in which ward. The AMC Renewals list holds Cover from and Cover to. The engineer leaves with a job card, not with a promise to “check the book later”.',
    ],
    localPoints: [
      {
        title: 'A ward, not a highway',
        copy: 'Sellur in the morning and KK Nagar after lunch can be one person’s round. The list should show both before the bike moves, so the counter does not rebuild the day by phone.',
      },
      {
        title: 'The book stays, the rider does not',
        copy: 'When the shop is busy, the register cannot travel. The open request has to sit on the Madurai customer until someone assigns it.',
      },
      {
        title: 'Temple-side houses and bypass colonies',
        copy: 'A lane house and a house off the bypass are different stops. The address on the job card should say which, so the rider does not circle the wrong street.',
      },
    ],
    audienceEyebrow: 'Who in Madurai it is for',
    audienceTitle: 'Dealers whose ward work has outgrown a single register.',
    audienceLede:
      'You know the houses. What slips is the return visit: which purifier, which ward, and which AMC’s Cover to date is this month.',
    audiences: [
      {
        title: 'Ward dealers',
        copy: 'Homes you fitted in Sellur, Goripalayam or Vilangudi and still visit. The complaint goes on that customer, beside the installation.',
      },
      {
        title: 'Installers',
        copy: 'Model and fitment date stay with the address, whether the unit went into an old house or a newer colony near Tirupparankundram.',
      },
      {
        title: 'Counter-and-rider shops',
        copy: 'One person answers. Another person rides. The Service Due list is what they both can look at.',
      },
      {
        title: 'AMC counters',
        copy: 'Cover from and Cover to are fields on the AMC Renewals list. A KK Nagar renewal is not a month you hope to recall.',
      },
    ],
    capabilityEyebrow: 'What you can run',
    capabilityTitle: 'Madurai wards, written down before the rider leaves.',
    capabilityLede:
      'These are parts of the RO service product that already exist. The page does not promise a tool that is still being made.',
    capabilities: [
      {
        id: 'customers',
        title: 'Every ward on one customer record',
        copy: 'A Sellur house and a Mattuthavani colony can share one database. Excel import is included on every paid plan. You can also type the first Madurai job without a full sheet.',
      },
      {
        id: 'installations',
        title: 'The unit in that kitchen',
        copy: 'Model, the day it was fitted and the address stay together. The next Goripalayam call does not begin with a search through old bills.',
      },
      {
        id: 'dues',
        title: 'Service Due for today’s wards',
        copy: 'Open the Service Due list and see Madurai visits that are coming up. The interval is 4, 6, 8 or 12 months, or Custom.',
      },
      {
        id: 'requests',
        title: 'The missed call becomes a request',
        copy: 'Someone in Palanganatham asks for service while the rider is in Anna Nagar. The request stays on the customer until the counter assigns it.',
      },
      {
        id: 'engineers',
        title: 'A job card for a short Madurai round',
        copy: 'Assign the engineer with the ward, the door and the purifier on a digital job card. Two nearby stops do not collapse into one vague message.',
      },
      {
        id: 'history',
        title: 'What the last ward visit changed',
        copy: 'Close the job, keep the work, and record the payment. The next person at the Madurai counter can see it when the same house calls again.',
      },
      {
        id: 'amc',
        title: 'AMC Renewals with Cover from and Cover to',
        copy: 'Those two dates, and the amount, sit on the AMC Renewals list. A Tirupparankundram contract is a row you can open, not a diary line.',
      },
    ],
    dayEyebrow: 'A Madurai working day',
    dayTitle: 'Answer at the counter. Close the job in the ward.',
    dayLede:
      'The customer holds the purifier, the Service Due date, the job and the AMC. Nobody copies it into a second book between calls.',
    day: [
      {
        title: 'Write the ward while they are still on the phone',
        copy: 'Name, area and the ask go on the customer. A second complaint from the same lane does not start a fresh page.',
      },
      {
        title: 'Read the Service Due list by area',
        copy: 'Filter changes for Sellur and open requests for KK Nagar show before you decide the round.',
      },
      {
        title: 'Hand over the job card',
        copy: 'Address, purifier and the visit reason go with the engineer. He should not have to ride back and ask which house.',
      },
      {
        title: 'Close it, then glance at Cover to',
        copy: 'Completion and payment stay on the job. Cover to on the AMC Renewals list is still there for the renewals you will call this week.',
      },
    ],
    engineerTitle: 'The phone in the ward, not a callback to the shop.',
    engineerLede:
      'Growth includes the LeadBuddie Engineer app. A Madurai job you assign shows on the phone with the job card, and the engineer marks it complete in that house. The counter still chooses the round.',
    manualTitle: 'Run Madurai by phone calls. Add WhatsApp when you want the text ready.',
    manualLede:
      'Plenty of Madurai counters already ring the customer. Keep that. The Service Due list, booking, job cards, payments and AMC Renewals work with no WhatsApp. If you connect it, the reminder opens pre-filled and you tap send.',
    pricingTitle: 'Madurai pays the same monthly prices.',
    pricingLede:
      'A one-ward shop and a shop that covers the bypass use one price list. Reminder limits are written on the pricing page.',
    faqTitle: 'Questions Madurai RO shops ask',
    faqLede: 'Support is a real person.',
    faq: [
      {
        question: 'Can the Madurai counter see a job while the engineer is in another ward?',
        answer:
          'Yes. The Service Due list and the open request stay on the customer. The person at the shop does not need the paper register in order to know who is waiting.',
      },
      {
        question: 'Do I need WhatsApp for a Madurai ward round?',
        answer:
          'No. Booking, assignment, the job card, payment and AMC Renewals work without it. If you connect WhatsApp, the reminder opens pre-filled and the owner taps send. Conversation charges may apply on your Meta account.',
      },
      {
        question: 'What are the monthly prices for a Madurai shop?',
        answer: `Madurai uses the published monthly prices. ${price}`,
      },
      {
        question: 'Where do Cover from and Cover to go for a Madurai AMC?',
        answer:
          'On the AMC Renewals list, on that customer. The amount sits with those dates. It is not a separate notebook for contracts.',
      },
      {
        question: 'Must the whole Madurai list be loaded before one job?',
        answer:
          'No. Add the first job when you sign up. Excel import is included on every paid plan if a sheet already exists. You are not asked to load everyone first.',
      },
    ],
    nearbyTitle: 'RO service software in nearby cities',
    nearbyLede:
      'Trichy and Salem are the next long rides from Madurai. Each has its own page. The product is still LeadBuddie RO.',
    finalTitle: 'Add the first Madurai job from the counter.',
    finalLede:
      'Sign up, put the ward and the purifier on the customer, and look at the Service Due list before the bike leaves. You tap send if a WhatsApp reminder is open.',
  },
  salem: {
    title: 'RO service software for Salem shops | LeadBuddie',
    description:
      'RO service software for Salem shops that also ride to nearby towns. Customers, Service Due, AMC Renewals and job cards together. Starts from ₹999. Every new signup gets 1 month of Growth free.',
    keywords:
      'RO service software Salem, water purifier AMC app Salem, RO service CRM Salem, RO service Salem Tamil Nadu, water purifier service Salem, LeadBuddie RO Salem',
    eyebrow: 'For RO and water-purifier shops in Salem',
    h1: 'RO service software for Salem and its nearby towns',
    lede:
      'A Salem morning can be Hasthampatti and Fairlands. The afternoon can be a planned ride to Attur or Mettur. Those are not the same list item, and a single diary hides which is which.',
    intro:
      'This page is for owners who service RO and water purifiers in Salem city and in the towns they already cover. Sign up and add one job. WhatsApp stays optional, and a reminder opens pre-filled for you to send.',
    trust: [
      'City jobs and town jobs marked by area',
      'Service interval of 4, 6, 8 or 12 months, or Custom',
      'Cover from and Cover to on AMC Renewals',
    ],
    localEyebrow: 'How Salem shops actually work',
    localTitle: 'Salem city in the morning. A town only if you planned it.',
    localParagraphs: [
      'Salem shops live in two clocks. Hasthampatti, Fairlands, Ammapet, Gugai, Suramangalam and Shevapet are city stops you can chain. Attur, Mettur or a call from Kondalampatti’s edge is a trip you have to choose, not a lane you pass on the way to the next house.',
      'If the due book does not say which jobs are inside the city, the engineer leaves for a town and the Fairlands filters wait until tomorrow. The counter finds out when the customer calls again.',
      'LeadBuddie RO keeps the area on the customer. The Service Due list is how you split a Salem day. Cover from and Cover to on the AMC Renewals list tell you which contracts end while the rider is out of the city.',
    ],
    localPoints: [
      {
        title: 'City chain versus town ride',
        copy: 'Fairlands and Ammapet can share a morning. Attur cannot be squeezed in because someone folded the page wrong.',
      },
      {
        title: 'The counter plans before the bike',
        copy: 'Service Due shows the next Salem visit with its area. The office groups the city, then decides if a town is worth the afternoon.',
      },
      {
        title: 'Contracts that end on a travel day',
        copy: 'An AMC in Gugai should still be visible when the engineer is on the Mettur road. Cover to is on the record, not in a file at the shop you cannot open.',
      },
    ],
    audienceEyebrow: 'Who in Salem it is for',
    audienceTitle: 'Shops that cover a city and the towns around it.',
    audienceLede:
      'The gap is not “do we have customers”. It is knowing which Salem visit is a city hop and which one burns the rest of the day.',
    audiences: [
      {
        title: 'City dealers',
        copy: 'Houses in Hasthampatti, Fairlands and Ammapet that you still service. The purifier and the next due sit on that customer.',
      },
      {
        title: 'Town-route shops',
        copy: 'You already go to Attur or Mettur when the day allows. The job should say so before anyone is assigned.',
      },
      {
        title: 'Service counters',
        copy: 'Requests from Gugai and from a town do not belong in one unmarked pile. Assignment happens after the area is visible.',
      },
      {
        title: 'AMC books',
        copy: 'Cover from and Cover to are how a Salem contract is stored. The amount stays on the same AMC Renewals row.',
      },
    ],
    capabilityEyebrow: 'What you can run',
    capabilityTitle: 'A Salem day you can split before anyone leaves.',
    capabilityLede:
      'Nothing below is a future feature. It is the service work LeadBuddie RO already keeps.',
    capabilities: [
      {
        id: 'customers',
        title: 'City customers and town customers together',
        copy: 'Hasthampatti and Attur can live in one database without looking like the same trip. Excel import is included on every paid plan. The first job can be typed in on its own.',
      },
      {
        id: 'installations',
        title: 'Which unit you left in that town',
        copy: 'Model, fitment date and address stay on the customer. A return call from Mettur does not depend on who drove there last time.',
      },
      {
        id: 'dues',
        title: 'Service Due, split by how far it is',
        copy: 'The Service Due list shows the next Salem visit. Set 4, 6, 8 or 12 months, or Custom, and read the area before you build the day.',
      },
      {
        id: 'requests',
        title: 'A town request that waits its turn',
        copy: 'An Attur customer asks for service while the rider is in Fairlands. The request stays on the record until you decide it is a town run.',
      },
      {
        id: 'engineers',
        title: 'A job card that names the place',
        copy: 'The digital job card carries the customer, the area and the purifier. A Shevapet stop is not written the same way as a Mettur stop.',
      },
      {
        id: 'history',
        title: 'The last visit, city or town',
        copy: 'Close the job and keep the payment with it. Next week the Salem counter can see what was done without asking the engineer to remember.',
      },
      {
        id: 'amc',
        title: 'Cover from and Cover to for Salem contracts',
        copy: 'Both dates are on the AMC Renewals list. A Gugai renewal is a row, including the amount, not a month circled in a diary.',
      },
    ],
    dayEyebrow: 'A Salem working day',
    dayTitle: 'Choose the city. Then decide on the town.',
    dayLede:
      'One record carries the purifier, the due, the job and the AMC, so the split between Salem and a town is a choice, not a surprise.',
    day: [
      {
        title: 'Mark the area on the call',
        copy: 'Name and place go on the customer while they are talking. A town name should be obvious on the screen.',
      },
      {
        title: 'Read Service Due before you promise a time',
        copy: 'City filter changes and a far visit should not be offered the same hour.',
      },
      {
        title: 'Assign only the run you mean',
        copy: 'The job card leaves with the engineer. He is not discovering Attur from a voice note in traffic.',
      },
      {
        title: 'Close the visit and check Cover to',
        copy: 'Payment and history stay on the job. The AMC Renewals list still shows which Salem contracts end soon.',
      },
    ],
    engineerTitle: 'The engineer’s phone, with the town written on it.',
    engineerLede:
      'On Growth, the LeadBuddie Engineer app shows the Salem job you assigned, the job card, and a way to mark it complete. The office still decides whether that job is in the city or out.',
    manualTitle: 'Keep calling Salem customers yourself, if that is how you work.',
    manualLede:
      'The Service Due list, booking, job cards, payments and AMC Renewals do not need WhatsApp. Connect it only when you want the message to open pre-filled. You tap send.',
    pricingTitle: 'One price list for a Salem shop.',
    pricingLede:
      'A Fairlands counter and a shop that rides to Attur pay the same monthly prices. The pricing page has the reminder limits.',
    faqTitle: 'Questions Salem RO shops ask',
    faqLede: 'Support is a real person.',
    faq: [
      {
        question: 'Can Salem city jobs and Attur jobs sit on one Service Due list?',
        answer:
          'Yes. Each customer keeps its area, so the counter can see a city visit and a town visit as different work before anyone leaves.',
      },
      {
        question: 'Who sends a Salem WhatsApp reminder?',
        answer:
          'The owner. The reminder opens pre-filled and the owner taps send. You can also run the whole service day with no WhatsApp. Meta may charge conversations on your account if you connect it.',
      },
      {
        question: 'What does a Salem shop pay per month?',
        answer: `Salem shops use the same monthly prices. ${price}`,
      },
      {
        question: 'How is a service interval chosen for a Salem customer?',
        answer:
          'On the Service Due list the interval is 4, 6, 8 or 12 months, or Custom. You set it for that customer’s purifier.',
      },
      {
        question: 'Do we have to bring every Salem customer on day one?',
        answer:
          'No. Add the first job. Excel import is included on every paid plan when you already have a sheet. The shop is not asked to load the full list before it can work.',
      },
    ],
    nearbyTitle: 'RO service software in nearby cities',
    nearbyLede:
      'Erode, Tiruppur, Coimbatore and Trichy are the other pages for shops on these roads. LeadBuddie RO is the same product.',
    finalTitle: 'Add the first Salem job, city or town.',
    finalLede:
      'Sign up and put the area on the customer so tomorrow’s Service Due list can be split. A WhatsApp reminder waits for you to tap send.',
  },
  erode: {
    title: 'Water purifier AMC app for Erode shops | LeadBuddie',
    description:
      'Water purifier AMC app for Erode shops that also cover nearby towns. AMC Renewals, Service Due and job cards in one place. Starts from ₹999. Every new signup gets 1 month of Growth free.',
    keywords:
      'water purifier AMC app Erode, RO service software Erode, RO service CRM Erode, RO AMC Erode, water purifier service Erode, LeadBuddie RO Erode',
    eyebrow: 'For RO and water-purifier shops in Erode',
    h1: 'A water purifier AMC app for Erode shops',
    lede:
      'An Erode day often leaves the city. Thindal in the morning, then Bhavani, Gobichettipalayam or Perundurai later. The AMC dates have to travel with the job, or they stay in a book at the shop.',
    intro:
      'This page is for shops that fit and service RO and water purifiers in Erode and the towns around it. Sign up and add the first job. You tap send on a WhatsApp reminder after it opens pre-filled.',
    trust: [
      'Erode city and the town run on one list',
      'AMC Renewals with Cover from and Cover to',
      'Service Due intervals of 4, 6, 8 or 12 months, or Custom',
    ],
    localEyebrow: 'How Erode shops actually work',
    localTitle: 'The city first. The town when the round allows.',
    localParagraphs: [
      'Erode service is often a town run. Shops around Thindal, or on the Brough Road side, still get calls from Bhavani, Gobichettipalayam, Perundurai and Sathy. Those names are not neighbourhoods you walk between.',
      'A customer in the city and a customer in Gobi can both be due for a filter. If the only record is a notebook on the shop desk, the engineer who left at nine cannot see the second name until someone reads it out over the phone.',
      'LeadBuddie RO puts Cover from and Cover to on the AMC Renewals list and the next visit on the Service Due list. The job card carries the town name so the round is chosen in the shop, not at a junction.',
    ],
    localPoints: [
      {
        title: 'Name the town on the job',
        copy: 'Bhavani is not “nearby Erode” in the way Thindal is. The area on the customer is what stops the two being assigned as one errand.',
      },
      {
        title: 'AMC dates that leave with the rider',
        copy: 'Cover to should be visible before you send someone to Perundurai, so a renewal conversation can happen on that visit if you want it to.',
      },
      {
        title: 'The desk is not on the bike',
        copy: 'The Service Due list is the copy the counter and the engineer can both use while the shop stays open.',
      },
    ],
    audienceEyebrow: 'Who in Erode it is for',
    audienceTitle: 'Shops whose round includes the towns, not only the city.',
    audienceLede:
      'You already ride out. The miss is leaving with the wrong town, or coming back and finding an AMC date you did not have with you.',
    audiences: [
      {
        title: 'City counters',
        copy: 'Homes in Thindal and around the main roads that you still service between town trips.',
      },
      {
        title: 'Town-day shops',
        copy: 'Bhavani, Gobi or Perundurai when that is the day’s plan. The job names the place.',
      },
      {
        title: 'Installers',
        copy: 'The model and the fitment date stay with the Erode or town address, so the return visit knows the unit.',
      },
      {
        title: 'AMC shops',
        copy: 'Cover from and Cover to live on the AMC Renewals list with the amount. A town contract is not a loose slip.',
      },
    ],
    capabilityEyebrow: 'What you can run',
    capabilityTitle: 'An Erode round with the town written on it.',
    capabilityLede:
      'The items here are already in LeadBuddie RO. This page only describes them for an Erode shop’s day.',
    capabilities: [
      {
        id: 'customers',
        title: 'City and town customers in one place',
        copy: 'An Erode house and a Gobi house can share the database and still show different areas. Excel import is included on every paid plan. One job can be added without a full file.',
      },
      {
        id: 'installations',
        title: 'The purifier you fitted on that road',
        copy: 'Model, date and address stay on the customer. The next Perundurai call does not depend on a file that never left the shop.',
      },
      {
        id: 'dues',
        title: 'Service Due before you pick the town',
        copy: 'The Service Due list shows who is next. Choose 4, 6, 8 or 12 months, or Custom, and read the place name before you commit the bike.',
      },
      {
        id: 'requests',
        title: 'A Bhavani call that can wait for the right day',
        copy: 'The request sits on the customer. You assign it when Bhavani is actually the round, not because the note is on top of the pile.',
      },
      {
        id: 'engineers',
        title: 'Job card with the town on it',
        copy: 'Digital job card: customer, area, purifier, reason. An Erode stop and a Sathy stop cannot be swapped inside a chat.',
      },
      {
        id: 'history',
        title: 'Close the town visit the same day',
        copy: 'Completion and payment stay on the job. The Erode counter sees them without waiting for the engineer to narrate the round at night.',
      },
      {
        id: 'amc',
        title: 'AMC Renewals for city and town contracts',
        copy: 'Cover from and Cover to are on the AMC Renewals list. A Gobichettipalayam contract is a row with its amount.',
      },
    ],
    dayEyebrow: 'An Erode working day',
    dayTitle: 'Pick the towns, then leave.',
    dayLede:
      'The record already has the purifier, the due and the AMC, so the morning meeting is about the route, not about finding the paper.',
    day: [
      {
        title: 'Hear the town name and write it',
        copy: 'The customer gets the place while the call is live. “Near Erode” is not a useful address.',
      },
      {
        title: 'Build the round from Service Due',
        copy: 'See which filter changes are in the city and which are a town away.',
      },
      {
        title: 'Send the job card with that round',
        copy: 'The engineer leaves with the houses you chose, not with a stack of names to sort on the road.',
      },
      {
        title: 'Mark complete and check Cover to',
        copy: 'The visit closes on the phone. The AMC Renewals list is there when you are back at the desk.',
      },
    ],
    engineerTitle: 'The engineer’s phone on the road out of Erode.',
    engineerLede:
      'Growth includes the Engineer app. Assigned Erode and town jobs show on the phone, with the job card, and the engineer marks the visit complete. You still choose who goes to which town.',
    manualTitle: 'The Erode desk can work without WhatsApp.',
    manualLede:
      'Customers, Service Due, booking, job cards, payments and AMC Renewals run with no WhatsApp connection. Connect it when you want a reminder to open pre-filled. The owner taps send.',
    pricingTitle: 'Erode shops use the same monthly prices.',
    pricingLede:
      'A Thindal counter and a shop that rides to Gobi are on the same prices. Limits are on the pricing page.',
    faqTitle: 'Questions Erode RO shops ask',
    faqLede: 'Support is a real person.',
    faq: [
      {
        question: 'Can one Erode shop keep Bhavani and the city on the same AMC Renewals list?',
        answer:
          'Yes. Cover from and Cover to are stored per customer, with the area. The list can hold both. You still decide which places are today’s ride.',
      },
      {
        question: 'Will WhatsApp send the Erode reminder for me?',
        answer:
          'You send it. The reminder opens pre-filled and the owner taps send. The service records themselves do not need WhatsApp. If you connect a number, conversation charges may apply through Meta.',
      },
      {
        question: 'What is the monthly price for an Erode shop?',
        answer: `Erode pays the same published prices. ${price}`,
      },
      {
        question: 'Which service intervals can I set in Erode?',
        answer:
          '4, 6, 8 or 12 months, or Custom, on the Service Due list. You pick the one that matches that purifier.',
      },
      {
        question: 'Is a full customer file required before the first Erode job?',
        answer:
          'No. Add the job. Excel import is included on every paid plan if you already keep a sheet. Loading everyone is not the starting step.',
      },
    ],
    nearbyTitle: 'RO service software in nearby cities',
    nearbyLede:
      'Tiruppur, Coimbatore and Salem are the neighbouring pages. Each describes that city’s day. The software is LeadBuddie RO.',
    finalTitle: 'Add the first Erode job before the round leaves.',
    finalLede:
      'Sign up, name the town on the customer, and read Service Due and AMC Renewals before the bike goes. You tap send on any WhatsApp reminder.',
  },
  trichy: {
    title: 'RO service CRM in Trichy | LeadBuddie',
    description:
      'RO service CRM for Trichy shops. Srirangam, Thillai Nagar, Cantonment and BHEL visits on one Service Due list. Starts from ₹999. Every new signup gets 1 month of Growth free.',
    keywords:
      'RO service CRM Trichy, RO service software Tiruchirappalli, water purifier AMC app Trichy, RO dealer software Trichy, LeadBuddie RO Trichy',
    eyebrow: 'For RO and water-purifier shops in Trichy',
    h1: 'RO service CRM for Trichy shops',
    lede:
      'Trichy is long. A Srirangam house and a call on the BHEL side are not one trip, even when both say Tiruchirappalli. The job has to show which side of the city it is.',
    intro:
      'This page is for shops servicing RO and water purifiers across Trichy: Srirangam, Thillai Nagar, Cantonment, Woraiyur and the BHEL side. Sign up and add the first job. You tap send if you use a WhatsApp reminder.',
    trust: [
      'Srirangam and the BHEL side kept apart on the list',
      'Service Due with 4, 6, 8 or 12 months, or Custom',
      'AMC Renewals using Cover from and Cover to',
    ],
    localEyebrow: 'How Trichy shops actually work',
    localTitle: 'Two sides of Trichy. One counter.',
    localParagraphs: [
      'Thillai Nagar and Cantonment are full of flats. Woraiyur and the Rockfort side are older streets. Srirangam is across the river. The BHEL township is a different ride again. A Trichy shop can hold all of them and still wreck the day by treating them as one neighbourhood.',
      'The counter needs the side of the city before it promises a time. A rider who reaches Srirangam and then learns the next job is at BHEL has lost the middle of the day. The address had to be readable before he left.',
      'LeadBuddie RO keeps that address with the purifier. Service Due shows the next visit. AMC Renewals holds Cover from and Cover to, so a Cantonment contract does not depend on a file that lives in the shop while the engineer is in Srirangam.',
    ],
    localPoints: [
      {
        title: 'Name the side, not only Trichy',
        copy: '“Trichy” is not enough on a job card. Srirangam, Thillai Nagar or BHEL changes the route.',
      },
      {
        title: 'Flats and older streets',
        copy: 'A Cantonment flat needs the block. A Woraiyur house needs the street. Both belong on the customer, written differently.',
      },
      {
        title: 'Renewals while the rider is across the river',
        copy: 'Cover to should be on the AMC Renewals list at the counter, even when nobody is free to open a paper file.',
      },
    ],
    audienceEyebrow: 'Who in Trichy it is for',
    audienceTitle: 'Shops that cover more than one side of the city.',
    audienceLede:
      'The customers are already yours. The miss is sending one engineer to two sides of Trichy that do not connect.',
    audiences: [
      {
        title: 'Flat-belt dealers',
        copy: 'Thillai Nagar and Cantonment apartments you fitted and still service. The block stays with the purifier.',
      },
      {
        title: 'Srirangam and Rockfort-side shops',
        copy: 'Older streets and temple-side houses. The lane is part of the record, not a landmark in someone’s head.',
      },
      {
        title: 'Shops that also cover BHEL',
        copy: 'Township calls are a separate run. The area is on the job before it is assigned.',
      },
      {
        title: 'AMC desks',
        copy: 'Cover from and Cover to, plus the amount, live on the AMC Renewals list for each Trichy customer.',
      },
    ],
    capabilityEyebrow: 'What you can run',
    capabilityTitle: 'Trichy, side by side, on the record.',
    capabilityLede:
      'LeadBuddie RO already stores this service work. The wording here is only about how a Trichy shop uses it.',
    capabilities: [
      {
        id: 'customers',
        title: 'Every side of Trichy on one database',
        copy: 'Srirangam and BHEL can be in the same list and still show as different places. Excel import is included on every paid plan. You may add a single job first.',
      },
      {
        id: 'installations',
        title: 'The purifier in that flat or that street',
        copy: 'Model, fitment date and the full address stay together. The next Thillai Nagar call does not restart the history.',
      },
      {
        id: 'dues',
        title: 'Service Due by side of the city',
        copy: 'The Service Due list shows the next Trichy visit. Intervals are 4, 6, 8 or 12 months, or Custom. Read the area before you pair two jobs.',
      },
      {
        id: 'requests',
        title: 'A request that names its side',
        copy: 'A Woraiyur call while the rider is in Cantonment stays on that customer until you assign a sensible trip.',
      },
      {
        id: 'engineers',
        title: 'Job card with the Trichy side on it',
        copy: 'Customer, area and purifier travel on the digital job card. Srirangam and BHEL cannot hide inside the same forwarded line.',
      },
      {
        id: 'history',
        title: 'Last visit, whichever side it was',
        copy: 'Close the job and keep the payment. The Trichy counter sees the last visit without calling the rider back from the other bank.',
      },
      {
        id: 'amc',
        title: 'Cover from and Cover to across Trichy',
        copy: 'The AMC Renewals list holds both dates and the amount. A Cantonment renewal is a row, not a month you meant to remember.',
      },
    ],
    dayEyebrow: 'A Trichy working day',
    dayTitle: 'Pick a side. Finish it.',
    dayLede:
      'The customer record already links the purifier, the due, the job and the AMC, so the route is a decision about geography.',
    day: [
      {
        title: 'Ask which part of Trichy',
        copy: 'Write Srirangam, Thillai Nagar, Cantonment, Woraiyur or BHEL while the caller is on the line.',
      },
      {
        title: 'Group Service Due by side',
        copy: 'Do not offer a Srirangam slot and a BHEL slot as if they were one lane.',
      },
      {
        title: 'Send the job card for that side',
        copy: 'The engineer leaves with addresses that belong together.',
      },
      {
        title: 'Close the visits, then read Cover to',
        copy: 'History and payment stay on the job. AMC Renewals is where this month’s Trichy contracts show.',
      },
    ],
    engineerTitle: 'The engineer’s phone, on the side you actually chose.',
    engineerLede:
      'Growth includes the Engineer app. The Trichy job appears on the phone with its job card, and it is marked complete at that address. The office still picks the side of the city.',
    manualTitle: 'Trichy can be run from the counter, without WhatsApp.',
    manualLede:
      'Service Due, booking, job cards, payments and AMC Renewals are kept without WhatsApp. The reminder, if you connect it, opens pre-filled and the owner taps send.',
    pricingTitle: 'Trichy shops pay the published monthly prices.',
    pricingLede:
      'A Thillai Nagar counter and a shop that also covers BHEL use the same prices. See the pricing page for limits.',
    faqTitle: 'Questions Trichy RO shops ask',
    faqLede: 'Support is a real person.',
    faq: [
      {
        question: 'Can Srirangam and BHEL stay on one Trichy Service Due list?',
        answer:
          'Yes. They are separate customers with their own areas, so the counter can see they are not one ride before assigning anyone.',
      },
      {
        question: 'Does the Trichy WhatsApp reminder go out when it is opened?',
        answer:
          'It opens pre-filled. The owner taps send. You can also skip WhatsApp and keep the jobs, payments and AMC Renewals on the record. Meta conversation charges can apply if a number is connected.',
      },
      {
        question: 'What does LeadBuddie RO cost in Trichy?',
        answer: `Trichy uses the same monthly prices as the rest of the product. ${price}`,
      },
      {
        question: 'Where are Cover from and Cover to for a Trichy AMC?',
        answer:
          'On the AMC Renewals list for that customer, with the amount. They are not a second spreadsheet you maintain by hand.',
      },
      {
        question: 'Do we upload every Trichy customer before the first job?',
        answer:
          'No. Add the first job after signup. Excel import is included on every paid plan if a sheet is already there. A full load is not required to begin.',
      },
    ],
    nearbyTitle: 'RO service software in nearby cities',
    nearbyLede:
      'Madurai and Salem are the nearer city pages from Trichy. Both use LeadBuddie RO.',
    finalTitle: 'Add the first Trichy job on the correct side.',
    finalLede:
      'Sign up, write the area, and check Service Due before you promise a time. Tap send only when the WhatsApp reminder is the one you want to go.',
  },
  tiruppur: {
    title: 'RO service software in Tiruppur | LeadBuddie',
    description:
      'RO service software for Tiruppur shops. Home calls and unit calls, Service Due and AMC Renewals in one place. Starts from ₹999. Every new signup gets 1 month of Growth free.',
    keywords:
      'RO service software Tiruppur, water purifier AMC app Tiruppur, RO service CRM Tiruppur, water purifier service Tiruppur, LeadBuddie RO Tiruppur',
    eyebrow: 'For RO and water-purifier shops in Tiruppur',
    h1: 'RO service software for Tiruppur shops',
    lede:
      'Tiruppur sits between Coimbatore and Erode, and a shop’s morning can mix a home RO in a colony with a drinking-water unit on Avinashi Road. Those are different jobs on the same road.',
    intro:
      'This page is for owners who service RO and water purifiers in Tiruppur, along Kangeyam Road, Angeripalayam, Kumaran Road and out toward Palladam. Sign up and add the first job. A WhatsApp reminder opens pre-filled and you tap send.',
    trust: [
      'Home visits and unit visits kept as separate jobs',
      'Service Due list for the Tiruppur round',
      'AMC Renewals with Cover from and Cover to',
    ],
    localEyebrow: 'How Tiruppur shops actually work',
    localTitle: 'A colony house and a unit, often on one road.',
    localParagraphs: [
      'Tiruppur is a knitwear town, and the service mix shows it. A rider on Avinashi Road or Kangeyam Road may stop at a house in a colony and, a short distance later, at a unit that keeps a purifier for drinking water in the office. The address and the reason are not the same, even when the map looks close.',
      'Palladam, Velampalayam and Angeripalayam are normal extensions of the day for many shops. They are not a second company. They are a longer round, and the counter needs to see them before the bike is gone. Kumaran Road traffic does not leave time to come back for a job card you forgot.',
      'LeadBuddie RO keeps the home and the unit as customers with their own purifiers. Service Due shows the next visit. AMC Renewals stores Cover from and Cover to, so a unit contract and a house contract do not share one vague “renewal sometime”.',
    ],
    localPoints: [
      {
        title: 'House job and unit job',
        copy: 'Write which it is. A colony RO and a purifier in a unit office should not share one line that only says Tiruppur.',
      },
      {
        title: 'Palladam is a choice',
        copy: 'If Palladam is on the way back, it should already be on the Service Due list, not a favour you discover at the junction.',
      },
      {
        title: 'Dates for both kinds of contract',
        copy: 'Cover from and Cover to apply to a house AMC and a unit AMC. Both belong on the AMC Renewals list.',
      },
    ],
    audienceEyebrow: 'Who in Tiruppur it is for',
    audienceTitle: 'Shops that service homes and the units around them.',
    audienceLede:
      'You are not only a household dealer, and you are not only calling on units. The record has to hold both without mixing the next visit.',
    audiences: [
      {
        title: 'Colony and roadside dealers',
        copy: 'Homes along Avinashi Road, Angeripalayam and Velampalayam that you fitted and still visit.',
      },
      {
        title: 'Shops that also enter units',
        copy: 'A drinking-water purifier in a unit office is its own customer, with its own model and its own due date.',
      },
      {
        title: 'Palladam-side rounds',
        copy: 'Jobs toward Palladam stay visible as their own area so they are planned, not appended in a hurry.',
      },
      {
        title: 'AMC counters',
        copy: 'Cover from and Cover to, with the amount, sit on the AMC Renewals list for each Tiruppur customer.',
      },
    ],
    capabilityEyebrow: 'What you can run',
    capabilityTitle: 'Tiruppur jobs, house and unit, on one product.',
    capabilityLede:
      'This is work LeadBuddie RO already does. The examples are Tiruppur’s, not a new module.',
    capabilities: [
      {
        id: 'customers',
        title: 'Homes and units in one database',
        copy: 'A colony house and a unit on Kangeyam Road can both be customers. Excel import is included on every paid plan. You can add the first Tiruppur job without a complete file.',
      },
      {
        id: 'installations',
        title: 'The purifier in that house or that unit',
        copy: 'Model, fitment date and address stay on the right customer. The next call does not ask you to remember which building it was.',
      },
      {
        id: 'dues',
        title: 'Service Due along the Tiruppur roads',
        copy: 'The Service Due list shows the next visit. Set 4, 6, 8 or 12 months, or Custom, and see Palladam separately from Kumaran Road.',
      },
      {
        id: 'requests',
        title: 'A unit call that does not erase the house call',
        copy: 'Each request stays on its customer. An Angeripalayam home and a unit complaint are assigned as two jobs if that is what they are.',
      },
      {
        id: 'engineers',
        title: 'Two job cards, even on one road',
        copy: 'The digital job card carries the customer, the place and the purifier. The rider can tell a house stop from a unit stop without another call to the shop.',
      },
      {
        id: 'history',
        title: 'Close each Tiruppur stop',
        copy: 'Completion and payment are stored per visit. The counter can see the unit job and the house job as separate history.',
      },
      {
        id: 'amc',
        title: 'AMC Renewals for houses and units',
        copy: 'Cover from and Cover to are on the AMC Renewals list. A unit contract does not borrow the dates from the owner’s house.',
      },
    ],
    dayEyebrow: 'A Tiruppur working day',
    dayTitle: 'Same road. Separate jobs.',
    dayLede:
      'The purifier, the due, the job and the AMC stay on the customer they belong to, so a house and a unit are not merged because they share a road.',
    day: [
      {
        title: 'Ask whether it is a house or a unit',
        copy: 'Write that down with the road. Avinashi Road alone does not say which door.',
      },
      {
        title: 'Read Service Due in road order',
        copy: 'See which filter changes fall on the way to Palladam and which are back in Angeripalayam.',
      },
      {
        title: 'Send a job card per stop',
        copy: 'The engineer gets the place and the purifier for that stop, not a combined note.',
      },
      {
        title: 'Close both, then check Cover to',
        copy: 'Each payment stays on its job. AMC Renewals shows which Tiruppur contracts are ending.',
      },
    ],
    engineerTitle: 'The engineer’s phone between a colony and a unit.',
    engineerLede:
      'Growth includes the Engineer app. The Tiruppur job you assign shows on the phone with the job card, and it is marked complete at that stop. The shop still decides the order of the road.',
    manualTitle: 'Tiruppur shops can run the list without WhatsApp.',
    manualLede:
      'Service Due, booking, job cards, payments and AMC Renewals do not require WhatsApp. When you connect it, the reminder opens pre-filled and the owner taps send.',
    pricingTitle: 'Tiruppur uses the same monthly prices.',
    pricingLede:
      'A small counter and a shop that covers Palladam pay the same monthly prices. Reminder limits are on the pricing page.',
    faqTitle: 'Questions Tiruppur RO shops ask',
    faqLede: 'Support is a real person.',
    faq: [
      {
        question: 'Can a Tiruppur house and a unit be two customers?',
        answer:
          'Yes. Give each its own record, purifier and Service Due date. Being on the same road does not make them one job.',
      },
      {
        question: 'Who sends the Tiruppur WhatsApp reminder?',
        answer:
          'The owner does. It opens pre-filled and you tap send. The jobs, payments and AMC Renewals list work even if WhatsApp is not connected. Meta may charge conversations on a connected account.',
      },
      {
        question: 'What are the monthly prices in Tiruppur?',
        answer: `Tiruppur shops pay the published monthly prices. ${price}`,
      },
      {
        question: 'How do Cover from and Cover to work for a unit AMC?',
        answer:
          'They are the dates on that customer’s row in the AMC Renewals list, whether the customer is a house or a unit. The amount sits with them.',
      },
      {
        question: 'Do we have to load every Tiruppur name before the first job?',
        answer:
          'No. Sign up and add the first job. Excel import is included on every paid plan if you already have a sheet. You are not asked to load the full list in order to start.',
      },
    ],
    nearbyTitle: 'RO service software in nearby cities',
    nearbyLede:
      'Coimbatore, Erode and Salem are the next pages along these roads. Tiruppur’s own mix of houses and units is what this page is about.',
    finalTitle: 'Add the first Tiruppur job, house or unit.',
    finalLede:
      'Sign up, say which door it is, and keep the next visit on the Service Due list. Tap send yourself when a WhatsApp reminder is open.',
  },
} satisfies Record<'madurai' | 'salem' | 'erode' | 'trichy' | 'tiruppur', RoCityCopy>
