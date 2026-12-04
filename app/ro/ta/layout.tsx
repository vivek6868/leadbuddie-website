import { tamilFont } from '@/lib/fonts/tamil'

export default function TamilRoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="ta" className={`${tamilFont.className} [&_.font-heading]:[font-family:inherit]`}>
      {children}
    </div>
  )
}
