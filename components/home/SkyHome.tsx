'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Pause,
  Check,
  Plus,
  X,
  Mic,
  ClipboardCheck,
  CalendarCheck,
  Droplets,
} from 'lucide-react'
import { HOMEPAGE_FAQ } from '@/lib/faq'
import { MINI_MONTHLY, MINI_SIGNUP_URL } from '@/lib/ro/mini-plan'

const industries = [
  {
    name: 'Water treatment',
    icon: 'droplets',
    slug: 'ro',
    sub: 'Service visits & AMC renewals',
    steps: [
      [
        'Catch the enquiry',
        'Buddie matches the message to the customer’s purifier and service history.',
        'My purifier is leaking. Can someone come over?',
        'Of course. Is this for the kitchen unit in Anna Nagar?',
      ],
      [
        'Find a time',
        'Buddie asks for a convenient time and passes the request to your team to confirm.',
        'Yes, tomorrow morning would be great.',
        'I’ve requested a morning visit. Our team will confirm the time.',
      ],
      [
        'Send the right technician',
        'Your team assigns an engineer. Once the visit is closed, the next service date goes on your list.',
        'RO service visit',
        'Anna Nagar · Tomorrow morning',
        'Kitchen purifier · Leak inspection',
      ],
    ],
  },
  {
    name: 'Travel agencies',
    icon: 'plane',
    slug: 'travel-agencies',
    sub: 'Enquiries & trip quotes',
    steps: [
      [
        'Pick up the conversation',
        'Buddie starts with the destination and asks for the details your travel team needs.',
        'We’re thinking of Bali in December.',
        'Lovely! How many people are travelling, and for how long?',
      ],
      [
        'Fill in the details',
        'Dates, departure city and budget stay together as the conversation unfolds.',
        'Two adults, five nights from 9 Dec. From Chennai. Budget is ₹1.5 lakh.',
        'Thanks! I’ll share that with the team for a custom quote.',
      ],
      [
        'Prepare a quote request',
        'Your agent has everything in one place to price the itinerary and follow up.',
        'Bali · 2 adults',
        'From Chennai · 9 Dec · 5 nights',
        'Budget ₹1,50,000 · Quote requested',
      ],
    ],
  },
  {
    name: 'Retail businesses',
    icon: 'shopping-bag',
    slug: 'retail-businesses',
    sub: 'Product queries & orders',
    steps: [
      [
        'Answer a product question',
        'Buddie checks your approved catalogue to help customers find the right item.',
        'Do you have a canvas bag in navy?',
        'Our Everyday Tote comes in navy. Would you like the regular or large size?',
      ],
      [
        'Check the order',
        'Buddie collects the size, quantity and delivery preference before handing over.',
        'Two large ones, please. I’ll pick them up.',
        'Got it. The store will confirm availability and pickup time.',
      ],
      [
        'Pass it to the store',
        'Your staff can check stock, confirm the price and arrange collection.',
        'Everyday Tote × 2',
        'Navy · Large · Store pickup',
        'Stock and pickup time to confirm',
      ],
    ],
  },
]
const languages = [
  ['English', 'en', 'The AC at home isn’t cooling. Can someone come tomorrow morning? I’m in Anna Nagar.'],
  ['हिन्दी', 'hi', 'घर का एसी ठंडा नहीं कर रहा है। क्या कल सुबह कोई आ सकता है? मैं अन्ना नगर में हूँ।'],
  ['தமிழ்', 'ta', 'வீட்டு AC சரியா கூல் ஆகல. நாளைக்கு காலையில யாராவது வந்து பார்க்க முடியுமா? அண்ணா நகர்.'],
  ['മലയാളം', 'ml', 'വീട്ടിലെ എസി തണുക്കുന്നില്ല. നാളെ രാവിലെ ആരെങ്കിലും വരാമോ? ഞാൻ അണ്ണാ നഗറിലാണ്.'],
]
const plans = [
  ['Mini', String(MINI_MONTHLY), 'For solo RO shop owners', 'Up to 250 customers', 'Service and AMC due lists', 'One owner login'],
  [
    'Starter',
    '999',
    'For independent owners',
    'Customer and job history',
    'Service and AMC tracking',
    'WhatsApp enquiry replies',
  ],
  [
    'Growth',
    '1,999',
    'For a growing service team',
    'Everything in Starter',
    '5 engineer logins included',
    'Up to 3 campaigns per month',
  ],
  [
    'Scale',
    '3,999',
    'For larger operations',
    '15 engineer logins included',
    'Up to 20 campaigns per month',
    'Priority support',
  ],
]
function Logo() {
  return <Image src="/images/logo.png" width={32} height={32} alt="" />
}
function Chat({ step }: { step: string[] }) {
  const [, , first, second, detail] = step
  return (
    <div className="chat">
      <div className="row">
        <Logo />
        Buddie <small>Example</small>
      </div>
      {detail ? (
        <div className="ticket">
          <ClipboardCheck />
          <strong>{first}</strong>
          {second}
          <br />
          {detail}
        </div>
      ) : (
        <>
          <div className="bubble">{first}</div>
          <div className="bubble reply">{second}</div>
        </>
      )}
    </div>
  )
}
function Tour({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [frame, setFrame] = useState(0)
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const steps = industries[0].steps
  const last = frame === steps.length - 1
  useEffect(() => {
    dialog.current?.showModal()
  }, [])
  useEffect(() => {
    if (paused || last) return
    const timer = setTimeout(() => setFrame((f) => f + 1), 6000)
    return () => clearTimeout(timer)
  }, [frame, paused, last])
  return (
    <dialog
      ref={dialog}
      aria-labelledby="tour-name"
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current && !dialog.current?.matches(':hover')) dialog.current?.close()
      }}
    >
      <div className="row">
        <strong id="tour-name">A visit with Buddie</strong>
        <button id="close" aria-label="Close tour" onClick={() => dialog.current?.close()}>
          <X />
        </button>
      </div>
      <div className="sample">
        <Chat key={frame} step={steps[frame]} />
      </div>
      <h3>{steps[frame][0]}</h3>
      <p>{steps[frame][1]}</p>
      <div className="controls">
        {!last && (
          <button aria-label={paused ? 'Play tour' : 'Pause tour'} onClick={() => setPaused(!paused)}>
            {paused ? <Play /> : <Pause />}
          </button>
        )}
        <div>
          {frame + 1} / {steps.length}
        </div>
        <button className="btn primary" onClick={() => setFrame((frame + 1) % steps.length)}>
          {last ? 'Replay' : 'Next'}
        </button>
      </div>
    </dialog>
  )
}
export function SkyHome() {
  const [tour, setTour] = useState(false)
  const [sector, setSector] = useState(0)
  const [step, setStep] = useState(0)
  const [lang, setLang] = useState(0)
  const robot = useRef<HTMLDivElement>(null)
  function select(i: number) {
    setSector(i)
    setStep(0)
  }
  const industry = industries[sector]
  return (
    <div className="sky">
      <section
        className="hero"
        onPointerMove={(e) => {
          if (
            e.pointerType === 'mouse' &&
            !matchMedia('(prefers-reduced-motion:reduce)').matches &&
            robot.current
          )
            robot.current.style.translate = `${(e.clientX / innerWidth - 0.5) * 20}px ${(e.clientY / innerHeight - 0.5) * 14}px`
        }}
      >
        <div className="wrap stage">
          <div className="intro">
            <div className="badge">
              <Droplets aria-hidden="true" /> LeadBuddie RO
            </div>
            <h1>
              You take care of water.
              <em>We take care of your business.</em>
            </h1>
            <p>
              Manage your RO and water treatment business in one place, from customer enquiries and
              installations to engineer jobs, billing and AMC renewals.
            </p>
            <ul className="hero-benefits" role="list">
              <li>
                <Check aria-hidden="true" /> Stay on top of service dates
              </li>
              <li>
                <Check aria-hidden="true" /> Follow up on AMC renewals
              </li>
              <li>
                <Check aria-hidden="true" /> Assign and track engineer jobs
              </li>
              <li>
                <Check aria-hidden="true" /> Send pre-filled WhatsApp reminders
              </li>
            </ul>
            <div className="buttons">
              <a className="btn primary" href="https://app.leadbuddie.com">
                Start Free Trial <ArrowRight />
              </a>
              <Link className="btn light" href="/demo">
                Book a Free Demo
              </Link>
            </div>
            <div className="perks">
              <Check /> 1 month free
              <Check /> No credit card required
            </div>
            <p className="hero-audience">
              Built for RO dealers, water purifier service centres and water treatment businesses.
            </p>
          </div>
          <div className="art" aria-hidden="true">
            <svg className="trails" viewBox="0 0 600 540" fill="none">
              <path
                d="M95 108C-50 221 62 462 352 488S664 160 482 108C392 80 297 47 194 75"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="4 9"
              />
            </svg>
            <div className="hoverer" ref={robot}>
              <Image
                src="/images/sky/buddie.png"
                alt=""
                width={1000}
                height={1000}
                priority
                sizes="(max-width:740px) 80vw, 35vw"
              />
            </div>
            <div className="notice lead">
              <b>
                <Droplets />
              </b>
              Filter change due
            </div>
            <div className="notice follow">
              <b>
                <svg viewBox="0 0 24 24">
                  <path
                    fill="none"
                    stroke="white"
                    strokeWidth="1.9"
                    d="M3.6 16.5A9.5 9.5 0 1 1 7.4 20.4L2 22Z"
                  />
                  <path
                    fill="white"
                    d="M8 6.8q-2 1.8-.8 4.1c1.4 3 4.2 5.5 7.1 6 1.3.3 3.2-.8 3.1-2.2q.1-.5-.5-.7l-2.5-1.2q-.4-.1-.7.4l-.9 1q-.2.2-.6 0-2.1-1-3-3-.2-.3.2-.6l.7-.9q.3-.3 0-.8L9.2 7q-.2-.6-1.2-.2"
                  />
                </svg>
              </b>
              AMC reminder
            </div>
            <div className="notice booking">
              <b>
                <CalendarCheck />
              </b>
              Visit assigned
            </div>
            <span className="spark s1"></span>
            <span className="spark s2"></span>
            <span className="spark s3"></span>
            <span className="spark s4"></span>
          </div>
        </div>
      </section>
      <section className="wrap industries" id="industries">
        <h2>Built for your industry</h2>
        <div className="grid" id="cards">
          {industries.map(({ name, sub, slug }, i) => (
            <a key={slug} className="card" href="#workflow" onClick={() => select(i)}>
              <span className="object" />
              <div>
                <h3>{name}</h3>
                <small>{sub}</small>
              </div>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </section>
      <section className="wrap block" id="workflow">
        <div className="center">
          <span className="label">How it works</span>
          <h2>
            From hello to <em>job done.</em>
          </h2>
          <div className="tabs" id="sectors">
            {industries.map(({ name }, i) => (
              <button key={name} aria-pressed={sector === i} onClick={() => select(i)}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="split example">
          <div id="steps">
            {industry.steps.map(([title, body], i) => (
              <button key={title} aria-pressed={step === i} onClick={() => setStep(i)}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </button>
            ))}
          </div>
          <div id="sample" className="sample" aria-live="polite">
            <Chat key={sector + '-' + step} step={industry.steps[step]} />
          </div>
        </div>
        <div className="workflow-links center">
          <Link id="explore" className="link" href={'/' + industry.slug}>
            Explore LeadBuddie for {industry.name.toLowerCase()} <ArrowUpRight />
          </Link>
          <button className="link" onClick={() => setTour(true)}>
            <Play /> See the RO walkthrough
          </button>
        </div>
      </section>
      <section className="tint" id="voice">
        <div className="wrap split block">
          <div>
            <span className="label">Buddie Voice</span>
            <h2>
              Customers talk.
              <br />
              <em>Buddie listens.</em>
            </h2>
            <p>
              A customer sends a WhatsApp voice note. Buddie picks out the details your team needs and can
              reply in the same language.
            </p>
            <div id="languages" className="tabs">
              {languages.map(([label, code], i) => (
                <button key={code} lang={code} aria-pressed={lang === i} onClick={() => setLang(i)}>
                  {label}
                </button>
              ))}
            </div>
            <Link className="link" href="/whatsapp-voice-ai">
              Explore Buddie Voice <ArrowUpRight />
            </Link>
          </div>
          <div className="voice-card">
            <div className="row">
              <Mic />
              Voice note transcript
            </div>
            <p id="transcript" aria-live="polite" lang={languages[lang][1]}>
              “{languages[lang][2]}”
            </p>
            <div className="row">
              <Logo />
              Service request
            </div>
            <dl>
              <dt>Issue</dt>
              <dd>AC isn’t cooling</dd>
              <dt>Area</dt>
              <dd>Anna Nagar</dd>
              <dt>Preferred time</dt>
              <dd>Tomorrow morning</dd>
            </dl>
          </div>
        </div>
      </section>
      <section className="wrap block center" id="pricing">
        <span className="label">Pricing</span>
        <h2>
          Choose the plan that <em>fits your shop.</em>
        </h2>
        <p>Mini starts at ₹499 a month, with no free trial. Other RO plans have a 30-day trial.</p>
        <div className="grid" id="plans">
          {plans.map(([name, price, line, ...features]) => (
            <article key={name} data-plan={name.toLowerCase()}>
              <h3>
                {name}
                {name === 'Growth' && <small>Most popular</small>}
              </h3>
              <p>{line}</p>
              <div className="price">
                <strong>₹{price}</strong> / month
              </div>
              <ul>
                {features.map((feature) => (
                  <li key={feature}>
                    <Check />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href={name === 'Mini' ? MINI_SIGNUP_URL : 'https://app.leadbuddie.com'} className={name === 'Growth' ? 'btn primary' : 'btn light'}>
                {name === 'Mini' ? 'Get Mini' : 'Start free'} <ArrowRight />
              </a>
            </article>
          ))}
        </div>
        <Link className="link" href="/pricing">
          Compare all features and limits <ArrowUpRight />
        </Link>
      </section>
      <section id="faq" className="wrap block split">
        <div>
          <span className="label">FAQs</span>
          <h2>Good to know.</h2>
          <a className="link" href="https://wa.me/918870733673">
            Talk to the team <ArrowUpRight />
          </a>
        </div>
        <div id="questions">
          {HOMEPAGE_FAQ.map(({ question, answer }) => (
            <details key={question}>
              <summary>
                {question}
                <Plus />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="closing center">
        <Image src="/images/sky/buddie.png" alt="" width={170} height={170} />
        <h2>Put Buddie to work.</h2>
        <div className="buttons">
          <a className="btn primary" href="https://app.leadbuddie.com">
            Get started free <ArrowRight />
          </a>
          <Link className="btn light" href="/contact">
            Contact sales
          </Link>
        </div>
      </section>
      {tour && <Tour close={() => setTour(false)} />}
    </div>
  )
}
