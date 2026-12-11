import { GROWTH_FREE_LINE, PUBLIC_PRICE_LINE, STARTER_NAME } from '../public-pricing'
import { formatRoPrice, RO_PLANS } from './pricing'

const starter = formatRoPrice(RO_PLANS.starter.monthly)
const growth = formatRoPrice(RO_PLANS.growth.monthly)
const scale = formatRoPrice(RO_PLANS.scale.monthly)

/**
 * Prices and product labels shared by every city page.
 * WhatsApp reminders open pre-filled. The owner taps send.
 */
export const CITY_CHROME = {
  en: {
    cta: 'Sign up free and add your first job',
    plans: 'See plans',
    parent: 'LeadBuddie RO for Tamil Nadu',
    pricing: 'See RO pricing',
    language: 'Language',
    support: 'Email support',
    manualKicker: 'Without WhatsApp',
    whatsappKicker: 'When you connect WhatsApp',
    manualPoints: [
      'Customers',
      'Service Due list',
      'Booking',
      'Engineer assignment',
      'Job cards',
      'Payments',
      'AMC Renewals list',
    ],
    engineerFoot: 'Included with Growth. Your office still assigns the work.',
    whatsappBody:
      'A WhatsApp reminder opens pre-filled. The owner taps send. WhatsApp conversation charges may apply separately via your Meta account.',
    productNote:
      'The Service Due list uses a service interval of 4, 6, 8 or 12 months, or Custom. The AMC Renewals list stores Cover from and Cover to.',
    priceLine: `${PUBLIC_PRICE_LINE}. Starter ${starter}, Growth ${growth}, Scale ${scale}/month. ${GROWTH_FREE_LINE}`,
    starterBlurb: `${STARTER_NAME} is ${starter} a month. It keeps customers, purifiers, service history and AMCs, including the Service Due list and the AMC Renewals list.`,
    growthBlurb: `Growth is ${growth} a month and includes the LeadBuddie Engineer app. Field engineers see assigned jobs, open a digital job card and mark the job complete on the phone.`,
    scaleBlurb: `Scale is ${scale} a month. It includes everything in Growth, with more engineer logins, and support is priority.`,
    excelNote:
      'Excel import is included on every paid plan. You can add the first job without uploading a customer list.',
    amcGuide: 'RO AMC renewal tracking',
    dueGuide: 'RO service due reminders',
  },
  ta: {
    cta: 'இலவசமாகப் பதிவு செய்து முதல் வேலையைச் சேருங்கள்',
    plans: 'திட்டங்களைப் பாருங்கள்',
    parent: 'தமிழ்நாடு முழுவதற்குமான LeadBuddie RO',
    pricing: 'RO மாதாந்திர விலையைப் பாருங்கள்',
    language: 'மொழி',
    support: 'ஆதரவுக்கு மின்னஞ்சல்',
    manualKicker: 'WhatsApp இல்லாமல்',
    whatsappKicker: 'WhatsApp-ஐ இணைத்தால்',
    manualPoints: [
      'வாடிக்கையாளர்கள்',
      'Service Due பட்டியல்',
      'முன்பதிவு',
      'இன்ஜினியர் நியமனம்',
      'ஜாப் கார்டு',
      'கட்டணம்',
      'AMC Renewals பட்டியல்',
    ],
    engineerFoot: 'Growth-ல் சேர்க்கப்பட்டுள்ளது. வேலையை நியமிப்பது அலுவலகம்தான்.',
    whatsappBody:
      'WhatsApp நினைவூட்டல் திறந்தால் செய்தி நிரப்பியிருக்கும். அனுப்பும் பொத்தானை கடை உரிமையாளர் தட்டுவார். WhatsApp உரையாடல் கட்டணம் உங்கள் Meta கணக்கில் தனியாக வரலாம்.',
    productNote:
      'Service Due பட்டியலில் சேவை இடைவெளி 4, 6, 8 அல்லது 12 மாதம், அல்லது Custom. AMC Renewals பட்டியலில் Cover from மற்றும் Cover to.',
    priceLine: `₹999 முதல். Starter ${starter}, Growth ${growth}, Scale ${scale}/month. ஒவ்வொரு புதிய பதிவுக்கும் Growth திட்டம் 1 மாதம் இலவசம்.`,
    starterBlurb: `Starter (LeadBuddie Lite) மாதம் ${starter}. வாடிக்கையாளர், பியூரிஃபையர், சேவை வரலாறு, AMC இருக்கும். Service Due பட்டியலும் AMC Renewals பட்டியலும் உண்டு.`,
    growthBlurb: `Growth மாதம் ${growth}. LeadBuddie Engineer ஆப் சேர்க்கப்பட்டுள்ளது. நியமித்த வேலை, டிஜிட்டல் ஜாப் கார்டு, போனில் வேலை முடிப்பு.`,
    scaleBlurb: `Scale மாதம் ${scale}. Growth-ல் உள்ளதெல்லாம் உண்டு. இன்ஜினியர் உள்நுழைவு அதிகம். முன்னுரிமை ஆதரவு உண்டு.`,
    excelNote:
      'Excel இறக்குமதி பணம் கட்டுற எல்லா பிளான்லயும் உண்டு. வாடிக்கையாளர் பட்டியல் முழுவதையும் போடாமல் முதல் வேலையைச் சேர்க்கலாம்.',
    amcGuide: 'RO AMC renewal கண்காணிப்பு',
    dueGuide: 'RO சேவை நிலுவை நினைவூட்டல்',
  },
} as const
