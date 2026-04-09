'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, LayoutDashboard, Package } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CUSTOMER_EMAIL_KEY } from '@/lib/orders-api'

const nav = [
  { href: '/conta', label: 'Visão geral', icon: LayoutDashboard },
  { href: '/conta/pedidos', label: 'Meus pedidos', icon: Package },
]

export function AccountShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [email, setEmail] = useState<string | null>(null)

  useEffect(() => {
    setEmail(
      typeof window !== 'undefined'
        ? sessionStorage.getItem(CUSTOMER_EMAIL_KEY)
        : null,
    )
  }, [])

  const breadcrumbTail =
    pathname === '/conta/pedidos'
      ? 'Meus pedidos'
      : pathname.startsWith('/conta/pedidos/')
        ? 'Detalhe do pedido'
        : null

  return (
    <div className="min-h-screen bg-[var(--color-bg)] pt-20 pb-12">
      <div className="container mx-auto px-4 py-6 lg:py-8">
        <nav
          aria-label="Navegação estrutural"
          className="text-sm text-[var(--color-muted)] mb-6 flex flex-wrap items-center gap-1.5"
        >
          <Link href="/" className="hover:text-[var(--color-primary)]">
            Início
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-50 shrink-0" aria-hidden />
          <Link
            href="/conta"
            className={cn(
              !breadcrumbTail && pathname === '/conta'
                ? 'text-[var(--color-text)] font-medium'
                : 'hover:text-[var(--color-primary)]',
            )}
          >
            Minha conta
          </Link>
          {breadcrumbTail && (
            <>
              <ChevronRight
                className="w-3.5 h-3.5 opacity-50 shrink-0"
                aria-hidden
              />
              <span className="text-[var(--color-text)] font-medium">
                {breadcrumbTail}
              </span>
            </>
          )}
        </nav>

        <div className="lg:hidden -mx-1 px-1 flex gap-2 overflow-x-auto pb-3 mb-2">
          {nav.map((item) => {
            const Icon = item.icon
            const active =
              pathname === item.href ||
              (item.href !== '/conta' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap border transition-colors',
                  active
                    ? 'border-[var(--color-secondary)] bg-[var(--color-secondary)]/10 text-[var(--color-secondary)]'
                    : 'border-[var(--border)] bg-white text-[var(--color-text)] hover:bg-gray-50',
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            )
          })}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="hidden lg:block lg:w-60 shrink-0">
            <div className="bg-white rounded-xl border border-[var(--border)] p-4 shadow-sm sticky top-24">
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
                <div className="w-12 h-12 rounded-full bg-[var(--color-brand-blue)]/12 flex items-center justify-center text-[var(--color-brand-blue)] font-bold text-lg">
                  {(email?.[0] ?? '?').toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[var(--color-muted)]">Sua conta</p>
                  <p className="text-sm font-medium text-[var(--color-text)] truncate">
                    {email || 'Demonstração'}
                  </p>
                </div>
              </div>
              <ul className="space-y-1">
                {nav.map((item) => {
                  const Icon = item.icon
                  const active =
                    pathname === item.href ||
                    (item.href !== '/conta' && pathname.startsWith(item.href))
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          'flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                          active
                            ? 'bg-[var(--color-secondary)]/10 text-[var(--color-secondary)]'
                            : 'text-[var(--color-text)] hover:bg-gray-50',
                        )}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          </aside>

          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  )
}
