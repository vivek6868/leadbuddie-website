import { GROWTH_FREE_LINE, PUBLIC_PRICE_LINE, STARTER_NAME } from '../public-pricing'
import { formatRoPrice, RO_PLANS } from './pricing'

const starter = formatRoPrice(RO_PLANS.starter.monthly)
const growth = formatRoPrice(RO_PLANS.growth.monthly)
const scale = formatRoPrice(RO_PLANS.scale.monthly)

export const INDIA_CHROME = {
  en: {
    cta: 'Sign up free and add your first job',
    plans: 'See plans',
    parent: 'LeadBuddie RO for India',
    pricing: 'See RO pricing',
    language: 'Language',
    support: 'Email support',
    priceLine: `${PUBLIC_PRICE_LINE}. Starter ${starter}, Growth ${growth}, Scale ${scale}/month. ${GROWTH_FREE_LINE}`,
    productNote:
      'The Service Due list uses a service interval of 4, 6, 8 or 12 months, or Custom. The AMC Renewals list stores Cover from and Cover to. A WhatsApp reminder opens pre-filled, and the owner taps send.',
    excelNote: 'Excel import is included on every paid plan. You can add the first job without loading a whole customer list.',
    starterBlurb: `${STARTER_NAME} is ${starter} a month, with the Service Due list and the AMC Renewals list.`,
    growthBlurb: `Growth is ${growth} a month and includes the LeadBuddie Engineer app.`,
    scaleBlurb: `Scale is ${scale} a month, with more engineer logins and priority support.`,
    manualPoints: ['Customers', 'Service Due list', 'Booking', 'Engineer assignment', 'Job cards', 'Payments', 'AMC Renewals list'],
  },
  hi: {
    cta: 'मुफ़्त साइन अप करें और पहली जॉब जोड़ें',
    plans: 'प्लान देखें',
    parent: 'पूरे भारत के लिए LeadBuddie RO',
    pricing: 'RO की कीमत देखें',
    language: 'भाषा',
    support: 'सपोर्ट को ईमेल',
    priceLine: `₹999 से शुरू। Starter ${starter}, Growth ${growth}, Scale ${scale}/month। हर नए साइनअप को Growth प्लान 1 महीने के लिए मुफ़्त मिलता है।`,
    productNote:
      'Service Due लिस्ट में इंटरवल 4, 6, 8 या 12 महीने का है, या Custom। AMC Renewals लिस्ट में Cover from और Cover to रहते हैं। WhatsApp रिमाइंडर भरा हुआ खुलता है, भेजने का बटन मालिक दबाता है।',
    excelNote: 'Excel इंपोर्ट हर paid प्लान में शामिल है। पूरी ग्राहक लिस्ट डाले बिना पहली जॉब जोड़ सकते हैं।',
    starterBlurb: `${STARTER_NAME} ${starter} प्रति माह। Service Due लिस्ट और AMC Renewals लिस्ट शामिल हैं।`,
    growthBlurb: `Growth ${growth} प्रति माह। LeadBuddie Engineer ऐप शामिल है।`,
    scaleBlurb: `Scale ${scale} प्रति माह। इंजीनियर लॉगिन ज़्यादा हैं, और प्रायोरिटी सपोर्ट है।`,
    manualPoints: ['ग्राहक', 'Service Due लिस्ट', 'बुकिंग', 'इंजीनियर असाइन', 'जॉब कार्ड', 'पेमेंट', 'AMC Renewals लिस्ट'],
  },
} as const
