import { GROWTH_FREE_LINE, PUBLIC_MONTHLY, PUBLIC_PRICE_LINE, STARTER_NAME } from '@/lib/public-pricing'
import { RO_EXCEL_IMPORT_PUBLIC_EN } from '@/lib/ro/excel-import-copy'
import { formatRoPrice, RO_PLANS, roReminderAllowance } from '@/lib/ro/pricing'

/** Public competitor pages were read on this date. */
export const COMPETITOR_CHECKED = '7 December 2026'

const starter = formatRoPrice(PUBLIC_MONTHLY.starter)
const growth = formatRoPrice(PUBLIC_MONTHLY.growth)
const scale = formatRoPrice(PUBLIC_MONTHLY.scale)

export const quotationsGstLine =
  'Quotations and GST invoices included in Starter, Growth and Scale (100, 500 and 2,000 documents a month). Turn an accepted quotation into an invoice and share a link on WhatsApp.'

export const quotationsGstLineTamil =
  'Starter, Growth, Scale-ல கொட்டேஷன், GST இன்வாய்ஸ் சேர்த்தே வருது (மாசம் 100, 500, 2,000). ஓகே ஆன கொட்டேஷனை இன்வாய்ஸா மாத்தி, WhatsApp-ல லிங்க் அனுப்பலாம்.'

export const leadbuddiePriceParagraph = `${PUBLIC_PRICE_LINE}. ${STARTER_NAME} is ${starter} a month and includes ${roReminderAllowance(RO_PLANS.starter.reminders)} Growth is ${growth} a month and includes ${roReminderAllowance(RO_PLANS.growth.reminders)} Scale is ${scale} a month and includes ${roReminderAllowance(RO_PLANS.scale.reminders)} ${GROWTH_FREE_LINE} WhatsApp conversation charges may apply separately via your Meta account. ${quotationsGstLine}`

export const leadbuddiePriceTamil = `₹999 முதல். Starter (LeadBuddie Lite) மாதம் ${starter}. சேவை மற்றும் AMC-க்கு சேர்த்து மாதம் ${RO_PLANS.starter.reminders.count.toLocaleString('en-IN')} நினைவூட்டல்கள். திறந்தால் செய்தி நிரப்பியிருக்கும். அனுப்பும் பொத்தானை கடை உரிமையாளர் தட்டுவார். Growth மாதம் ${growth}. இதுல சர்வீஸ், AMC சேர்த்து ரிமைண்டர் ${RO_PLANS.growth.reminders.count.toLocaleString('en-IN')}. Scale மாதம் ${scale}. இதுல ரிமைண்டர் ${RO_PLANS.scale.reminders.count.toLocaleString('en-IN')}. ஒவ்வொன்றும் நிரப்பிய WhatsApp மெசேஜா திறக்கும். அனுப்ப Send-ஐ நீங்க தட்டணும். புதுசா சைன் அப் பண்ற எல்லாருக்கும் Growth ஒரு மாசம் இலவசம். WhatsApp உரையாடல் கட்டணம் உங்க Meta கணக்குல தனியா வரலாம். ${quotationsGstLineTamil}`

export const leadbuddieCustomerCell = `Customer database with Excel import. ${RO_EXCEL_IMPORT_PUBLIC_EN} Sign up and upload the Excel the office already uses. A sample sheet, with the columns LeadBuddie expects, is on the [Excel guide](/ro/excel-customers).`

export const leadbuddiePurifierCell =
  'Purifier model, installation date and address stay on the customer record.'

export const leadbuddieAmcCell =
  'AMC start, AMC end and AMC amount stay on the customer. Renewals are a list, not a separate file. See [RO AMC renewal tracking](/ro/amc-renewal-tracking).'

export const leadbuddieDueCell =
  'Filter changes and other upcoming service visits show on one list. See [service due reminders](/ro/service-due-reminders).'

export const leadbuddieJobCell =
  'A service request sits on the customer. The office assigns an engineer and a digital job card with the customer, address and purifier. Starter can share that job card by link. Closing the job keeps the service history and the payment for that visit.'

export const leadbuddieEngineerCell =
  'The LeadBuddie Engineer app is included with Growth. The engineer sees assigned jobs, opens the digital job card, and marks the job complete on their phone. The office still assigns the work. Scale adds more engineer logins. The number of logins on each plan is not listed publicly, beyond Scale having more than Growth.'

export const leadbuddieWhatsappCell =
  'WhatsApp is optional. Without it, customers, service due, booking, engineer assignment, job cards, payments and AMC renewals still run by hand. Connecting WhatsApp opens a pre-filled message for a service or AMC reminder or a follow-up. The owner taps Send. Those reminders sit inside the monthly allowance above.'

export const leadbuddieBillingCell =
  'GST invoices and quotations in the app (CGST/SGST or IGST, HSN/SAC). The payment on a visit is recorded with the job.'

export const gstInvoiceFaq = {
  question: 'Does LeadBuddie make GST invoices?',
  answer:
    'Yes. Quotations and invoices are in the LeadBuddie app, with the same login. Starter includes 100 documents a month, Growth 500, and Scale 2,000, at no extra charge. The count resets each calendar month. A GST invoice shows the shop’s GSTIN, the customer’s GSTIN when they are registered, HSN/SAC on each line, CGST and SGST within the state, IGST between states, and the place of supply. An unregistered shop gets a plain invoice. A composition shop gets a bill of supply. Turn an accepted quotation into an invoice and share a link on WhatsApp.',
}

export const gstInvoiceFaqTamil = {
  question: 'LeadBuddie-ல GST இன்வாய்ஸ் வருமா?',
  answer:
    'வரும். கொட்டேஷனும் இன்வாய்ஸும் அதே லாகின்ல, LeadBuddie ஆப்புக்குள்ளே. Starter-ல மாசம் 100 டாகுமெண்ட், Growth-ல 500, Scale-ல 2,000. தனி கட்டணம் இல்ல. எண்ணிக்கை ஒவ்வொரு காலண்டர் மாசமும் புதுசா ஆரம்பிக்கும். GST இன்வாய்ஸ்ல கடையோட GSTIN, பதிவு செஞ்ச கஸ்டமரோட GSTIN, ஒவ்வொரு லைன்லயும் HSN/SAC, அதே மாநிலத்துக்குள்ள CGST-யும் SGST-யும், வேற மாநிலத்துக்கு IGST, place of supply. GST பதிவு இல்லாத கடைக்கு சாதாரண இன்வாய்ஸ். காம்போசிஷன் கடைக்கு bill of supply. ஓகே ஆன கொட்டேஷனை இன்வாய்ஸா மாத்தி, WhatsApp-ல லிங்க் அனுப்பலாம்.',
}

export const leadbuddieFit =
  'The work you need is the customer, the purifier, the next service, the engineer’s job and the AMC end date, starting from the Excel you already have. You can run that list without WhatsApp, and turn on reminders when you are ready. Published prices are monthly, and every new signup gets 1 month of Growth free.'
