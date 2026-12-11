import {
  RO_AMC_PATH,
  RO_AMC_SOFTWARE_PATH,
  RO_AMC_SOFTWARE_TA_PATH,
  RO_DUE_PATH,
  RO_EXCEL_PATH,
  RO_PATH,
  RO_PRICING_PATH,
  RO_TA_PATH,
  RO_VS_AMCFLOW_PATH,
  RO_VS_SERVEWELL_PATH,
  RO_VS_VYAPAR_PATH,
  RO_WATER_SOFTWARE_PATH,
  RO_WATER_SOFTWARE_TA_PATH,
} from '@/lib/ro/paths'
import { gstInvoiceFaqTamil, leadbuddiePriceTamil } from '@/lib/seo-pages/facts'
import type { SeoPageContent } from '@/lib/seo-pages/types'

const priceFaq = {
  question: 'விலை என்ன?',
  answer: leadbuddiePriceTamil,
}

export const amcSoftwareTa: SeoPageContent = {
  path: RO_AMC_SOFTWARE_TA_PATH,
  metaTitle: 'RO AMC சாப்ட்வேர் — டீலர்களுக்கு | LeadBuddie',
  metaDescription:
    'RO AMC சாப்ட்வேர். ஒப்பந்தம் எப்போ முடியும், எந்த பியூரிஃபயர், எவ்வளவு தொகை — கஸ்டமர் பதிவிலேயே. ₹999 முதல். புது சைன் அப்-க்கு Growth ஒரு மாசம் இலவசம்.',
  keywords:
    'RO AMC சாப்ட்வேர், RO AMC software Tamil, வாட்டர் பியூரிஃபயர் AMC, AMC renewal software, LeadBuddie RO',
  crumb: 'RO AMC சாப்ட்வேர்',
  eyebrow: 'RO டீலர்களுக்கு',
  h1: 'RO AMC சாப்ட்வேர்',
  lede:
    'இந்த வாரம் யாருடைய AMC முடியுது, எந்த பியூரிஃபயர், எவ்வளவு தொகை. இதெல்லாம் கஸ்டமர் பதிவிலேயே தெரியணும். நோட்டு புரட்ட வேண்டாம்.',
  cta: 'பதிவு செய்து Excel பதிவேற்றுங்கள்',
  ctaTitle: 'இருக்கிற Excel-ல இருந்தே renewal லிஸ்ட் திறங்க.',
  ctaBody: 'புதுசா சைன் அப் பண்ற எல்லாருக்கும் Growth ஒரு மாசம் இலவசம். ₹999 முதல்.',
  pricingLabel: 'மாதாந்திர விலையைப் பாருங்கள்',
  faqTitle: 'கேள்விகள்',
  relatedTitle: 'இதையும் பாருங்க',
  alternate: {
    href: RO_AMC_SOFTWARE_PATH,
    label: 'Read this in English',
    hrefLang: 'en-IN',
  },
  related: [
    { href: RO_AMC_SOFTWARE_PATH, label: 'RO AMC software in English' },
    { href: RO_WATER_SOFTWARE_TA_PATH, label: 'வாட்டர் பியூரிஃபயர் சர்வீஸ் சாப்ட்வேர்' },
    { href: RO_TA_PATH, label: 'LeadBuddie RO தமிழ்' },
    { href: RO_PRICING_PATH, label: 'விலை' },
    { href: RO_AMC_PATH, label: 'AMC renewal கையேடு (English)' },
    { href: RO_EXCEL_PATH, label: 'Excel மாதிரி (English)' },
    { href: RO_PATH, label: 'LeadBuddie RO' },
    { href: RO_VS_SERVEWELL_PATH, label: 'LeadBuddie vs ServeWell' },
    { href: RO_VS_AMCFLOW_PATH, label: 'LeadBuddie vs AMCFlow' },
    { href: RO_VS_VYAPAR_PATH, label: 'LeadBuddie vs Vyapar' },
  ],
  blocks: [
    {
      type: 'p',
      text: 'RO வியாபாரத்துல AMC விற்பது சுலபம். அது முடியும் மாசம் தான் மறந்துடும். தேதி ஒரு நோட்டுல இருக்கும், இல்ல Excel-ல ஒரு column-ல புதைஞ்சிருக்கும். அதை யாரும் filter பண்ண மாட்டாங்க. அந்த மாசம் ஆபீஸ் இன்ஸ்டாலேஷன்லயும் கம்ப்ளைண்ட்லயும் மாட்டிக்கிட்டா, கஸ்டமர் அடுத்த சர்வீஸை வேற கடைக்கு போயிடுவாரு. நீங்க ஏற்கனவே சொன்ன தொகையை கேட்கவே முடியாது.',
    },
    {
      type: 'p',
      text: '[LeadBuddie RO](/ro/ta) ஒரு RO AMC சாப்ட்வேர். AMC தொடக்கம், முடிவு, தொகை, பியூரிஃபயர் மாடல், முகவரி, கடைசி சர்வீஸ் — எல்லாம் ஒரே கஸ்டமர் பதிவுல. WhatsApp இல்லாமலும் இந்த லிஸ்ட் ஓடும். தமிழ்நாடு ஒரு முக்கிய மார்க்கெட். கஸ்டமர் வீடு இந்தியாவுல எந்த ஊர்ல இருந்தாலும், முகவரியும் ஏரியாவும் அதே பதிவுல இருக்கும்.',
    },
    {
      type: 'h2',
      id: 'what-to-keep',
      text: 'ஒரு AMC பதிவுல என்ன இருக்கணும்',
    },
    {
      type: 'p',
      text: 'Renewal-க்கு போன் பண்ணும்போது பதிவு முழுசா இருந்தா பேச்சு சின்னது. கீழே இருப்பது [மாதிரி Excel](/ro/excel-customers)-ல இருக்கிற column தான். அந்த பக்கம் ஆங்கிலத்துல.',
    },
    {
      type: 'ul',
      items: [
        'கஸ்டமர் பேரு, போன் நம்பர். சரியான ஆளை கூப்பிட.',
        'முகவரி, ஏரியா. இன்ஜினியருக்கு எந்த ஏரியான்னு தெரியணும்.',
        'பியூரிஃபயர் மாடல், பொருத்திய தேதி. பேச்சு அவங்க யூனிட் பத்தி இருக்கணும்.',
        'AMC தொடக்கம், முடிவு, தொகை.',
        'கடைசி சர்வீஸ், அடுத்த due. கடைசி வருகை அதே திரையில இருந்தா renewal எளிது. அன்றாட due லிஸ்ட் [சர்வீஸ் due பக்கம்](/ro/service-due-reminders)-ல இருக்கு. அதுவும் ஆங்கிலத்துல.',
      ],
    },
    {
      type: 'h2',
      id: 'how-it-runs',
      text: 'Renewal லிஸ்ட் எப்படி உபயோகப்படும்',
    },
    {
      type: 'p',
      text: 'சைன் அப் பண்ணி, ஆபீஸ் ஏற்கனவே வச்சிருக்கிற கஸ்டமர் Excel-ஐ போடுங்க. ஷீட் குழப்பா இருந்தா, மாதிரி டெம்ப்ளேட்ல இருந்து உங்க வரிசையை அந்த column-க்கு நகர்த்துங்க. பதிவேற்றிய அப்புறம் AMC renewal கஸ்டமர் மேலேயே இருக்கும். இன்னொரு பைல் திறக்காம, யாரு முடியப் போறாங்கன்னு பார்க்கலாம்.',
    },
    {
      type: 'p',
      text: 'முன்னாடி வருகையோட பணமும் அதே பதிவுல இருக்கும். அதனால renewal பேச்சு, நீங்க ஏற்கனவே சர்வீஸ் பண்ற வீட்டைப் பத்தி இருக்கும். இதை இன்னும் விரிவா [AMC renewal கையேடு](/ro/amc-renewal-tracking)-ல படிக்கலாம். அந்த பக்கமும் ஆங்கிலத்துல.',
    },
    {
      type: 'callout',
      title: 'WhatsApp கட்டாயம் இல்ல',
      text: 'WhatsApp இல்லாம கஸ்டமர், சர்வீஸ் due, புக்கிங், இன்ஜினியர் நியமனம், ஜாப் கார்டு, பணம், AMC renewal எல்லாம் கையால நடக்கும். WhatsApp இணைச்சா ரிமைண்டரும் ஃபாலோ-அப்பும் ஒரு நிரப்பிய மெசேஜா திறக்கும். அனுப்ப Send-ஐ நீங்க தட்டணும். உரையாடல் கட்டணம் உங்க Meta கணக்குல தனியா வரலாம்.',
    },
    {
      type: 'h2',
      id: 'price',
      text: 'விலை',
    },
    {
      type: 'p',
      text: `${leadbuddiePriceTamil} மாதாந்திர விலை [RO விலை பக்கம்](/ro/pricing)-ல இருக்கு.`,
    },
    {
      type: 'p',
      text: 'Growth-ல LeadBuddie Engineer ஆப் சேரும். நீங்க கொடுத்த வேலை, டிஜிட்டல் ஜாப் கார்டு, வேலை முடிஞ்சதுன்னு போன்ல குறிக்கிறது. வேலையை ஆபீஸ் தான் கொடுக்கும். Scale-ல இன்ஜினியர் லாகின் கூடும், ரிமைண்டர் அளவு கூடும். கட்டண நினைவூட்டலும் அப்படியே திறக்கும். அனுப்புவது உங்கள் குழு. சப்போர்ட் முன்னுரிமை.',
    },
    {
      type: 'h2',
      id: 'comparisons',
      text: 'வேற சாப்ட்வேர்-ஐ ஒப்பிடணுமா',
    },
    {
      type: 'p',
      text: 'இந்த சர்ச்ல ServeWell, AMCFlow, Vyapar அடிக்கடி வரும். ஒப்பீட்டுப் பக்கங்கள் ஆங்கிலத்துல. அங்க எழுதியிருப்பது அந்த கம்பெனி சைட்ல பகிரங்கமா இருந்தது மட்டும். சொல்லாத இடத்துல அப்படி சொல்லலன்னு தான் போட்டிருக்கோம். [LeadBuddie vs ServeWell](/ro/leadbuddie-vs-servewell), [LeadBuddie vs AMCFlow](/ro/leadbuddie-vs-amcflow), [LeadBuddie vs Vyapar](/ro/leadbuddie-vs-vyapar).',
    },
  ],
  faq: [
    {
      question: 'RO AMC சாப்ட்வேர்ன்னா என்ன?',
      answer:
        'பியூரிஃபயர் இருக்கிற கஸ்டமர் மேலேயே வருட ஒப்பந்தத்தை வைக்கும் சாப்ட்வேர். தொடக்கம், முடிவு, தொகை, மாடல், சர்வீஸ் வரலாறு ஒரே பதிவு. LeadBuddie RO அந்த பதிவு, கூட சர்வீஸ் due லிஸ்ட், இன்ஜினியர் வேலை. தனி renewal Excel இல்ல.',
    },
    {
      question: 'ஒவ்வொரு ஒப்பந்தத்துல என்ன வைக்கணும்?',
      answer:
        'கஸ்டமர் பேரு, போன், முகவரி, ஏரியா, பியூரிஃபயர் மாடல், பொருத்திய தேதி, AMC தொடக்கம், முடிவு, தொகை, கடைசி சர்வீஸ், அடுத்த due. மாதிரி Excel-ல இருக்கிற column இவை.',
    },
    {
      question: 'AMC பார்க்க WhatsApp வேணுமா?',
      answer:
        'வேண்டாம். WhatsApp இல்லாம AMC renewal, கஸ்டமர், சர்வீஸ் due, புக்கிங், இன்ஜினியர் நியமனம், ஜாப் கார்டு, பணம் எல்லாம் நடக்கும். WhatsApp இணைச்சா ரிமைண்டரும் ஃபாலோ-அப்பும் ஒரு நிரப்பிய மெசேஜா திறக்கும். அனுப்ப Send-ஐ நீங்க தட்டணும். உரையாடல் கட்டணம் Meta கணக்குல தனியா வரலாம்.',
    },
    priceFaq,
    {
      question: 'இருக்கிற Excel-ஐ போட முடியுமா?',
      answer:
        'முடியும். Excel import Mini, Starter, Growth, Scale-ல சேர்த்தே வரும். ட்ரையல் முடிஞ்சும் அப்கிரேடு பண்ணலனா, டேட்டா பார்க்கவும் எக்ஸ்போர்ட் பண்ணவும் முடியும். app.leadbuddie.com-ல சைன் அப் பண்ணி, ஆபீஸ் வச்சிருக்கிற கஸ்டமர் Excel-ஐ போடுங்க. எந்த column எதிர்பார்க்கப்படுதுன்னு மாதிரி பைல் Excel கையேட்டுல இருக்கு. அந்த பக்கம் ஆங்கிலத்துல.',
    },
    {
      question: 'இது தமிழ்நாட்டுக்கு மட்டும்தானா?',
      answer:
        'LeadBuddie RO இந்தியாவுல RO, வாட்டர் பியூரிஃபயர் சர்வீஸ் பண்ற வணிகத்துக்கு. தமிழ்நாடு ஒரு முக்கிய மார்க்கெட். கஸ்டமர் முகவரி இந்தியாவுல எந்த ஊர்ல வேண்டுமானாலும் இருக்கலாம். இந்த பக்கத்துக்கு ஆங்கில வடிவும் இருக்கு.',
    },
  ],
}

export const waterSoftwareTa: SeoPageContent = {
  path: RO_WATER_SOFTWARE_TA_PATH,
  metaTitle: 'வாட்டர் பியூரிஃபயர் சர்வீஸ் சாப்ட்வேர் | LeadBuddie',
  metaDescription:
    'வாட்டர் பியூரிஃபயர் சர்வீஸ் சாப்ட்வேர். போன் வரும்போது யூனிட், பில்டர் due, இன்ஜினியர், AMC ஒரே பதிவுல. ₹999 முதல். புது சைன் அப்-க்கு Growth ஒரு மாசம் இலவசம்.',
  keywords:
    'வாட்டர் பியூரிஃபயர் சர்வீஸ் சாப்ட்வேர், water purifier service software Tamil, தண்ணீர் சுத்திகரிப்பான் சர்வீஸ், RO service software, LeadBuddie RO',
  crumb: 'வாட்டர் பியூரிஃபயர் சர்வீஸ் சாப்ட்வேர்',
  eyebrow: 'சர்வீஸ் ஆபீஸுக்கு',
  h1: 'வாட்டர் பியூரிஃபயர் சர்வீஸ் சாப்ட்வேர்',
  lede:
    'போன் வரும். பில்டர் மாத்தணும், இல்ல தண்ணி ருசி சரியில்ல, இல்ல AMC எங்கையோ கோப்புல இருக்கு. எந்த யூனிட், கடைசி சர்வீஸ் எப்போ, யார் போறாரு, AMC ஓடுதா — இது உடனே தெரியணும்.',
  cta: 'பதிவு செய்து Excel பதிவேற்றுங்கள்',
  ctaTitle: 'இன்னைக்கு due-ஆன லிஸ்ட்டை ஒரே திரையில வையுங்க.',
  ctaBody: 'புதுசா சைன் அப் பண்ற எல்லாருக்கும் Growth ஒரு மாசம் இலவசம். ₹999 முதல்.',
  pricingLabel: 'மாதாந்திர விலையைப் பாருங்கள்',
  faqTitle: 'கேள்விகள்',
  relatedTitle: 'இதையும் பாருங்க',
  alternate: {
    href: RO_WATER_SOFTWARE_PATH,
    label: 'Read this in English',
    hrefLang: 'en-IN',
  },
  related: [
    { href: RO_WATER_SOFTWARE_PATH, label: 'Water purifier service software in English' },
    { href: RO_AMC_SOFTWARE_TA_PATH, label: 'RO AMC சாப்ட்வேர்' },
    { href: RO_TA_PATH, label: 'LeadBuddie RO தமிழ்' },
    { href: '/blog/ro-filter-change-service-due-reminders-tamil', label: 'பில்டர் due, தமிழில்' },
    { href: RO_DUE_PATH, label: 'சர்வீஸ் due கையேடு (English)' },
    { href: RO_EXCEL_PATH, label: 'Excel மாதிரி (English)' },
    { href: RO_PRICING_PATH, label: 'விலை' },
    { href: RO_PATH, label: 'LeadBuddie RO' },
    { href: RO_VS_SERVEWELL_PATH, label: 'LeadBuddie vs ServeWell' },
    { href: RO_VS_AMCFLOW_PATH, label: 'LeadBuddie vs AMCFlow' },
    { href: RO_VS_VYAPAR_PATH, label: 'LeadBuddie vs Vyapar' },
  ],
  blocks: [
    {
      type: 'p',
      text: 'கால் வழக்கமா சின்னது. கஸ்டமருக்கு பில்டர் மாற்றணும், இல்ல தண்ணி ருசி மாறிடுச்சு, இல்ல AMC “எங்கோ கோப்புல” இருக்கு. போன் எடுத்தவர் பியூரிஃபயர் மாடல், முகவரி, கடைசி வருகை, அடுத்த due-ஐ நோட்டு தேடாம பார்க்கணும்.',
    },
    {
      type: 'p',
      text: '[LeadBuddie RO](/ro/ta) அந்த நிமிஷத்துக்கான வாட்டர் பியூரிஃபயர் சர்வீஸ் சாப்ட்வேர். தண்ணீர் சுத்திகரிப்பான் சர்வீஸ் பண்ற ஆபீஸுக்கு கஸ்டமர், பொருத்திய யூனிட், சர்வீஸ் அட்டவணை, சர்வீஸ் கோரிக்கை, இன்ஜினியர் வேலை, AMC renewal எல்லாம் ஒரே பதிவு. கஸ்டமர் வீடு இந்தியாவுல எங்க வேண்டுமானாலும் இருக்கலாம். தமிழ்நாடு ஒரு முக்கிய மார்க்கெட். ரிமைண்டர் அனுப்பணும்னா WhatsApp இணைங்க. நிரப்பிய மெசேஜ் திறக்கும். Send-ஐ நீங்க தட்டணும்.',
    },
    {
      type: 'h2',
      id: 'what-it-runs',
      text: 'சர்வீஸ் டெஸ்க்ல என்ன நடத்தலாம்',
    },
    {
      type: 'p',
      text: 'கீழே இருப்பது LeadBuddie RO வைக்கிற வேலை. RO பக்கத்துல ஏற்கனவே சொன்னது தான். வரப்போற திட்டம் இல்ல.',
    },
    {
      type: 'ul',
      items: [
        'கஸ்டமர் டேட்டாபேஸ். ஆபீஸ் வச்சிருக்கிற Excel-ஐ போட்டு நிரப்புங்க. Excel import Mini, Starter, Growth, Scale-ல சேர்த்தே வரும். ட்ரையல் முடிஞ்சும் அப்கிரேடு பண்ணலனா, டேட்டா பார்க்கவும் எக்ஸ்போர்ட் பண்ணவும் முடியும். [மாதிரி ஷீட்](/ro/excel-customers) column-ஐ காட்டும். அந்த பக்கம் ஆங்கிலத்துல.',
        'பியூரிஃபயர் மாடல், பொருத்திய தேதி, முகவரி அந்த கஸ்டமர் மேல.',
        'சர்வீஸ் அட்டவணை, வரப்போற due, பில்டர் மாற்றம் உட்பட. திங்கட்கிழமை ஒரு லிஸ்ட். [சர்வீஸ் due](/ro/service-due-reminders) பக்கத்தை பாருங்க.',
        'கஸ்டமர் சர்வீஸ் கேட்டா, கோரிக்கை அவங்க பதிவுல இருக்கும்.',
        'இன்ஜினியரை நியமிச்சு, கஸ்டமர், முகவரி, பியூரிஃபயர் இருக்கிற டிஜிட்டல் ஜாப் கார்டு.',
        'வேலை முடிச்சு, சர்வீஸ் வரலாறு, அந்த வருகையோட பணம்.',
        'AMC தொடக்கம், முடிவு, தொகை அதே பதிவுல. Renewal பக்கம் [RO AMC சாப்ட்வேர்](/ro/ta/amc-software).',
      ],
    },
    {
      type: 'h2',
      id: 'engineer',
      text: 'வருகை, இன்ஜினியர் போன்ல',
    },
    {
      type: 'p',
      text: 'Starter-ல அவ்வப்போ வர்ற உதவிக்கு ஜாப் கார்டை லிங்க் மூலமா பகிரலாம். Growth-ல LeadBuddie Engineer ஆப் சேரும். நீங்க கொடுத்த வேலையை இன்ஜினியர் பார்ப்பாரு, ஜாப் கார்டை திறப்பாரு, வேலை முடிஞ்சதுன்னு போன்லயே குறிப்பாரு. வேலையை ஆபீஸ் தான் கொடுக்கும். Scale-ல இன்ஜினியர் லாகின் கூடும். ஒவ்வொரு பிளானுக்கும் எத்தனை லாகின்ன்னு எண் இந்த சைட்ல பகிரங்கமா இல்ல. Scale-ல Growth-ஐ விட கூடுதல்.',
    },
    {
      type: 'callout',
      title: 'முழு வேலையும் கையால நடக்கும்',
      text: 'WhatsApp இல்லாம கஸ்டமர், சர்வீஸ் due, புக்கிங், இன்ஜினியர் நியமனம், ஜாப் கார்டு, பணம், AMC renewal நடக்கும். WhatsApp இணைச்சா ரிமைண்டரும் ஃபாலோ-அப்பும் ஒரு நிரப்பிய மெசேஜா திறக்கும். அனுப்ப Send-ஐ நீங்க தட்டணும். உரையாடல் கட்டணம் Meta கணக்குல தனியா வரலாம்.',
    },
    {
      type: 'h2',
      id: 'a-working-day',
      text: 'ஒரு சாதாரண வேலை நாள்',
    },
    {
      type: 'ul',
      items: [
        'இருக்கிற Excel-ஐ போடுங்க. பேரு, போன், முகவரி, மாடல், நீங்க ஏற்கனவே வச்ச தேதி.',
        'யாரு due-ன்னு பாருங்க. வரப்போற சர்வீஸ், திறந்த கோரிக்கை ஒரே லிஸ்ட்.',
        'இன்ஜினியரை நியமியுங்க. கஸ்டமரும் பியூரிஃபயரும் இருக்கிற ஜாப் கார்டு.',
        'வருகையை மூடுங்க. முடிப்பு, சர்வீஸ் வரலாறு, அந்த வேலையோட பணம்.',
        'Renewal-ஐ பிடிங்க. AMC முடிவு தேதி ஏற்கனவே கஸ்டமர் மேல இருக்கு.',
      ],
    },
    {
      type: 'p',
      text: 'பில்டர் due-ஐ எப்படி கணக்கு போடலாம்ன்னு தமிழ் கட்டுரை ஒண்ணு இருக்கு: [பில்டர் மாற்றம், சர்வீஸ் due](/blog/ro-filter-change-service-due-reminders-tamil).',
    },
    {
      type: 'h2',
      id: 'price',
      text: 'விலை',
    },
    {
      type: 'p',
      text: `${leadbuddiePriceTamil} பிளான் விவரம் [RO விலை](/ro/pricing)-ல இருக்கு.`,
    },
    {
      type: 'h2',
      id: 'comparisons',
      text: 'வேற சாப்ட்வேர்-ஐ ஒப்பிடணுமா',
    },
    {
      type: 'p',
      text: 'ServeWell, AMCFlow, Vyapar இந்த வேலையோட வெவ்வேறு பகுதியை பகிரங்கமா சொல்லிருக்காங்க. ஒப்பீடு ஆங்கிலத்துல, அவங்க சைட்ல இருந்தது மட்டும். [LeadBuddie vs ServeWell](/ro/leadbuddie-vs-servewell), [LeadBuddie vs AMCFlow](/ro/leadbuddie-vs-amcflow), [LeadBuddie vs Vyapar](/ro/leadbuddie-vs-vyapar).',
    },
  ],
  faq: [
    {
      question: 'வாட்டர் பியூரிஃபயர் சர்வீஸ் சாப்ட்வேர்ன்னா என்ன?',
      answer:
        'RO அல்லது தண்ணீர் சுத்திகரிப்பான் சர்வீஸ் ஆபீஸ் கஸ்டமர், பொருத்திய பியூரிஃபயர், வரப்போற பில்டர் மாற்றம், இன்ஜினியர் வேலை, AMC தேதி எல்லாம் ஒரே இடத்துல வைக்கும் சாப்ட்வேர். LeadBuddie RO அது தான். WhatsApp ரிமைண்டர் கட்டாயம் இல்ல.',
    },
    {
      question: 'இருக்கிற Excel-ல இருந்து ஆரம்பிக்கலாமா?',
      answer:
        'ஆரம்பிக்கலாம். Excel import Mini, Starter, Growth, Scale-ல சேர்த்தே வரும். ட்ரையல் முடிஞ்சும் அப்கிரேடு பண்ணலனா, டேட்டா பார்க்கவும் எக்ஸ்போர்ட் பண்ணவும் முடியும். app.leadbuddie.com-ல சைன் அப் பண்ணி, ஆபீஸ் வச்சிருக்கிற பைலை போடுங்க. எதிர்பார்க்கிற column மாதிரி பைல்ல இருக்கு. அந்த பக்கம் ஆங்கிலத்துல.',
    },
    {
      question: 'இன்ஜினியருக்கு தனி லாகின் வேணுமா?',
      answer:
        'LeadBuddie Engineer ஆப் Growth-ல சேரும். கள இன்ஜினியர் கொடுத்த வேலையை பார்ப்பாரு, டிஜிட்டல் ஜாப் கார்டை திறப்பாரு, வேலை முடிஞ்சதுன்னு போன்ல குறிப்பாரு. Starter-ல ஜாப் கார்டை லிங்க் மூலமா பகிரலாம். வேலையை ஆபீஸ் தான் கொடுக்கும்.',
    },
    {
      question: 'முதல் நாளே WhatsApp வேணுமா?',
      answer:
        'வேண்டாம். கஸ்டமர், சர்வீஸ் due, புக்கிங், இன்ஜினியர் நியமனம், ஜாப் கார்டு, பணம், AMC renewal கையால நடக்கும். ரிமைண்டர் அனுப்பணும்னா WhatsApp இணைங்க. நிரப்பிய மெசேஜ் திறக்கும். Send-ஐ நீங்க தட்டணும். உரையாடல் கட்டணம் Meta கணக்குல தனியா வரலாம்.',
    },
    priceFaq,
    gstInvoiceFaqTamil,
  ],
}
