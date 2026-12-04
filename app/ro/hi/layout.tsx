import { hindiFont } from '@/lib/fonts/devanagari'

export default function HindiRoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="hi" className={`${hindiFont.className} ${hindiFont.variable} [&_.font-heading]:[font-family:inherit]`}>
      {children}
    </div>
  )
}
