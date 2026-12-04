import { Noto_Sans_Devanagari } from 'next/font/google'

/** One loader, same options as the Hindi RO page. A second call breaks the build. */
export const hindiFont = Noto_Sans_Devanagari({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})
