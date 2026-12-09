import localFont from 'next/font/local'

/** One family, named `notoDevanagari`. Latin is outside its range, so it falls through to Inter. */
const notoDevanagari = localFont({
  src: [
    { path: './devanagari/devanagari-devanagari.woff2', weight: '400', style: 'normal' },
    { path: './devanagari/devanagari-devanagari.woff2', weight: '500', style: 'normal' },
    { path: './devanagari/devanagari-devanagari.woff2', weight: '600', style: 'normal' },
    { path: './devanagari/devanagari-devanagari.woff2', weight: '700', style: 'normal' },
    { path: './devanagari/devanagari-devanagari.woff2', weight: '800', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-hindi',
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-stretch', value: '100%' },
    {
      prop: 'unicode-range',
      value:
        'U+0900-097F, U+1CD0-1CF4, U+1CF7-1CF9, U+200C-200D, U+20A8, U+20B9, U+20F0, U+25CC, U+A830-A839, U+A8E0-A8FF, U+11B00-11B0A',
    },
  ],
})

export const hindiFont = notoDevanagari
