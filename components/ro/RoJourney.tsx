'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  CalendarCheck, CheckCircle2, Droplet, HardHat, IndianRupee, MessageCircle,
  Pause, Play, RefreshCw, Star, UserPlus,
} from 'lucide-react'
import styles from './RoJourney.module.css'

const journey = [
  ['Enquiry', MessageCircle, 'Priya · WhatsApp', 'Can you install an RO?', 'New enquiry', 'Saved in your inbox'],
  ['Customer', UserPlus, 'Customer details', 'Priya · Adyar, Chennai', 'Customer saved', 'One record for every visit'],
  ['Installation', Droplet, 'Installation request', 'RO + UV purifier', 'Order confirmed', 'Ready to schedule'],
  ['Visit', CalendarCheck, 'Priya · WhatsApp', 'Tomorrow at 10 works!', 'Visit booked', 'Tuesday, 10 AM'],
  ['Engineer', HardHat, 'Assigned to Arun', 'Job card received', 'Engineer arrived', '10:02 AM · Adyar'],
  ['Payment', IndianRupee, 'GST invoice · #104', 'Installation complete', 'Payment recorded', '₹8,500 paid by UPI'],
  ['AMC renewal', RefreshCw, '11 months later', 'Priya’s AMC is due soon', 'Renewal reminder', 'Sent via Scale Autopilot'],
  ['Feedback', Star, 'Priya · WhatsApp', '“Great service, thanks!”', 'Customer feedback', '★★★★★   5 / 5'],
] as const

export function RoJourney({ children }: { children: ReactNode }) {
  const container = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(false)
  const [fallback, setFallback] = useState(false)
  const [label, Icon, source, message, status, result] = journey[index]

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setPlaying(!motion.matches)
    syncMotion()
    motion.addEventListener('change', syncMotion)
    let inView = true
    const syncVisibility = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      syncVisibility()
    })
    if (container.current) observer.observe(container.current)
    document.addEventListener('visibilitychange', syncVisibility)
    return () => {
      motion.removeEventListener('change', syncMotion)
      document.removeEventListener('visibilitychange', syncVisibility)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!playing || !visible) return
    const timer = window.setInterval(() => setIndex(i => (i + 1) % journey.length), 3000)
    return () => window.clearInterval(timer)
  }, [playing, visible])

  return (
    <section ref={container} className={styles.hero} aria-label="LeadBuddie RO service software">
      {children}
      <div className={styles.scene} aria-live={playing ? 'off' : 'polite'}>
        <Image src={fallback ? '/images/ro/engineer-using-app.webp' : '/images/ro/ro-service-journey.webp'}
          alt="RO service engineer with a water purifier at a customer’s home"
          width={1120} height={1120} unoptimized preload onError={() => setFallback(true)} />
        <div key={index} className={styles.card}>
          <Icon aria-hidden="true" />
          <div><small>{source}</small>{message}</div>
        </div>
        <div key={'result-' + index} className={styles.result}>
          <CheckCircle2 aria-hidden="true" />
          <div><small>{status}</small>{result}</div>
        </div>
      </div>
      <div className={styles.panel}>
        <div className={styles.bar}>
          <strong>Example · Priya’s RO order</strong>
          <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause walkthrough' : 'Play walkthrough'}>
            {index + 1} / {journey.length}
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
        </div>
        <ol className={styles.steps}>
          {journey.map(([name, Symbol], i) => (
            <li key={name} className={i <= index ? styles.reached : undefined}>
              <button type="button" aria-current={index === i ? 'step' : undefined} aria-label={name}
                onClick={() => { setIndex(i); setPlaying(false) }}>
                <Symbol aria-hidden="true" />
                <span>{name}</span>
              </button>
            </li>
          ))}
        </ol>
        <strong className={styles.mobile}>{label}</strong>
      </div>
    </section>
  )
}
