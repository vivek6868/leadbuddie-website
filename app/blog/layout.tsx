import { hindiFont } from '@/lib/fonts/devanagari'

/** Exposes Noto Sans Devanagari for Hindi posts and Hindi titles on the index. */
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <div className={hindiFont.variable}>{children}</div>
}
