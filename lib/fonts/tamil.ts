import localFont from 'next/font/local'

/** Self-hosted Noto Sans Tamil, weights 400–700. */
const tamil = localFont({
  src: './tamil/tamil-tamil.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  preload: true,
  variable: '--font-noto-tamil',
  declarations: [
    { prop: 'font-stretch', value: '100%' },
    { prop: 'unicode-range', value: 'U+0964-0965, U+0B82-0BFA, U+200C-200D, U+20B9, U+25CC' },
  ],
})

const latinExt = localFont({
  src: './tamil/tamil-latin-ext.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  preload: false,
  variable: '--font-noto-tamil-latin-ext',
  declarations: [
    { prop: 'font-stretch', value: '100%' },
    {
      prop: 'unicode-range',
      value:
        'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF',
    },
  ],
})

const latin = localFont({
  src: './tamil/tamil-latin.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  preload: true,
  variable: '--font-noto-tamil-latin',
  declarations: [
    { prop: 'font-stretch', value: '100%' },
    {
      prop: 'unicode-range',
      value:
        'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
})

const faces = `${tamil.variable} ${latinExt.variable} ${latin.variable}`

export const tamilFont = {
  variable: `${faces} font-tamil-set`,
  className: `${faces} font-tamil-family`,
}
