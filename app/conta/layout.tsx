import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { AccountShell } from '@/components/conta/account-shell'

export const metadata: Metadata = {
  title: 'Minha conta | InforSolar',
  description:
    'Área do cliente: visão geral, pedidos e acompanhamento de compras.',
}

export default function ContaLayout({ children }: { children: ReactNode }) {
  return <AccountShell>{children}</AccountShell>
}
