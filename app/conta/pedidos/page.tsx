'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight, Package, Truck } from 'lucide-react'
import { loadOrders, orderStatusLabel, type Order } from '@/lib/orders'
import { fetchOrdersByEmail, CUSTOMER_EMAIL_KEY } from '@/lib/orders-api'
import { formatPrice } from '@/lib/products'
import { DEMO_CUSTOMER_EMAIL } from '@/lib/conta-demo'

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

function statusBadgeClass(status: Order['status']) {
  switch (status) {
    case 'entregue':
      return 'bg-emerald-100 text-emerald-800'
    case 'enviado':
    case 'em_separacao':
      return 'bg-sky-100 text-sky-900'
    case 'aguardando_pagamento':
      return 'bg-amber-100 text-amber-900'
    case 'cancelado':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-[var(--color-secondary)]/10 text-[var(--color-secondary)]'
  }
}

function mergeById(server: Order[], local: Order[]): Order[] {
  const map = new Map<string, Order>()
  for (const o of local) map.set(o.id, o)
  for (const o of server) map.set(o.id, o)
  return Array.from(map.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
}

export default function ContaPedidosPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [mounted, setMounted] = useState(false)
  const [email, setEmail] = useState('')
  const [emailInput, setEmailInput] = useState(DEMO_CUSTOMER_EMAIL)
  const [loading, setLoading] = useState(false)
  const [loadErr, setLoadErr] = useState('')

  const load = useCallback(async (userEmail: string) => {
    setLoading(true)
    setLoadErr('')
    const e = userEmail.trim().toLowerCase()
    try {
      const server = await fetchOrdersByEmail(userEmail)
      const local = loadOrders().filter((o) => o.customer.email.toLowerCase() === e)
      setOrders(mergeById(server, local))
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(CUSTOMER_EMAIL_KEY, userEmail.trim())
      }
      setEmail(userEmail.trim())
    } catch {
      setLoadErr(
        'Não foi possível buscar no servidor. Mostrando pedidos apenas deste aparelho.',
      )
      const local = loadOrders().filter((o) => o.customer.email.toLowerCase() === e)
      setOrders(local)
      setEmail(userEmail.trim())
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    setMounted(true)
    const saved =
      typeof window !== 'undefined'
        ? sessionStorage.getItem(CUSTOMER_EMAIL_KEY)
        : null
    if (saved) {
      setEmailInput(saved)
      load(saved)
    } else {
      setEmailInput(DEMO_CUSTOMER_EMAIL)
      load(DEMO_CUSTOMER_EMAIL)
    }
  }, [load])

  function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!emailInput.trim() || !emailInput.includes('@')) return
    load(emailInput.trim())
  }

  return (
    <div className="space-y-6">
      <div>
        <h1
          className="text-2xl md:text-3xl font-bold text-[var(--color-secondary)]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Meus pedidos
        </h1>
        <p className="text-sm text-[var(--color-muted)] mt-1 max-w-2xl">
          Acompanhe status, entrega e detalhes das suas compras. Use o mesmo
          e-mail informado no checkout.
        </p>
      </div>

      {mounted && (
        <div className="bg-white rounded-xl border border-[var(--border)] p-4 md:p-5 shadow-sm">
          <p className="text-sm text-[var(--color-text)] mb-3">
            <span className="text-[var(--color-muted)]">Demonstração visual:</span>{' '}
            o e-mail de exemplo já vem preenchido (pedidos fictícios). Você pode
            clicar em <strong className="text-[var(--color-text)]">Buscar pedidos</strong>{' '}
            para atualizar ou trocar o e-mail.
          </p>
          <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="seu@email.com"
              className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-[var(--color-text)]"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-[var(--color-secondary)] hover:opacity-95 text-white px-6 py-2.5 rounded-lg font-semibold text-sm disabled:opacity-60"
            >
              {loading ? 'Buscando…' : 'Buscar pedidos'}
            </button>
          </form>
          {email && (
            <p className="text-xs text-[var(--color-muted)] mt-2">
              Exibindo pedidos para:{' '}
              <span className="font-medium text-[var(--color-text)]">{email}</span>
            </p>
          )}
          {loadErr && <p className="text-xs text-amber-700 mt-2">{loadErr}</p>}
        </div>
      )}

      {!mounted || (loading && orders.length === 0) ? (
        <div className="bg-white rounded-xl p-12 text-center text-[var(--color-muted)] shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
          Carregando…
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-xl p-10 md:p-14 text-center shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-[var(--border)]">
          <Truck className="w-14 h-14 mx-auto text-[var(--color-muted)] mb-4 opacity-60" />
          <h2
            className="text-lg font-semibold text-[var(--color-secondary)] mb-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Nenhum pedido encontrado
          </h2>
          <p className="text-[var(--color-muted)] max-w-md mx-auto mb-6 text-sm">
            Informe o e-mail usado na compra no campo acima ou finalize uma compra
            na loja.
          </p>
          <Link
            href="/produtos"
            className="inline-flex items-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Ver produtos
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/conta/pedidos/${order.id}`}
              className="block bg-white rounded-xl border border-[var(--border)] shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-md hover:border-[var(--color-secondary)]/30 transition-all group"
            >
              <div className="p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span
                      className="font-bold text-[var(--color-secondary)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {order.orderNumber}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${statusBadgeClass(order.status)}`}
                    >
                      {orderStatusLabel[order.status]}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--color-muted)]">
                    {formatDate(order.createdAt)}
                  </p>
                  <p className="text-sm text-[var(--color-text)] mt-2 line-clamp-1">
                    {order.items.map((i) => `${i.quantity}x ${i.name}`).join(' · ')}
                  </p>
                </div>
                <div className="flex items-center justify-between md:justify-end gap-6 shrink-0 border-t md:border-t-0 border-gray-100 pt-4 md:pt-0">
                  <div className="text-right">
                    <p className="text-xs text-[var(--color-muted)]">Total</p>
                    <p
                      className="text-lg font-bold text-[var(--color-primary)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {formatPrice(order.pricing.total)}
                    </p>
                  </div>
                  <div className="flex -space-x-2">
                    {order.items.slice(0, 3).map((item, idx) => (
                      <div
                        key={`${order.id}-${idx}`}
                        className="relative w-10 h-10 rounded-lg overflow-hidden ring-2 ring-white bg-gray-100"
                      >
                        <Image src={item.image} alt="" fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                  <ChevronRight className="w-5 h-5 text-[var(--color-muted)] group-hover:text-[var(--color-secondary)] transition-colors hidden md:block" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
