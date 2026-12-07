/**
 * Customer-data promise for the marketing site.
 * English is the source wording. Hindi and Tamil are natural, not word-for-word.
 * Wherever the languages are shown together, the order is English, then Hindi, then Tamil.
 */
export const CUSTOMER_DATA_TRUST = {
  label: {
    en: 'Your customer data',
    hi: 'आपका ग्राहक डेटा',
    ta: 'உங்கள் வாடிக்கையாளர் தரவு',
  },
  points: [
    {
      en: 'Your customers stay yours.',
      hi: 'आपके ग्राहक आपके ही रहते हैं।',
      ta: 'உங்கள் வாடிக்கையாளர்கள் உங்களுடையவர்களே.',
    },
    {
      en: 'We never contact your customers.',
      hi: 'हम आपके ग्राहकों से कभी संपर्क नहीं करते।',
      ta: 'உங்கள் வாடிக்கையாளர்களை நாங்கள் ஒருபோதும் தொடர்பு கொள்வதில்லை.',
    },
    {
      en: 'You can export or delete your data anytime.',
      hi: 'आप अपना डेटा कभी भी निकाल सकते हैं, या मिटा भी सकते हैं।',
      ta: 'தரவை எப்போது வேண்டுமானாலும் வெளியே எடுக்கலாம், அல்லது நீக்கலாம்.',
    },
  ],
  policy: {
    en: 'Privacy policy',
    hi: 'गोपनीयता नीति',
    ta: 'தனியுரிமைக் கொள்கை',
  },
  policyHref: '/privacy-policy#customer-data-promise',
} as const
