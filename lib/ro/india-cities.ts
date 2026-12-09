import { citySignupUrl } from './city-url'

export { citySignupUrl }

export type IndiaCity = {
  slug: string
  nameEn: string
  nameHi: string | null
  nameTa: string
  regionEn: string
  nearby: readonly string[]
}

/** English pages for these cities. Hindi only when nameHi is set. */
export const INDIA_CITIES = [
  { slug: 'bengaluru', nameEn: 'Bengaluru', nameHi: null, nameTa: 'பெங்களூரு', regionEn: 'Karnataka', nearby: ['hyderabad', 'kochi'] },
  { slug: 'hyderabad', nameEn: 'Hyderabad', nameHi: null, nameTa: 'ஹைதராபாத்', regionEn: 'Telangana', nearby: ['bengaluru', 'pune'] },
  { slug: 'mumbai', nameEn: 'Mumbai', nameHi: 'मुंबई', nameTa: 'மும்பை', regionEn: 'Maharashtra', nearby: ['pune', 'ahmedabad'] },
  { slug: 'pune', nameEn: 'Pune', nameHi: 'पुणे', nameTa: 'புனே', regionEn: 'Maharashtra', nearby: ['mumbai', 'hyderabad'] },
  { slug: 'delhi-ncr', nameEn: 'Delhi NCR', nameHi: 'दिल्ली एनसीआर', nameTa: 'டெல்லி என்சிஆர்', regionEn: 'Delhi NCR', nearby: ['jaipur', 'lucknow'] },
  { slug: 'ahmedabad', nameEn: 'Ahmedabad', nameHi: 'अहमदाबाद', nameTa: 'அகமதாபாத்', regionEn: 'Gujarat', nearby: ['mumbai', 'jaipur'] },
  { slug: 'jaipur', nameEn: 'Jaipur', nameHi: 'जयपुर', nameTa: 'ஜெய்ப்பூர்', regionEn: 'Rajasthan', nearby: ['delhi-ncr', 'ahmedabad'] },
  { slug: 'lucknow', nameEn: 'Lucknow', nameHi: 'लखनऊ', nameTa: 'லக்னோ', regionEn: 'Uttar Pradesh', nearby: ['delhi-ncr', 'jaipur'] },
  { slug: 'kolkata', nameEn: 'Kolkata', nameHi: null, nameTa: 'கொல்கத்தா', regionEn: 'West Bengal', nearby: ['lucknow'] },
  { slug: 'kochi', nameEn: 'Kochi', nameHi: null, nameTa: 'கொச்சி', regionEn: 'Kerala', nearby: ['bengaluru'] },
] as const satisfies readonly IndiaCity[]

export type IndiaCityEntry = (typeof INDIA_CITIES)[number]
export type IndiaCitySlug = IndiaCityEntry['slug']

const BY_SLUG = new Map<string, IndiaCityEntry>(INDIA_CITIES.map((city) => [city.slug, city]))

export function getIndiaCity(slug: string) {
  return BY_SLUG.get(slug)
}

export function indiaCitiesWithHindi() {
  return INDIA_CITIES.filter((city) => city.nameHi)
}

export function cityPath(slug: string, lang: 'en' | 'hi' = 'en') {
  return lang === 'hi' ? `/ro/hi/${slug}` : `/ro/${slug}`
}

export function cityHreflang(city: IndiaCityEntry): Record<string, string> {
  const languages: Record<string, string> = {
    'en-IN': cityPath(city.slug, 'en'),
    'x-default': cityPath(city.slug, 'en'),
  }
  if (city.nameHi) languages['hi-IN'] = cityPath(city.slug, 'hi')
  return languages
}

export function linkedCities(city: IndiaCityEntry) {
  return city.nearby.flatMap((slug) => {
    const linked = getIndiaCity(slug)
    return linked ? [linked] : []
  })
}

/** Tamil Nadu city pages live on their own routes. This PR only links to them. */
export const TN_CITIES = [
  { slug: 'coimbatore', nameEn: 'Coimbatore', nameHi: 'कोयंबटूर', nameTa: 'கோயம்பத்தூர்' },
  { slug: 'chennai', nameEn: 'Chennai', nameHi: 'चेन्नई', nameTa: 'சென்னை' },
  { slug: 'madurai', nameEn: 'Madurai', nameHi: 'मदुरै', nameTa: 'மதுரை' },
  { slug: 'salem', nameEn: 'Salem', nameHi: 'सेलम', nameTa: 'சேலம்' },
  { slug: 'erode', nameEn: 'Erode', nameHi: 'इरोड', nameTa: 'ஈரோடு' },
  { slug: 'trichy', nameEn: 'Trichy', nameHi: 'त्रिची', nameTa: 'திருச்சி' },
  { slug: 'tiruppur', nameEn: 'Tiruppur', nameHi: 'तिरुप्पुर', nameTa: 'திருப்பூர்' },
] as const

export type DirectoryLang = 'en' | 'hi' | 'ta'

const REGION_LABEL = {
  en: {
    'Tamil Nadu': 'Tamil Nadu',
    Karnataka: 'Karnataka',
    Telangana: 'Telangana',
    Maharashtra: 'Maharashtra',
    'Delhi NCR': 'Delhi NCR',
    Gujarat: 'Gujarat',
    Rajasthan: 'Rajasthan',
    'Uttar Pradesh': 'Uttar Pradesh',
    'West Bengal': 'West Bengal',
    Kerala: 'Kerala',
  },
  hi: {
    'Tamil Nadu': 'तमिलनाडु',
    Karnataka: 'कर्नाटक',
    Telangana: 'तेलंगाना',
    Maharashtra: 'महाराष्ट्र',
    'Delhi NCR': 'दिल्ली एनसीआर',
    Gujarat: 'गुजरात',
    Rajasthan: 'राजस्थान',
    'Uttar Pradesh': 'उत्तर प्रदेश',
    'West Bengal': 'पश्चिम बंगाल',
    Kerala: 'केरल',
  },
  ta: {
    'Tamil Nadu': 'தமிழ்நாடு',
    Karnataka: 'கர்நாடகா',
    Telangana: 'தெலங்கானா',
    Maharashtra: 'மகாராஷ்டிரா',
    'Delhi NCR': 'டெல்லி என்சிஆர்',
    Gujarat: 'குஜராத்',
    Rajasthan: 'ராஜஸ்தான்',
    'Uttar Pradesh': 'உத்தரப் பிரதேசம்',
    'West Bengal': 'மேற்கு வங்கம்',
    Kerala: 'கேரளா',
  },
} as const

function indiaLabel(city: IndiaCityEntry, lang: DirectoryLang) {
  if (lang === 'hi' && city.nameHi) return city.nameHi
  if (lang === 'ta') return city.nameTa
  return city.nameEn
}

function indiaHref(city: IndiaCityEntry, lang: DirectoryLang) {
  if (lang === 'hi' && city.nameHi) return cityPath(city.slug, 'hi')
  return cityPath(city.slug, 'en')
}

export function directoryProps(lang: DirectoryLang) {
  const copy = {
    en: {
      eyebrow: 'Cities',
      title: 'RO service software by city',
      lede: 'LeadBuddie RO is for RO and water-purifier shops across India. Pick a city to read how the day actually runs there. It is the same product.',
      tnTitle: 'Tamil Nadu',
      tnCopy: 'Tamil Nadu is one region, not the whole market. These city pages are for shops in Coimbatore, Chennai, Madurai, Salem, Erode, Trichy and Tiruppur.',
    },
    hi: {
      eyebrow: 'शहर',
      title: 'शहर के हिसाब से RO सर्विस सॉफ्टवेयर',
      lede: 'LeadBuddie RO भारत भर की RO और वॉटर प्यूरीफायर दुकानों के लिए है। जिस शहर का दिन समझना हो, वह पेज खोलें। प्रोडक्ट वही है।',
      tnTitle: 'तमिलनाडु',
      tnCopy: 'तमिलनाडु एक इलाका है, पूरा बाज़ार यहीं तक सीमित नहीं। कोयंबटूर, चेन्नई, मदुरै, सेलम, इरोड, त्रिची और तिरुप्पुर की दुकानों के लिए अलग पेज हैं।',
    },
    ta: {
      eyebrow: 'நகரங்கள்',
      title: 'நகரம் வாரியாக RO சேவை மென்பொருள்',
      lede: 'LeadBuddie RO இந்தியா முழுவதும் RO மற்றும் நீர் சுத்திகரிப்பு கடைகளுக்கு. அந்த நகரத்தின் நாளைப் படிக்க பக்கத்தைத் திறங்கள். பொருள் அதே.',
      tnTitle: 'தமிழ்நாடு',
      tnCopy: 'தமிழ்நாடு ஒரு பகுதி, முழு சந்தை அல்ல. கோயம்பத்தூர், சென்னை, மதுரை, சேலம், ஈரோடு, திருச்சி, திருப்பூர் கடைகளுக்குத் தனிப் பக்கங்கள்.',
    },
  }[lang]
  return { ...copy, groups: cityDirectory(lang) }
}

export function cityDirectory(lang: DirectoryLang) {
  const regionOrder = [
    'Tamil Nadu',
    'Karnataka',
    'Telangana',
    'Maharashtra',
    'Delhi NCR',
    'Gujarat',
    'Rajasthan',
    'Uttar Pradesh',
    'West Bengal',
    'Kerala',
  ] as const
  const groups = regionOrder.map((region) => {
    const links =
      region === 'Tamil Nadu'
        ? TN_CITIES.map((city) => ({
            href: lang === 'ta' ? `/ro/ta/${city.slug}` : `/ro/${city.slug}`,
            label: lang === 'ta' ? city.nameTa : lang === 'hi' ? city.nameHi : city.nameEn,
          }))
        : INDIA_CITIES.filter((city) => city.regionEn === region).map((city) => ({
            href: indiaHref(city, lang),
            label: indiaLabel(city, lang),
          }))
    return { region: REGION_LABEL[lang][region], links }
  })
  return groups
}
