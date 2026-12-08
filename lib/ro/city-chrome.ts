import { GROWTH_FREE_LINE, PUBLIC_PRICE_LINE, STARTER_NAME } from '../public-pricing'
import { formatRoPrice, RO_PLANS } from './pricing'

const starter = formatRoPrice(RO_PLANS.starter.monthly)
const growth = formatRoPrice(RO_PLANS.growth.monthly)
const scale = formatRoPrice(RO_PLANS.scale.monthly)

/**
 * Product facts shared by every city page. They match /ro.
 * City files hold the local wording; this file holds the prices and the feature claims.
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
      'Service due',
      'Booking',
      'Engineer assignment',
      'Job cards',
      'Payments',
      'AMC renewals',
    ],
    engineerFoot: 'Included with Growth. Your office still assigns the work.',
    whatsappBody:
      'Connecting WhatsApp automates reminders, follow-ups and more. WhatsApp conversation charges may apply separately via your Meta account.',
    priceLine: `${PUBLIC_PRICE_LINE}. Starter ${starter}, Growth ${growth}, Scale ${scale}/month. ${GROWTH_FREE_LINE}`,
    starterBlurb: `${STARTER_NAME} is ${starter} a month. It keeps customers, purifiers, service history and AMCs, and includes service and AMC reminder drafts.`,
    growthBlurb: `Growth is ${growth} a month and includes the LeadBuddie Engineer app. Field engineers see assigned jobs, open a digital job card and mark the job complete on the phone.`,
    scaleBlurb: `Scale is ${scale} a month. It includes everything in Growth, with more engineer logins. Buddie drafts payment reminders for your team to approve, and support is priority.`,
    excelNote:
      'Excel import is included on every plan. You can add the first job without uploading a customer list.',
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
      'சேவை நிலுவை',
      'முன்பதிவு',
      'இன்ஜினியர் நியமனம்',
      'ஜாப் கார்டு',
      'கட்டணம்',
      'AMC renewal',
    ],
    engineerFoot: 'Growth-ல் சேர்க்கப்பட்டுள்ளது. வேலையை நியமிப்பது அலுவலகம்தான்.',
    whatsappBody:
      'WhatsApp-ஐ இணைத்தால் நினைவூட்டல்களும் பின்தொடர்தல்களும் தானாகப் போகும். WhatsApp உரையாடல் கட்டணம் உங்கள் Meta கணக்கில் தனியாக வரலாம்.',
    priceLine: `₹999 முதல். Starter ${starter}, Growth ${growth}, Scale ${scale}/month. ஒவ்வொரு புதிய பதிவுக்கும் Growth திட்டம் 1 மாதம் இலவசம்.`,
    starterBlurb: `Starter (LeadBuddie Lite) மாதம் ${starter}. வாடிக்கையாளர், பியூரிஃபையர், சேவை வரலாறு, AMC இருக்கும். சேவை மற்றும் AMC நினைவூட்டல் வரைவுகளும் உண்டு.`,
    growthBlurb: `Growth மாதம் ${growth}. LeadBuddie Engineer ஆப் சேர்க்கப்பட்டுள்ளது. நியமித்த வேலை, டிஜிட்டல் ஜாப் கார்டு, போனில் வேலை முடிப்பு.`,
    scaleBlurb: `Scale மாதம் ${scale}. Growth-ல் உள்ளதெல்லாம் உண்டு. இன்ஜினியர் உள்நுழைவு அதிகம். கட்டண நினைவூட்டல் வரைவை Buddie எழுதும். நீங்கள் பார்த்த பிறகு அனுப்பலாம். முன்னுரிமை ஆதரவு உண்டு.`,
    excelNote:
      'Excel இறக்குமதி ஒவ்வொரு திட்டத்திலும் உண்டு. வாடிக்கையாளர் பட்டியல் முழுவதையும் போடாமல் முதல் வேலையைச் சேர்க்கலாம்.',
    amcGuide: 'RO AMC renewal கண்காணிப்பு',
    dueGuide: 'RO சேவை நிலுவை நினைவூட்டல்',
  },
} as const
