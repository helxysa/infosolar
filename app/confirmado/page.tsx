'use client'

import { Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { CheckCircle2, Package } from 'lucide-react'

function ConfirmadoContent() {
  const searchParams = useSearchParams()
  const numero = searchParams.get('numero') ?? '—'

  return (
    <div className="min-h-screen pt-20 bg-[var(--color-bg)]">
      <div className="container mx-auto px-4 py-16 max-w-lg text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--color-primary)]/10 mb-6">
          <CheckCircle2 className="w-10 h-10 text-[var(--color-primary)]" />
        </div>
        <h1
          className="text-2xl md:text-3xl font-bold text-[var(--color-secondary)] mb-2"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Pedido confirmado
        </h1>
        <p className="text-[var(--color-muted)] mb-8">
          Obrigado pela sua compra. Enviamos os detalhes para o seu e-mail.
        </p>
        <div className="bg-white rounded-xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08)] mb-8 text-left">
          <p className="text-sm text-[var(--color-muted)] mb-1">Número do pedido</p>
          <p className="text-xl font-bold text-[var(--color-secondary)] tracking-wide">{numero}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/conta/pedidos"
            className="inline-flex items-center justify-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            <Package className="w-5 h-5" />
            Ver meus pedidos
          </Link>
          <Link
            href="/produtos"
            className="inline-flex items-center justify-center border border-[var(--color-secondary)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary)]/5 px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Continuar comprando
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function ConfirmadoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-24 flex items-center justify-center bg-[var(--color-bg)] text-[var(--color-muted)]">
          Carregando…
        </div>
      }
    >
      <ConfirmadoContent />
    </Suspense>
  )
}
