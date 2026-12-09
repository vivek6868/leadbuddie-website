/**
 * Customer-data promise for the marketing site.
 * English is the source wording. Hindi and Tamil are natural, not word-for-word.
 * Wherever the languages are shown together, the order is English, then Hindi, then Tamil.
 * There is no self-serve delete, so this promise does not mention deletion.
 */
export const CUSTOMER_DATA_TRUST = {
  label: {
    en: 'Your customer data',
    hi: 'आपका ग्राहक डेटा',
    ta: 'உங்கள் வாடிக்கையாளர் தரவு',
  },
  points: [
    {
      en: "Your customer list belongs to you. LeadBuddie doesn't sell it or market to your customers.",
      hi: 'आपकी ग्राहक लिस्ट आपकी है। LeadBuddie उसे बेचता नहीं, और आपके ग्राहकों को अपना कोई प्रचार नहीं भेजता।',
      ta: 'உங்க கஸ்டமர் லிஸ்ட் உங்களுடையது. LeadBuddie அதை விற்காது. உங்க கஸ்டமர்களுக்கு தன்னோட பிராடக்ட்டை விளம்பரம் பண்ணாது.',
    },
    {
      en: 'LeadBuddie never messages your customers on its own account. Anything they receive comes from your own number, for features you switch on.',
      hi: 'LeadBuddie अपने अकाउंट से आपके ग्राहकों को मैसेज नहीं भेजता। उन्हें जो भी मिलता है, आपके नंबर से जाता है, और सिर्फ उन सुविधाओं के लिए जिन्हें आप चालू करते हैं।',
      ta: 'LeadBuddie தன்னோட அக்கவுண்ட்ல இருந்து உங்க கஸ்டமர்களுக்கு மெசேஜ் அனுப்பாது. அவங்களுக்கு வர்றதெல்லாம் உங்க நம்பரிலிருந்துதான், நீங்க ஆன் பண்ண ஃபீச்சருக்கு மட்டும்.',
    },
    {
      en: 'Download your customer list any time.',
      hi: 'अपनी ग्राहक लिस्ट कभी भी डाउनलोड कर लें।',
      ta: 'கஸ்டமர் லிஸ்ட்ட எப்போ வேணுமானாலும் டவுன்லோட் பண்ணிக்கலாம்.',
    },
  ],
  policy: {
    en: 'Privacy policy',
    hi: 'गोपनीयता नीति',
    ta: 'தனியுரிமைக் கொள்கை',
  },
  policyHref: '/privacy-policy#customer-data-promise',
} as const
