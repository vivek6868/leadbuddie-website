import { Noto_Sans_Devanagari } from 'next/font/google'

/** One loader. A second next/font call for this family breaks the Turbopack build. */
export const hindiFont = Noto_Sans_Devanagari({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-hindi',
})
