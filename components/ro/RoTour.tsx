'use client'

import { useEffect, useState } from 'react'

const scenes = [
  ['WhatsApp · Growth & Scale', 'Can you install an RO tomorrow?', 'Auto-reply · We’ve received your request.', 'Capture enquiries, reply automatically and handle support in your connected WhatsApp inbox.', 'வாட்ஸ்அப்பில் வரும் விசாரணைக்குத் தானாகப் பதில் அனுப்பலாம். அதே உரையாடலில் உதவியும் வழங்கலாம்.', 'WhatsApp पर पूछताछ दर्ज करें, अपने आप जवाब भेजें और उसी चैट में मदद दें।'],
  ['Installation · Growth & Scale', 'New installation · Adyar', 'RO + UV · Tomorrow, 10 am', 'Paste installation requests from WhatsApp, check the address and save the purifier details.', 'வாட்ஸ்அப்பில் வந்த ஆர்டரை ஒட்டி, முகவரியைச் சரிபார்த்து, இயந்திர விவரங்களைச் சேமிக்கலாம்.', 'WhatsApp से ऑर्डर पेस्ट करें, पता जाँचें और मशीन की जानकारी सेव करें।'],
  ['Engineer app · Growth & Scale', 'Filter change · Job 104', 'Arrived · 10:05 am', 'Book a visit, assign an engineer and capture the arrival location with GPS permission.', 'சர்வீஸ் நேரத்தைப் பதிவு செய்து பொறியாளரை நியமிக்கலாம். அனுமதி இருந்தால் வந்த இடமும் பதிவாகும்.', 'विज़िट बुक करें और इंजीनियर को काम दें। अनुमति मिलने पर पहुँचने की जगह भी दर्ज होती है।'],
  ['Spare parts · Limited rollout', 'Sediment filters · 50', 'Office 35  /  Arun 10  /  Ravi 5', 'Track stock in the office and parts issued to each engineer. Ask us to check availability for your shop.', 'அலுவலகத்திலும் ஒவ்வொரு பொறியாளரிடமும் உள்ள பாகங்களைப் பாருங்கள். இந்த வசதி உங்கள் கடைக்குக் கிடைக்குமா எனக் கேளுங்கள்.', 'ऑफिस और हर इंजीनियर के पास कितने पार्ट्स हैं, देखें। अपनी दुकान के लिए उपलब्धता पूछें।'],
  ['Owner dashboard', 'Today · 12 visits', '9 complete  /  3 open', 'Review open visits and completed job reports before closing the day.', 'இன்று முடிந்த வேலைகளின் அறிக்கைகளையும் நிலுவையில் உள்ள சர்வீஸ்களையும் பாருங்கள்.', 'दिन के अंत में बाकी विज़िट और पूरे हुए काम की रिपोर्ट देखें।'],
  ['Service & AMC · Scale Autopilot', 'AMC renewal · Due Friday', 'WhatsApp reminder scheduled', 'Starter and Growth let you send reminders manually. Scale can send them automatically after WhatsApp setup.', 'Starter, Growth திட்டங்களில் நீங்களே நினைவூட்டலை அனுப்பலாம். Scale திட்டத்தில் வாட்ஸ்அப்பை இணைத்தால் தானாக அனுப்பலாம்.', 'Starter और Growth में आप रिमाइंडर भेजते हैं। Scale में WhatsApp जोड़कर उन्हें अपने आप भेज सकते हैं।'],
  ['Team access · Growth & Scale', 'Office · Assign visits', 'Engineer · Submit job report', 'Give office staff and engineers separate roles so each person can do their part.', 'அலுவலகப் பணியாளர்களுக்கும் பொறியாளர்களுக்கும் தனித்தனி அணுகல் வழங்கலாம்.', 'ऑफिस स्टाफ और इंजीनियर को उनके काम के हिसाब से अलग एक्सेस दें।'],
  ['Billing & feedback', 'GST invoice · ₹850 paid', 'Service feedback · 5/5', 'Create a GST invoice, record payment and ask how the visit went. Confirm feedback automation during your demo.', 'ஜிஎஸ்டி பில் தயாரித்து, பணம் பெற்றதைப் பதிவு செய்து, சர்வீஸ் எப்படி இருந்தது எனக் கேளுங்கள்.', 'GST बिल बनाएं, भुगतान दर्ज करें और ग्राहक से पूछें कि सर्विस कैसी रही।'],
] as const

export function RoTour() {
  const [index, setIndex] = useState(0)
  const [language, setLanguage] = useState(0)
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => {
      if (index === scenes.length - 1) setPlaying(false)
      else setIndex(index + 1)
    }, 60000 / scenes.length)
    return () => clearTimeout(timer)
  }, [index, playing])

  const scene = scenes[index]
  return (
    <section id="ro-tour" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12">
      <h2 className="font-heading text-3xl font-bold text-slate-950">One RO shop in 60 seconds</h2>
      <div className="mt-5 flex flex-wrap items-center gap-2 text-sm font-bold">
        {['English', 'தமிழ்', 'हिन्दी'].map((label, i) => (
          <button key={label} type="button" aria-pressed={language === i} onClick={() => setLanguage(i)} className="rounded-full border px-4 py-2 aria-pressed:bg-blue-100">{label}</button>
        ))}
        <button type="button" className="rounded-full bg-brand px-5 py-2 text-white" onClick={() => {
          if (!playing && index === scenes.length - 1) setIndex(0)
          setPlaying(!playing)
        }}>{playing ? 'Pause' : index === scenes.length - 1 ? 'Replay' : 'Play tour'}</button>
      </div>
      <div className="mt-4 rounded-3xl bg-[#091b3e] p-5 text-white sm:p-9">
        <div className="grid items-center gap-5 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-200">Example {index + 1} / {scenes.length}</p>
            <h3 className="mt-2 text-xl font-bold">{scene[0]}</h3>
            <p className="mt-3 min-h-24 leading-7" lang={['en','ta','hi'][language]}>{scene[3 + language]}</p>
          </div>
          <div className="rounded-2xl bg-white p-5 text-slate-900">
            <p className="text-xs font-semibold text-slate-500">Illustration · Sample data</p>
            <p className="my-3 text-lg font-bold">{scene[1]}</p>
            <p className="rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-900">{scene[2]}</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2 md:grid-cols-8">
          {scenes.map(([name], i) => (
            <button key={name} type="button" aria-label={name} aria-pressed={index === i} className="rounded-lg bg-white/10 py-2 text-sm aria-pressed:bg-blue-600" onClick={() => { setPlaying(false); setIndex(i) }}>{i + 1}</button>
          ))}
        </div>
      </div>
    </section>
  )
}
