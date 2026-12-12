import assert from 'node:assert/strict'
import test from 'node:test'
import { anchorLabel, classifyAppCta, classifyTrackedCta, ctaLocation, pagePath } from './cta.ts'

test('app trial links are signup clicks', () => {
  assert.equal(classifyAppCta('https://app.leadbuddie.com', 'Get Started'), 'signup_click')
  assert.equal(classifyAppCta('https://app.leadbuddie.com/', 'Start your trial'), 'signup_click')
  assert.equal(classifyAppCta('https://APP.leadbuddie.com/signup', 'Start free 30-day trial'), 'signup_click')
  assert.equal(classifyAppCta('https://www.app.leadbuddie.com', 'Get Started'), 'signup_click')
})

test('login urls and labels are login clicks', () => {
  assert.equal(classifyAppCta('https://app.leadbuddie.com/login', 'Continue'), 'login_click')
  assert.equal(classifyAppCta('https://app.leadbuddie.com/auth/sign-in', 'Continue'), 'login_click')
  assert.equal(classifyAppCta('https://app.leadbuddie.com/log-in/', 'Open'), 'login_click')
  assert.equal(classifyAppCta('https://app.leadbuddie.com/?screen=login', 'Open the app'), 'login_click')
  assert.equal(classifyAppCta('https://app.leadbuddie.com/#sign-in', 'Open'), 'login_click')
  assert.equal(classifyAppCta('https://app.leadbuddie.com', 'Log in'), 'login_click')
  assert.equal(classifyAppCta('https://app.leadbuddie.com', 'Sign in →'), 'login_click')
})

test('the url decides when it is explicitly login; data-cta can override it', () => {
  assert.equal(classifyAppCta('https://app.leadbuddie.com/login', 'Start your trial'), 'login_click')
  assert.equal(classifyAppCta('https://app.leadbuddie.com/login', 'Log in', 'signup'), 'signup_click')
  assert.equal(classifyAppCta('https://app.leadbuddie.com', 'Get Started', 'login'), 'login_click')
  assert.equal(classifyAppCta('https://app.leadbuddie.com/login-help', 'Help'), 'signup_click')
})

test('a marked WhatsApp link is a whatsapp click; an unmarked one is not', () => {
  assert.equal(
    classifyTrackedCta('https://wa.me/918870733673?text=AMC%20customers%3A%2080', 'Send my recovery plan', 'whatsapp'),
    'whatsapp_click',
  )
  assert.equal(classifyTrackedCta('https://wa.me/918870733673', 'Chat on WhatsApp', 'WhatsApp'), 'whatsapp_click')
  assert.equal(classifyTrackedCta('https://wa.me/918870733673', 'Chat on WhatsApp'), null)
  assert.equal(classifyTrackedCta('https://app.leadbuddie.com', 'Start on LeadBuddie'), 'signup_click')
  assert.equal(classifyTrackedCta('https://app.leadbuddie.com', 'Start on LeadBuddie', 'signup'), 'signup_click')
})

test('other hosts and assets are ignored', () => {
  assert.equal(classifyAppCta('https://leadbuddie.com/pricing', 'Pricing'), null)
  assert.equal(classifyAppCta('https://evil.example/?next=https://app.leadbuddie.com', 'Get Started'), null)
  assert.equal(classifyAppCta('https://wa.me/919999999999', 'WhatsApp'), null)
  assert.equal(classifyAppCta('https://app.leadbuddie.com/widget.js', 'Widget'), null)
  assert.equal(classifyAppCta('not a url', 'Get Started'), null)
})

test('page path is the pathname only', () => {
  assert.equal(pagePath('/pricing'), '/pricing')
  assert.equal(pagePath(''), '/')
  assert.equal(pagePath('ro'), '/ro')
})

test('location prefers an explicit token, then landmarks and the hero', () => {
  const navbar = tree('a', {}, [text('Get Started')])
  mount(el('nav'), navbar)
  assert.equal(ctaLocation(navbar), 'navbar')

  const menu = tree('a', {}, [text('Get Started')])
  mount(el('div', { id: 'mobile-navigation' }), menu)
  assert.equal(ctaLocation(menu), 'mobile_nav')

  const footerLink = tree('a', {}, [text('Start your 30-day trial')])
  mount(el('footer'), footerLink)
  assert.equal(ctaLocation(footerLink), 'footer')

  const heroLink = tree('a', {}, [text('Start your trial')])
  const hero = el('section', {}, [el('h1', {}, [text('Every customer looked after')]), heroLink])
  const later = el('section', {}, [el('h2', {}, [text('See what Buddie would do')])])
  mount(el('main'), hero, later)
  assert.equal(ctaLocation(heroLink), 'hero')

  const laterLink = tree('a', {}, [text('Start your trial')])
  later.children.push(laterLink)
  laterLink.parent = later
  assert.equal(ctaLocation(laterLink), 'see-what-buddie-would-do')

  const marked = tree('a', { 'data-cta-location': 'Pricing table' }, [text('Start')])
  mount(el('main'), el('section', { id: 'pricing' }, [marked]))
  assert.equal(ctaLocation(marked), 'pricing-table')
})

test('anchor label uses the visible text', () => {
  assert.equal(anchorLabel({ textContent: '  Log   in  ', getAttribute: () => null }), 'Log in')
  assert.equal(
    anchorLabel({
      textContent: '',
      getAttribute: (name) => (name === 'aria-label' ? 'Sign in' : null),
    }),
    'Sign in',
  )
})

type FakeNode = HTMLElement & {
  children: FakeNode[]
  parent: FakeNode | null
  tag: string
  attrs: Record<string, string>
}

function text(value: string): FakeNode {
  return el('#text', { text: value })
}

function tree(tag: string, attrs: Record<string, string>, children: FakeNode[]): FakeNode {
  return el(tag, attrs, children)
}

function el(tag: string, attrs: Record<string, string> = {}, children: FakeNode[] = []): FakeNode {
  const node = {
    tag,
    id: attrs.id || '',
    attrs,
    children,
    parent: null,
    textContent: '',
    getAttribute(name: string) {
      return attrs[name] ?? null
    },
    closest(selector: string) {
      let current: FakeNode | null = node
      while (current) {
        if (matches(current, selector)) return current
        current = current.parent
      }
      return null
    },
    querySelector(selector: string) {
      const walk = (nodes: FakeNode[]): FakeNode | null => {
        for (const child of nodes) {
          if (matches(child, selector)) return child
          const found = walk(child.children)
          if (found) return found
        }
        return null
      }
      return walk(node.children)
    },
    contains(other: FakeNode) {
      if (other === node) return true
      return node.children.some((child) => child === other || child.contains(other))
    },
  } as unknown as FakeNode
  for (const child of children) child.parent = node
  refreshText(node)
  return node
}

function mount(parent: FakeNode, ...children: FakeNode[]) {
  parent.children.push(...children)
  for (const child of children) child.parent = parent
  refreshText(parent)
}

function refreshText(node: FakeNode) {
  const own = node.attrs?.text || ''
  node.textContent = [own, ...node.children.map((child) => child.textContent || '')].join(' ').trim()
  if (node.parent) refreshText(node.parent)
}

function matches(node: FakeNode, selector: string): boolean {
  return selector.split(',').some((part) => matchesOne(node, part.trim()))
}

function matchesOne(node: FakeNode, selector: string): boolean {
  if (!selector || node.tag === '#text') return false
  if (selector.startsWith('#')) return node.id === selector.slice(1)
  const attr = selector.match(/^\[([a-z0-9_-]+)\]$/i)
  if (attr) return node.getAttribute(attr[1]) != null
  return node.tag === selector
}

import { attributedUrl, cleanTouch } from './signup-touch.ts'

test('website links carry campaign and original referral without dropping the Mini plan or fragment', () => {
  const url = new URL(attributedUrl('https://app.leadbuddie.com/signup?plan=wt_mini&src=pricing_mini#pay','/pricing','hero',
    { src: 'partner', ref: 'r', utm_source: 'visit', referrer_host: 'example.org', token: 'secret' }))
  assert.equal(url.hash, '#pay')
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    plan: 'wt_mini', src: 'partner', ref: 'r', utm_source: 'visit', referrer_host: 'example.org',
  })
})
test('CTA defaults, explicit links, non-app targets and sanitisation', () => {
  const app = 'https://app.leadbuddie.com/'
  assert.equal(attributedUrl(app,'/','hero',{}),app+'?src=hero')
  assert.equal(attributedUrl(app,'/pricing','mini',{}),app+'?src=pricing_mini')
  assert.equal(attributedUrl(app+'?src=fixed','/','hero',{}),app+'?src=fixed')
  for (const url of ['https://app.leadbuddie.com.example.com/',app+'widget.js','https://wa.me/']) {
    assert.equal(attributedUrl(url,'/','hero',{}),url)
  }
  assert.deepEqual(cleanTouch({src:'a'.repeat(100),code:'secret',utm_content:'<>',referrer_host:'https://example.com/private'}),{src:'a'.repeat(64)})
})
