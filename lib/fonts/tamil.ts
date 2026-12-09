import localFont from 'next/font/local'

/** One family, named `notoTamil`. Latin is outside its range, so it falls through to Inter. */
const notoTamil = localFont({
  src: [
    { path: './tamil/tamil-tamil.woff2', weight: '400', style: 'normal' },
    { path: './tamil/tamil-tamil.woff2', weight: '500', style: 'normal' },
    { path: './tamil/tamil-tamil.woff2', weight: '600', style: 'normal' },
    { path: './tamil/tamil-tamil.woff2', weight: '700', style: 'normal' },
    { path: './tamil/tamil-tamil.woff2', weight: '800', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-tamil',
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-stretch', value: '100%' },
    { prop: 'unicode-range', value: 'U+0964-0965, U+0B82-0BFA, U+200C-200D, U+20B9, U+25CC' },
  ],
})

export const tamilFont = notoTamil
