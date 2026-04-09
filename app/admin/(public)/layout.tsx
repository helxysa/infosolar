import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Login | Administração InforSolar',
  robots: 'noindex, nofollow',
}

export default function AdminPublicLayout({ children }: { children: ReactNode }) {
  return children
}
