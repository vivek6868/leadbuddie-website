import type { Metadata } from 'next'
import { Bricolage_Grotesque, Inter, Noto_Sans_Devanagari, Noto_Sans_Tamil } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppFloatingButton } from '@/components/layout/WhatsAppFloatingButton'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { DemoModalProvider } from '@/components/providers/DemoModalProvider'
import { ScrollRevealClient } from '@/components/ui/ScrollRevealClient'
import { JsonLd } from '@/components/seo/JsonLd'
import { Analytics } from '@vercel/analytics/next'
import { CtaTracker } from '@/components/analytics/CtaTracker'
import { MetaPixel } from '@/components/analytics/MetaPixel'
import { SEO } from '@/lib/constants'
import { headers } from 'next/headers'
import { DocumentLang } from '@/components/seo/DocumentLang'
import { ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, MOBILE_APPLICATION_SCHEMA, OG_IMAGE, SITE_URL } from '@/lib/seo'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
})

const hindi = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['500', '600', '700'],
  variable: '--font-hindi',
  display: 'swap',
})

const tamil = Noto_Sans_Tamil({
  subsets: ['tamil'],
  weight: ['500', '600', '700'],
  variable: '--font-tamil',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SEO.title,
  description: SEO.description,
  keywords: SEO.keywords,
  authors: [{ name: 'Hutliv Technologies LLP' }],
  creator: 'Hutliv Technologies LLP',
  publisher: 'Hutliv Technologies LLP',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/favicon.ico', sizes: '16x16', type: 'image/x-icon' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    title: SEO.title,
    description: SEO.description,
    siteName: 'LeadBuddie',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO.title,
    description: SEO.description,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    // Facebook (Meta) Business domain verification — required to enable WhatsApp Business API
    // domain claims, Conversions API, ad attribution, etc. Next.js renders this server-side as
    // <meta name="facebook-domain-verification" content="..." /> inside <head> on every page.
    // Static SSR — Facebook's scraper will see it (the JS-injected path their docs warn about
    // would not have worked).
    other: {
      'facebook-domain-verification': 'fjj2o4b7g8hqpc6d3cgg3c93wkt2go',
    },
  },
}

function documentLang(pathname: string) {
  if (pathname === '/ro/ta' || pathname.startsWith('/ro/ta/')) return 'ta'
  if (pathname === '/ro/hi' || pathname.startsWith('/ro/hi/')) return 'hi'
  if (/^\/blog\/[^/]+-hindi$/.test(pathname)) return 'hi'
  if (/^\/blog\/[^/]+-tamil$/.test(pathname)) return 'ta'
  return 'en-IN'
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = (await headers()).get('x-pathname') ?? ''
  const lang = documentLang(pathname)
  return (
    <html lang={lang} className={`${bricolage.variable} ${inter.variable} ${hindi.variable} ${tamil.variable}`} suppressHydrationWarning>
      <head>
        {/* Google tag (gtag.js) - Analytics GA4 + Ads */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-YKTEHGXVMY"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-YKTEHGXVMY');
              gtag('config', 'AW-17930856536');
            `,
          }}
        />
        {/* Ads conversion for app links. Beacon when gtag is loaded so the click is not held.
            If the tag cannot beacon yet, follow the link after a short fallback (150ms, was 800ms).
            signup_click / login_click are sent by CtaTracker. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                var SEND_TO = 'AW-17930856536/wtseCNjOv_IbENjQjOZC';
                var NAV_FALLBACK_MS = 150;
                function appLink(target) {
                  if (!target || !target.closest) return null;
                  var a = target.closest('a[href*="app.leadbuddie.com"]');
                  if (!a || !a.href) return null;
                  try {
                    var host = new URL(a.href).hostname.toLowerCase().replace(/^www\\./, '');
                    if (host !== 'app.leadbuddie.com') return null;
                  } catch (err) {
                    return null;
                  }
                  return a;
                }
                function sendConversion(onDone) {
                  if (typeof gtag !== 'function') {
                    if (onDone) onDone();
                    return;
                  }
                  var params = {
                    send_to: SEND_TO,
                    value: 1.0,
                    currency: 'INR',
                    transaction_id: '',
                    transport_type: 'beacon'
                  };
                  if (onDone) {
                    params.event_callback = onDone;
                    params.event_timeout = NAV_FALLBACK_MS;
                  }
                  gtag('event', 'conversion', params);
                }
                function onPointer(e) {
                  var primary = e.type === 'click' && e.button === 0;
                  var middle = e.type === 'auxclick' && e.button === 1;
                  if (!primary && !middle) return;
                  var a = appLink(e.target);
                  if (!a) return;
                  var modified = !!(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);
                  var opensElsewhere = (!!a.target && a.target !== '_self') || a.hasAttribute('download');
                  var canBeacon = typeof navigator.sendBeacon === 'function' && !!window.google_tag_manager;
                  var intercept = primary && !modified && !opensElsewhere && !e.defaultPrevented && !canBeacon;
                  if (!intercept) {
                    sendConversion(null);
                    return;
                  }
                  e.preventDefault();
                  var done = false;
                  var go = function () {
                    if (done) return;
                    done = true;
                    window.location.href = a.href;
                  };
                  var timer = window.setTimeout(go, NAV_FALLBACK_MS);
                  sendConversion(function () {
                    window.clearTimeout(timer);
                    go();
                  });
                }
                document.addEventListener('click', onPointer, true);
                document.addEventListener('auxclick', onPointer, true);
              })();
            `,
          }}
        />
      </head>
      <body className="bg-bg-primary text-text-primary">
        <DocumentLang />
        <a href="#main-content" className="sr-only fixed left-4 top-4 z-[2147483647] rounded-lg bg-white px-4 py-2 font-semibold text-slate-950 shadow-lg focus:not-sr-only">Skip to content</a>
        <JsonLd data={[ORGANIZATION_SCHEMA, WEBSITE_SCHEMA, MOBILE_APPLICATION_SCHEMA]} />
        <MetaPixel />
        <Analytics />
        <CtaTracker />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <DemoModalProvider>
            <ScrollRevealClient />
            <Navbar />
            <main id="main-content" className="min-h-screen" tabIndex={-1}>
              {children}
            </main>
            <Footer />
            {/* Persistent "Chat on WhatsApp" bubble. Hides on pages that already end on a
                WhatsApp action. Renders once, follows the user across navigation. */}
            <WhatsAppFloatingButton />
          </DemoModalProvider>
        </ThemeProvider>
        {pathname !== '/amc-revenue-calculator' ? (
          <script
            src="https://app.leadbuddie.com/widget.js"
            data-lb-key="HutlivTech123nologies"
            data-lb-theme="light"
            async
          />
        ) : null}
      </body>
    </html>
  )
}
