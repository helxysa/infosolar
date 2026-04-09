import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Meus pedidos | InforSolar',
  description: 'Acompanhe seus pedidos, status e detalhes da compra.',
}

export default function PainelLayout({ children }: { children: ReactNode }) {
  return children
}
