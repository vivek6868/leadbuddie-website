import { formatRoPrice, RO_PLANS } from '@/lib/ro/pricing'
import type { RoCopy } from '@/lib/ro/types'
import {
  RO_AMC_PATH,
  RO_AMC_SOFTWARE_PATH,
  RO_DUE_PATH,
  RO_EXCEL_PATH,
  RO_VS_AMCFLOW_PATH,
  RO_VS_SERVEWELL_PATH,
  RO_VS_VYAPAR_PATH,
  RO_WATER_SOFTWARE_PATH,
  SUPPORT_EMAIL,
} from '@/lib/ro/paths'

const starterPrice = formatRoPrice(RO_PLANS.starter.monthly)
const growthPrice = formatRoPrice(RO_PLANS.growth.monthly)
const scalePrice = formatRoPrice(RO_PLANS.scale.monthly)
const counts = {
  starter: RO_PLANS.starter.reminders.count.toLocaleString('en-IN'),
  growth: RO_PLANS.growth.reminders.count.toLocaleString('en-IN'),
  scale: RO_PLANS.scale.reminders.count.toLocaleString('en-IN'),
}

export const roCopyHi: RoCopy = {
  eyebrow: 'भारतीय RO डीलर, इंस्टॉलर और सर्विस सेंटर के लिए',
  productName: 'LeadBuddie RO',
  h1: 'RO सर्विस कारोबार के लिए LeadBuddie',
  lede:
    'ग्राहक, AMC रिन्यूअल, फ़िल्टर बदलने और सर्विस ड्यू के रिमाइंडर, और टेक्नीशियन के काम एक जगह। तैयार होने पर WhatsApp रिमाइंडर भेजें।',
  intro:
    'भारत में कहीं भी RO और वॉटर प्यूरीफायर सर्विस करने वाले मालिकों के लिए LeadBuddie RO। तमिलनाडु एक इलाका है, पूरा बाज़ार यहीं तक सीमित नहीं। जो ग्राहक सूची आपके पास है, उसी से शुरू करें। WhatsApp ज़रूरी नहीं।',
  priceLine: 'Mini ₹499 प्रति महीने से। अन्य RO प्लान में 30 दिन का ट्रायल है। Mini पहले दिन से सशुल्क है।',
  plansLink: 'प्लान देखें',
  primaryCta: 'साइन अप करें और Excel अपलोड करें',
  secondaryCta: 'ग्राहक Excel नमूना देखें',
  trust: [
    'शुरू करने के लिए WhatsApp ज़रूरी नहीं',
    'जो ग्राहक फ़ाइल आपके पास है, वही लाएँ',
    'सर्विस ड्यू, जॉब कार्ड और AMC तारीख एक साथ',
  ],
  audienceEyebrow: 'किसके लिए',
  audienceTitle: 'जो RO कारोबार रजिस्टर से आगे बढ़ चुके हैं।',
  audienceLede:
    'ग्राहक आपके पास पहले से हैं। मुश्किल तब होती है जब फ़ोन आए और प्यूरीफायर, अगली सर्विस और AMC की आखिरी तारीख ढूँढनी पड़े।',
  audiences: [
    {
      title: 'रेजिडेंशियल RO डीलर',
      copy: 'जो घर आपने लगाए और अब भी सर्विस करते हैं। शिकायत के लिए अलग लिस्ट नहीं।',
    },
    {
      title: 'इंस्टॉलर',
      copy: 'मॉडल, इंस्टॉलेशन की तारीख और पता एक ही रिकॉर्ड पर रहते हैं।',
    },
    {
      title: 'सर्विस सेंटर',
      copy: 'सर्विस रिक्वेस्ट, इंजीनियर का काम और पिछली बार क्या हुआ — एक लिस्ट।',
    },
    {
      title: 'AMC कारोबार',
      copy: 'कॉन्ट्रैक्ट की शुरुआत, अंत और रकम ग्राहक के साथ। अलग फ़ाइल में नहीं।',
    },
  ],
  capabilityEyebrow: 'आप क्या चला सकते हैं',
  capabilityTitle: 'सर्विस का काम। बेचने का नया तरीका नहीं।',
  capabilityLede:
    'ये वो हिस्से हैं जो एक RO सर्विस कारोबार LeadBuddie RO में सच में रखता है। यहाँ कोई आने वाला आइडिया नहीं है।',
  capabilities: [
    {
      id: 'customers',
      title: 'ग्राहक डेटाबेस और Excel इम्पोर्ट',
      copy: 'हर ग्राहक एक डेटाबेस में। साइन अप करें और वही Excel अपलोड करें जो ऑफिस पहले से इस्तेमाल करता है।',
    },
    {
      id: 'installations',
      title: 'RO प्यूरीफायर और इंस्टॉलेशन रिकॉर्ड',
      copy: 'मॉडल, इंस्टॉलेशन की तारीख और पता ग्राहक पर रहते हैं। “कौन सा यूनिट था?” दोबारा नहीं पूछना पड़ता।',
    },
    {
      id: 'dues',
      title: 'सर्विस शेड्यूल और आने वाली ड्यू',
      copy: 'फ़िल्टर बदलना और आगे की सर्विस, रजिस्टर या पुरानी शीट खोले बिना देखें।',
    },
    {
      id: 'requests',
      title: 'ग्राहक की सर्विस रिक्वेस्ट',
      copy: 'जब ग्राहक सर्विस माँगे, रिक्वेस्ट उसके रिकॉर्ड पर रहती है। ऑफिस उस पर काम करता है।',
    },
    {
      id: 'engineers',
      title: 'इंजीनियर असाइनमेंट और डिजिटल जॉब कार्ड',
      copy: 'इंजीनियर असाइन करें और ग्राहक व प्यूरीफायर के साथ डिजिटल जॉब कार्ड दें।',
    },
    {
      id: 'history',
      title: 'जॉब पूरा होना, हिस्ट्री और पेमेंट',
      copy: 'जॉब बंद करें, सर्विस हिस्ट्री रखें, और उस विज़िट पर कितना पैसा आया, वह दर्ज करें।',
    },
    {
      id: 'amc',
      title: 'AMC ट्रैकिंग और रिन्यूअल',
      copy: 'RO डीलर के लिए AMC: शुरुआत, अंत और रकम ग्राहक पर रहती है। याददाश्त पर नहीं, लिस्ट पर।',
    },
  ],
  whatsappEyebrow: 'WhatsApp ज़रूरी नहीं',
  whatsappTitle: 'पूरा काम हाथ से चलता है। WhatsApp सिर्फ़ भरा हुआ मैसेज खोलता है।',
  whatsappLede:
    'साइन अप करें और ग्राहक Excel अपलोड करें। सर्विस कारोबार हाथ से चला सकते हैं। रिमाइंडर या फॉलो-अप चाहिए, तभी WhatsApp जोड़ें। LeadBuddie भरा हुआ मैसेज खोलता है। मालिक Send दबाने तक कुछ नहीं जाता।',
  withoutKicker: 'WhatsApp के बिना',
  withoutTitle: 'पूरा काम हाथ से चलता है',
  withoutPoints: [
    'ग्राहक',
    'सर्विस ड्यू',
    'बुकिंग',
    'इंजीनियर असाइनमेंट',
    'जॉब कार्ड',
    'पेमेंट',
    'AMC रिन्यूअल',
  ],
  withKicker: 'जब WhatsApp जोड़ते हैं',
  withTitle: 'रिमाइंडर, फॉलो-अप और आगे',
  withCopy:
    'WhatsApp जोड़ने पर LeadBuddie रिमाइंडर और फॉलो-अप का मैसेज भरा हुआ खोलता है। मालिक Send दबाने तक कुछ नहीं जाता। WhatsApp बातचीत का शुल्क आपके Meta अकाउंट पर अलग से लग सकता है।',
  engineerEyebrow: 'Growth में शामिल',
  engineerTitle: 'LeadBuddie Engineer, इंजीनियर के फ़ोन पर।',
  engineerLede:
    'फ़ील्ड इंजीनियर के लिए LeadBuddie Engineer ऐप लाइव है। उन्हें असाइन किए जॉब दिखते हैं, डिजिटल जॉब कार्ड खुलता है, और काम पूरा होने पर वे फ़ोन से जॉब बंद करते हैं।',
  engineerPoints: [
    { title: 'असाइन किए जॉब', copy: 'जो विज़िट आप असाइन करते हैं, वह इंजीनियर के फ़ोन पर आती है।' },
    { title: 'डिजिटल जॉब कार्ड', copy: 'ग्राहक, पता और प्यूरीफायर जॉब के साथ जाते हैं।' },
    { title: 'जॉब पूरा करना', copy: 'विज़िट हो जाए, तो इंजीनियर फ़ोन से जॉब बंद कर देता है।' },
  ],
  engineerFoot: 'Growth में शामिल। काम असाइन करना ऑफिस का रहता है।',
  flowEyebrow: 'एक सामान्य काम का दिन',
  flowTitle: 'Excel फ़ाइल से बंद जॉब तक।',
  flowLede:
    'वही ग्राहक रिकॉर्ड प्यूरीफायर, ड्यू डेट, इंजीनियर का जॉब और AMC रखता है। हर कदम पर ऑफिस दोबारा टाइप नहीं करता।',
  flow: [
    { title: 'जो Excel है, वही अपलोड करें', copy: 'नाम, फ़ोन, पता, मॉडल और जो तारीखें आप पहले से रखते हैं।' },
    { title: 'देखें किसकी ड्यू है', copy: 'आने वाली सर्विस और खुली सर्विस रिक्वेस्ट एक लिस्ट पर।' },
    { title: 'इंजीनियर असाइन करें', copy: 'ग्राहक और प्यूरीफायर के साथ डिजिटल जॉब कार्ड।' },
    { title: 'विज़िट बंद करें', copy: 'पूरा होना, सर्विस हिस्ट्री और उस जॉब का पेमेंट।' },
    { title: 'रिन्यूअल पकड़ें', copy: 'AMC की आखिरी तारीख ग्राहक के साथ है, फॉलो-अप के लिए तैयार।' },
  ],
  exampleLabel: 'नमूना लेआउट',
  exampleTitle: 'ऑफिस क्या देखता है',
  exampleRows: [
    { label: 'सर्विस ड्यू', detail: 'ग्राहक रिकॉर्ड पर अगली सर्विस की तारीख' },
    { label: 'सर्विस रिक्वेस्ट', detail: 'इंजीनियर असाइन होने का इंतज़ार' },
    { label: 'AMC रिन्यूअल', detail: 'उसी रिकॉर्ड पर आखिरी तारीख और रकम' },
  ],
  jobCardTitle: 'डिजिटल जॉब कार्ड पर',
  jobCardItems: ['ग्राहक और पता', 'एरिया और फ़ोन', 'प्यूरीफायर मॉडल', 'विज़िट किस लिए है'],
  pricingEyebrow: 'LeadBuddie RO कीमत',
  pricingTitle: 'LeadBuddie RO के प्लान देखें',
  pricingLede: `Starter (LeadBuddie Lite) ${starterPrice} प्रति माह। Growth ${growthPrice} प्रति माह। Scale ${scalePrice} प्रति माह। अन्य RO प्लान में 30 दिन का ट्रायल है। Mini पहले दिन से सशुल्क है।`,
  priceListLabel: 'मासिक कीमतें और रिमाइंडर की सीमा देखें',
  growthName: 'Growth',
  growthKicker: 'RO सर्विस सेंटर के लिए प्लान',
  growthPrice,
  growthIncludes: 'Growth पर आप क्या चलाते हैं',
  growthPoints: [
    `हर महीने सर्विस और AMC के कुल ${counts.growth} रिमाइंडर। WhatsApp पर भरा हुआ मैसेज खुलता है, Send मालिक दबाता है`,
    'ग्राहक डेटाबेस (Excel इम्पोर्ट हर प्लान पर)',
    'RO प्यूरीफायर और इंस्टॉलेशन रिकॉर्ड',
    'सर्विस शेड्यूल और आने वाली ड्यू',
    'ग्राहक की सर्विस रिक्वेस्ट',
    'इंजीनियर असाइनमेंट और डिजिटल जॉब कार्ड',
    'जॉब पूरा होना, सर्विस हिस्ट्री और पेमेंट ट्रैकिंग',
    'AMC ट्रैकिंग और रिन्यूअल',
    'फ़ील्ड इंजीनियर के लिए LeadBuddie Engineer ऐप',
    'WhatsApp के बिना पूरा मैनुअल इस्तेमाल',
  ],
  growthCta: 'Growth शुरू करें और Excel अपलोड करें',
  scaleName: 'Scale',
  scalePrice,
  scaleKicker: 'बढ़ती टीम के लिए',
  scaleCopy: 'Scale में Growth की सभी सुविधाएँ, ज़्यादा इंजीनियर लॉगिन और रिमाइंडर की ज़्यादा सीमा मिलती है।',
  scalePoints: [
    `हर महीने सर्विस और AMC के कुल ${counts.scale} रिमाइंडर। WhatsApp पर भरा हुआ मैसेज खुलता है, Send मालिक दबाता है`,
    'पेमेंट रिमाइंडर भी भरा हुआ खुलता है। Send मालिक दबाता है',
    'प्राथमिकता वाला सपोर्ट',
  ],
  scaleCta: 'Scale के लिए साइन अप करें',
  starterNote: `Starter (LeadBuddie Lite) ${starterPrice} प्रति माह है। इसमें हर महीने सर्विस और AMC के कुल ${counts.starter} रिमाइंडर मिलते हैं। भरा हुआ मैसेज खुलता है, Send मालिक दबाता है।`,
  pricingNote:
    'WhatsApp बातचीत का शुल्क आपके Meta अकाउंट पर अलग से लग सकता है। WhatsApp जोड़े बिना भी LeadBuddie RO पूरा चलता है।',
  guidesEyebrow: 'गाइड',
  guidesTitle: 'जहाँ अटकते हैं, वही पढ़ें।',
  guidesLede:
    'AMC, सर्विस ड्यू और Excel की गाइड अंग्रेज़ी में हैं। RO AMC सॉफ़्टवेयर, वॉटर प्यूरीफ़ायर सर्विस सॉफ़्टवेयर और तुलना वाले पेज भी अंग्रेज़ी में हैं। न केस स्टडी, न बनाई हुई संख्या।',
  guidesCta: 'गाइड पढ़ें',
  guides: [
    {
      href: RO_AMC_PATH,
      label: 'AMC',
      title: 'RO AMC रिन्यूअल ट्रैकिंग',
      copy: 'AMC की शुरुआत, अंत और रकम ग्राहक पर रखें। खत्म होने से पहले रिन्यूअल देखें।',
    },
    {
      href: RO_DUE_PATH,
      label: 'सर्विस ड्यू',
      title: 'RO सर्विस ड्यू रिमाइंडर',
      copy: 'आने वाली सर्विस, ग्राहक की रिक्वेस्ट, और विज़िट बंद करने वाला इंजीनियर जॉब।',
    },
    {
      href: RO_EXCEL_PATH,
      label: 'Excel',
      title: 'Excel से RO ग्राहक',
      copy: 'नमूना ग्राहक शीट डाउनलोड करें और जो फ़ाइल आप रखते हैं, वही अपलोड करें।',
    },
    {
      href: RO_AMC_SOFTWARE_PATH,
      label: 'AMC सॉफ़्टवेयर',
      title: 'RO AMC software',
      copy: 'किसका कॉन्ट्रैक्ट खत्म हो रहा है, किस प्यूरीफ़ायर पर, कितनी रकम। पेज अंग्रेज़ी में है।',
    },
    {
      href: RO_WATER_SOFTWARE_PATH,
      label: 'सर्विस सॉफ़्टवेयर',
      title: 'Water purifier service software',
      copy: 'कॉल आने पर यूनिट, ड्यू, इंजीनियर और AMC एक रिकॉर्ड पर। पेज अंग्रेज़ी में है।',
    },
    {
      href: RO_VS_SERVEWELL_PATH,
      label: 'तुलना',
      title: 'LeadBuddie vs ServeWell',
      copy: 'सार्वजनिक फ़ीचर और कीमत। पेज अंग्रेज़ी में है।',
    },
    {
      href: RO_VS_AMCFLOW_PATH,
      label: 'तुलना',
      title: 'LeadBuddie vs AMCFlow',
      copy: 'AMCFlow के सार्वजनिक प्लान और LeadBuddie RO। पेज अंग्रेज़ी में है।',
    },
    {
      href: RO_VS_VYAPAR_PATH,
      label: 'तुलना',
      title: 'LeadBuddie vs Vyapar',
      copy: 'GST बिल एक तरफ़, सर्विस लिस्ट दूसरी तरफ़। पेज अंग्रेज़ी में है।',
    },
  ],
  faqTitle: 'RO डीलर पहले ये पूछते हैं',
  faqLede: `सपोर्ट एक असली व्यक्ति है। ${SUPPORT_EMAIL}.`,
  faq: [
    {
      question: 'क्या WhatsApp ज़रूरी है?',
      answer:
        'नहीं। WhatsApp के बिना पूरा काम हाथ से चलता है: ग्राहक, सर्विस ड्यू, बुकिंग, इंजीनियर असाइनमेंट, जॉब कार्ड, पेमेंट और AMC रिन्यूअल। WhatsApp जोड़ने पर LeadBuddie रिमाइंडर और फॉलो-अप का मैसेज भरा हुआ खोलता है। मालिक Send दबाने तक कुछ नहीं जाता। बातचीत का शुल्क आपके Meta अकाउंट पर अलग से लग सकता है।',
    },
    {
      question: 'क्या मैं अपनी Excel इम्पोर्ट कर सकता हूँ?',
      answer:
        'हाँ। app.leadbuddie.com पर साइन अप करें और जो ग्राहक Excel आप पहले से रखते हैं, उसे अपलोड करें। जिन कॉलम की ज़रूरत है, उनकी नमूना फ़ाइल Excel गाइड पर है।',
    },
    {
      question: 'क्या मुफ़्त ट्रायल है?',
      answer: 'अन्य RO प्लान में 30 दिन का ट्रायल है। Mini पहले दिन से सशुल्क है।',
    },
    {
      question: 'सपोर्ट से कैसे बात करें?',
      answer: `${SUPPORT_EMAIL} पर ईमेल करें। जिस पते से साइन अप किया, उसी से लिखें, और बताएँ क्या करने की कोशिश कर रहे थे।`,
    },
    {
      question: 'LeadBuddie RO किसके लिए है?',
      answer:
        'उन भारतीय रेजिडेंशियल RO डीलर, इंस्टॉलर, सर्विस सेंटर और AMC कारोबार के लिए जो करीब 200 से 5,000 या उससे ज़्यादा ग्राहक संभालते हैं, और आज काम Excel, रजिस्टर या अलग-अलग सॉफ्टवेयर में रखते हैं।',
    },
    {
      question: 'Scale क्या जोड़ता है?',
      answer:
        `Scale में ज़्यादा इंजीनियर लॉगिन और हर महीने सर्विस और AMC के कुल ${counts.scale} रिमाइंडर मिलते हैं। भरा हुआ WhatsApp मैसेज खुलता है। मालिक Send दबाने तक कुछ नहीं जाता। पेमेंट रिमाइंडर भी इसी तरह खुलता है।`,
    },
  ],
  supportLabel: 'सपोर्ट ईमेल',
  finalEyebrow: 'जो फ़ाइल आपके पास है, उसी से शुरू करें',
  finalTitle: 'ग्राहक Excel अपलोड करें और सर्विस लिस्ट खोलें।',
  finalLede: 'अन्य RO प्लान में 30 दिन का ट्रायल है। Mini पहले दिन से सशुल्क है। WhatsApp जोड़ें तो LeadBuddie भरा हुआ मैसेज खोलता है। Send दबाने तक कुछ नहीं जाता।',
  finalCta: 'साइन अप करें और Excel अपलोड करें',
}
