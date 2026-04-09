'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboard, LogOut, Package } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <header className="bg-gradient-to-b from-[var(--color-brand-blue)] to-[var(--color-brand-blue-dark)] text-white border-b border-black/10">
        <div className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo />
            <div>
              <p className="text-xs text-[var(--color-brand-tagline)]">InforSolar</p>
              <p className="font-bold text-lg" style={{ fontFamily: 'var(--font-display)' }}>
                Painel administrativo
              </p>
            </div>
          </div>
          <nav className="flex items-center gap-2">
            <Link
              href="/admin"
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                pathname === '/admin'
                  ? 'bg-white/15 text-white'
                  : 'text-white/85 hover:bg-white/10'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Pedidos
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-white/85 hover:bg-white/10"
            >
              <Package className="w-4 h-4" />
              Ver loja
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-white/85 hover:bg-white/10"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </nav>
        </div>
      </header>
      <div className="container mx-auto px-4 py-8">{children}</div>
    </div>
  )
}
