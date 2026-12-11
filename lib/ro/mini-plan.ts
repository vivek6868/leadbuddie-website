import { CONTACT } from '@/lib/constants'

export const MINI_MONTHLY = 499
export const MINI_SIGNUP_EN =
  'https://app.leadbuddie.com/signup?plan=wt_mini&src=pricing_mini'
export const MINI_SIGNUP_TA =
  'https://app.leadbuddie.com/signup?plan=wt_mini&src=pricing_mini_ta'

export const MINI_GUARANTEE_HEADING_EN = '7-day setup-or-refund guarantee'
export const MINI_GUARANTEE_HEADING_TA = '7 நாள் செட்டப் இல்லனா ரீஃபண்ட்'

export const MINI_REFUND_GUARANTEE_EN =
  "Send us your customer list in any form (Excel, WhatsApp or register photos) within 5 days of paying. If we haven't set you up with your real service dues showing within 7 days of paying, we refund your ₹499. If you send your data later, we'll still set you up free, but the refund offer ends on day 7."

export const MINI_REFUND_GUARANTEE_TA =
  'பணம் கட்டி 5 நாளுக்குள்ள உங்க கஸ்டமர் லிஸ்ட்டை எப்படி வேணாமானாலும் (Excel, WhatsApp, ரிஜிஸ்டர் ஃபோட்டோ) அனுப்புங்க. பணம் கட்டி 7 நாளுக்குள்ள உங்க உண்மையான சர்வீஸ் ட்யூ காட்டுற மாதிரி செட் பண்ணலனா, உங்க ₹499-ஐ திரும்ப தரோம். டேட்டாவை லேட்டா அனுப்பினாலும் இலவசமா செட் பண்ணி தரோம், ஆனா ரீஃபண்ட் ஆஃபர் 7-வது நாளோட முடிஞ்சிடும்.'

const DEMO_PREFILL_EN =
  "Hi LeadBuddie, I'd like a free demo of LeadBuddie Mini for my RO business."
const DEMO_PREFILL_TA =
  'வணக்கம் LeadBuddie, என் RO கடைக்கு LeadBuddie Mini இலவச டெமோ வேணும்.'

export function miniWhatsappDemoUrl(locale: 'en' | 'ta') {
  const text = locale === 'ta' ? DEMO_PREFILL_TA : DEMO_PREFILL_EN
  return `${CONTACT.whatsappUrl}?text=${encodeURIComponent(text)}`
}

export const MINI_PLAN_COPY = {
  en: {
    name: 'Mini',
    tagline: 'for small RO businesses',
    priceLabel: '₹499/month',
    line: 'Manage your RO customers without missing service dues.',
    features: [
      'Up to 250 customers',
      '1 business owner login',
      'Automatic service-due tracking',
      'Daily WhatsApp summary of dues',
      'Service and AMC reminders open pre-filled, you tap send',
      'Free customer data migration',
      'Free assisted setup',
    ],
    primaryCta: 'Get Started — ₹499/month',
    secondaryCta: 'Request a Free Demo',
    guaranteeHeading: MINI_GUARANTEE_HEADING_EN,
    guaranteeBody: MINI_REFUND_GUARANTEE_EN,
    whatsAppNote: 'WhatsApp messaging charges are separate.',
  },
  ta: {
    name: 'Mini',
    tagline: 'சின்ன RO பிஸினஸுக்கு',
    priceLabel: '₹499/மாசம்',
    line: 'சர்வீஸ் ட்யூ மிஸ் ஆகாம, உங்க RO கஸ்டமர்களை மேனேஜ் பண்ணுங்க.',
    features: [
      '250 கஸ்டமர் வரை',
      'ஓனருக்கு 1 லாகின்',
      'சர்வீஸ் ட்யூ தானாவே டிராக் ஆகும்',
      'தினமும் WhatsApp-ல டியூ சம்மரி',
      'சர்வீஸ், AMC ரிமைண்டர் மெசேஜ் ரெடியா வரும், நீங்க send தட்டினா போதும்',
      'கஸ்டமர் டேட்டாவை இலவசமா மாத்தி தரோம்',
      'இலவச செட்டப் உதவி',
    ],
    primaryCta: 'ஆரம்பிக்கலாம் — ₹499/மாசம்',
    secondaryCta: 'இலவச டெமோ கேளுங்க',
    guaranteeHeading: MINI_GUARANTEE_HEADING_TA,
    guaranteeBody: MINI_REFUND_GUARANTEE_TA,
    whatsAppNote: 'WhatsApp மெஸேஜ் சார்ஜ் தனி.',
  },
} as const