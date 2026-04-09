'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Headphones, Package, ShoppingBag } from 'lucide-react'
import { CUSTOMER_EMAIL_KEY } from '@/lib/orders-api'

export default function ContaHomePage() {
  const [email, setEmail] = useState<string | null>(null)

  useEffect(() => {
    setEmail(
      typeof window !== 'undefined'
        ? sessionStorage.getItem(CUSTOMER_EMAIL_KEY)
        : null,
    )
  }, [])

  const firstName = email?.split('@')[0]?.replace(/\./g, ' ') ?? ''

  return (
    <div className="space-y-8">
      <div>
        <h1
          className="text-2xl md:text-3xl font-bold text-[var(--color-secondary)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {firstName ? `Olá, ${firstName}` : 'Bem-vindo à sua conta'}
        </h1>
        <p className="text-sm text-[var(--color-muted)] mt-2 max-w-xl">
          Aqui você acompanha pedidos e encontra atalhos para a loja e o suporte —
          como um cliente faria ao entrar no perfil após a compra.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Link
          href="/conta/pedidos"
          className="group flex flex-col bg-white rounded-xl border border-[var(--border)] p-5 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:border-[var(--color-secondary)]/35 hover:shadow-md transition-all"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="w-11 h-11 rounded-lg bg-[var(--color-secondary)]/10 flex items-center justify-center text-[var(--color-secondary)]">
              <Package className="w-5 h-5" />
            </div>
            <ArrowRight className="w-5 h-5 text-[var(--color-muted)] group-hover:text-[var(--color-secondary)] transition-colors shrink-0" />
          </div>
          <h2
            className="text-lg font-bold text-[var(--color-secondary)] mt-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Meus pedidos
          </h2>
          <p className="text-sm text-[var(--color-muted)] mt-1">
            Status, entrega e detalhes das suas compras
          </p>
        </Link>

        <Link
          href="/produtos"
          className="group flex flex-col bg-white rounded-xl border border-[var(--border)] p-5 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:border-[var(--color-primary)]/35 hover:shadow-md transition-all"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="w-11 h-11 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <ArrowRight className="w-5 h-5 text-[var(--color-muted)] group-hover:text-[var(--color-primary)] transition-colors shrink-0" />
          </div>
          <h2
            className="text-lg font-bold text-[var(--color-secondary)] mt-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Continuar comprando
          </h2>
          <p className="text-sm text-[var(--color-muted)] mt-1">
            Kits, inversores e acessórios para seu projeto
          </p>
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-[var(--border)] p-5 md:p-6 shadow-sm">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-lg bg-[var(--color-accent)]/15 flex items-center justify-center text-[var(--color-accent)] shrink-0">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h3
              className="font-semibold text-[var(--color-secondary)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Precisa de ajuda?
            </h3>
            <p className="text-sm text-[var(--color-muted)] mt-1">
              Fale com a gente pelo WhatsApp ou veja as perguntas frequentes na
              página inicial.
            </p>
            <Link
              href="/#contato"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-primary)] mt-3 hover:underline"
            >
              Ir para contato
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
