import { Noto_Sans_Tamil } from 'next/font/google'

/** One loader, same options as the Tamil RO page. A second call breaks the build. */
export const tamilFont = Noto_Sans_Tamil({
  subsets: ['tamil', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})
