'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState, useRef } from 'react'
import {
  ArrowUpRight,
  Bot,
  AudioLines,
  Blocks,
  ChevronDown,
  Menu,
  X,
  Plane,
  Droplets,
  ShoppingBag,
  Video,
  BookOpen,
  Calculator,
  MessagesSquare,
  Sparkles,
  Library,
  CalendarCheck,
} from 'lucide-react'
import { useDemoModal } from '@/components/providers/DemoModalProvider'

const menus = {
  Product: [
    ['Product overview', '/product', Blocks],
    ['Meet Buddie', '/ai-employee', Bot],
    ['Buddie Voice', '/whatsapp-voice-ai', AudioLines],
    ['All features', '/features', Sparkles],
  ],
  Industries: [
    ['Water treatment', '/ro', Droplets],
    ['Travel agencies', '/travel-agencies', Plane],
    ['Retail businesses', '/retail-businesses', ShoppingBag],
  ],
  Resources: [
    ['Resource centre', '/resources', Library],
    ['Video guides', '/demo', Video],
    ['AMC calculator', '/amc-revenue-calculator', Calculator],
    ['Blog', '/blog', BookOpen],
    ['Contact us', '/contact', MessagesSquare],
  ],
} as const

export function Navbar() {
  const [expanded, expand] = useState(false)
  const [scrolled, scroll] = useState(false)
  const header = useRef<HTMLElement>(null)
  const demo = useDemoModal()
  function close() {
    expand(false)
    header.current?.querySelectorAll('details').forEach((d) => (d.open = false))
  }
  useEffect(() => {
    const update = () => scroll(window.scrollY > 20)
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) close()
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('scroll', update)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', key)
    }
  }, [])
  function menu(name: keyof typeof menus) {
    return (
      <details name="navigation">
        <summary>
          {name}
          <ChevronDown />
        </summary>
        <div className="menu">
          {menus[name].map(([label, href, Icon]) => (
            <Link key={href} href={href} data-video-guide={href === '/demo' ? 'true' : undefined}>
              <Icon />
              {label}
            </Link>
          ))}
          {name === 'Resources' && (
            <button
              onClick={() => {
                close()
                demo.open()
              }}
            >
              <CalendarCheck />
              Book demo
            </button>
          )}
        </div>
      </details>
    )
  }
  return (
    <div className="sky">
      <header
        ref={header}
        className={[expanded ? 'expanded' : '', scrolled ? 'scrolled' : ''].join(' ')}
        onClick={(e) => {
          if ((e.target as Element).closest('a')) close()
        }}
      >
        <div className="wrap bar">
          <Link className="brand" href="/">
            <Image src="/images/logo.png" priority width={42} height={42} alt="" />
            LeadBuddie
          </Link>
          <nav id="nav" aria-label="Main">
            {menu('Product')}
            {menu('Industries')}
            <Link href="/how-it-works">How it works</Link>
            <Link href="/pricing">Pricing</Link>
            {menu('Resources')}
            <a className="mobile" href="https://app.leadbuddie.com">
              Log in
            </a>
          </nav>
          <div className="actions">
            <a className="login" href="https://app.leadbuddie.com">
              Log in
            </a>
            <a className="btn primary" href="https://app.leadbuddie.com">
              Get started <ArrowUpRight />
            </a>
            <button
              id="hamburger"
              className="mobile"
              aria-controls="nav"
              aria-label="Toggle navigation"
              aria-expanded={expanded}
              onClick={() => (expanded ? close() : expand(true))}
            >
              {expanded ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
    </div>
  )
}
