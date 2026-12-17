'use client'

import { usePathname } from 'next/navigation'

// The root layout is shared on soft navigation. Never retain the domestic
// checkout, app offers or chat shortcut on an invitation page.
export function OutsideUae({ children }: { children: React.ReactNode }) {
  return usePathname() === '/uae' ? null : children
}
