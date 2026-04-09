'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Loader2 } from 'lucide-react'
import {
  orderStatusLabel,
  paymentMethodLabel,
  type Order,
  type OrderStatusId,
} from '@/lib/orders'
import { formatPrice } from '@/lib/products'

const STATUS_OPTIONS: OrderStatusId[] = [
  'aguardando_pagamento',
  'pagamento_confirmado',
  'em_separacao',
  'enviado',
  'entregue',
  'cancelado',
]

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export default function AdminPedidoDetalhePage() {
  const params = useParams()
  const router = useRouter()
  const id = typeof params.id === 'string' ? params.id : ''
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState<OrderStatusId | ''>('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch(`/api/admin/orders/${id}`, { credentials: 'include' })
        if (!res.ok) throw new Error()
        const data = (await res.json()) as Order
        if (!cancelled) {
          setOrder(data)
          setStatus(data.status)
        }
      } catch {
        if (!cancelled) setOrder(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [id])

  async function saveStatus() {
    if (!order || !status || status === order.status) return
    setSaving(true)
    try {
      const res = await fetch(`/api/admin/orders/${id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (res.ok) {
        const updated = (await res.json()) as Order
        setOrder(updated)
        setStatus(updated.status)
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20 text-[var(--color-muted)]">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="text-center py-16">
        <p className="text-[var(--color-muted)] mb-4">Pedido não encontrado.</p>
        <Link href="/admin" className="text-[var(--color-primary)] font-medium">
          Voltar à lista
        </Link>
      </div>
    )
  }

  const addr = order.shippingAddress
  const pay = order.payment

  return (
    <div>
      <button
        type="button"
        onClick={() => router.push('/admin')}
        className="inline-flex items-center gap-2 text-[var(--color-muted)] hover:text-[var(--color-primary)] mb-6 text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        Todos os pedidos
      </button>

      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-secondary)]" style={{ fontFamily: 'var(--font-display)' }}>
            {order.orderNumber}
          </h1>
          <p className="text-sm text-[var(--color-muted)] mt-1">{formatDate(order.createdAt)}</p>
        </div>
        <div className="flex flex-wrap items-end gap-3 bg-white p-4 rounded-xl border border-[var(--border)]">
          <div>
            <label className="block text-xs font-medium text-[var(--color-muted)] mb-1">Alterar status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as OrderStatusId)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm min-w-[200px] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {orderStatusLabel[s]}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={saveStatus}
            disabled={saving || status === order.status}
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-semibold"
          >
            {saving ? 'Salvando…' : 'Salvar status'}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-xl border border-[var(--border)] p-6">
          <h2 className="font-bold text-[var(--color-secondary)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Cliente
          </h2>
          <dl className="space-y-2 text-sm">
            <div><dt className="text-[var(--color-muted)] inline">Nome: </dt><dd className="inline">{order.customer.name}</dd></div>
            <div><dt className="text-[var(--color-muted)] inline">E-mail: </dt><dd className="inline break-all">{order.customer.email}</dd></div>
            <div><dt className="text-[var(--color-muted)] inline">Telefone: </dt><dd className="inline">{order.customer.phone}</dd></div>
            <div><dt className="text-[var(--color-muted)] inline">CPF: </dt><dd className="inline">{order.customer.cpf}</dd></div>
          </dl>
        </section>

        <section className="bg-white rounded-xl border border-[var(--border)] p-6">
          <h2 className="font-bold text-[var(--color-secondary)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Entrega
          </h2>
          <p className="text-sm text-[var(--color-text)]">
            {addr.street}, {addr.number}
            {addr.complement ? ` — ${addr.complement}` : ''}
            <br />
            {addr.neighborhood} — {addr.city}/{addr.state} · CEP {addr.cep}
          </p>
          <p className="text-sm text-[var(--color-muted)] mt-2">
            {order.shipping.type} · {order.shipping.estimatedDays}
          </p>
        </section>

        <section className="bg-white rounded-xl border border-[var(--border)] p-6">
          <h2 className="font-bold text-[var(--color-secondary)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Pagamento
          </h2>
          <p className="text-sm">{paymentMethodLabel[pay.method]}</p>
          {pay.cardLast4 && (
            <p className="text-sm text-[var(--color-muted)] mt-1">
              Final **** {pay.cardLast4}
              {pay.installments ? ` · ${pay.installments}x` : ''}
            </p>
          )}
        </section>

        <section className="bg-white rounded-xl border border-[var(--border)] p-6">
          <h2 className="font-bold text-[var(--color-secondary)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Valores
          </h2>
          <dl className="space-y-1 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(order.pricing.subtotal)}</dd></div>
            {order.pricing.discount > 0 && (
              <div className="flex justify-between text-[var(--color-accent)]">
                <dt>Desconto</dt><dd>-{formatPrice(order.pricing.discount)}</dd></div>
            )}
            {order.pricing.pixDiscount > 0 && (
              <div className="flex justify-between text-[var(--color-accent)]">
                <dt>PIX</dt><dd>-{formatPrice(order.pricing.pixDiscount)}</dd></div>
            )}
            <div className="flex justify-between"><dt>Frete</dt><dd>{order.pricing.shipping === 0 ? 'Grátis' : formatPrice(order.pricing.shipping)}</dd></div>
            <div className="flex justify-between font-bold pt-2 border-t mt-2 text-[var(--color-primary)]">
              <dt>Total</dt><dd>{formatPrice(order.pricing.total)}</dd></div>
          </dl>
        </section>
      </div>

      <section className="bg-white rounded-xl border border-[var(--border)] p-6 mt-6">
        <h2 className="font-bold text-[var(--color-secondary)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
          Itens
        </h2>
        <ul className="divide-y divide-gray-100">
          {order.items.map((item) => (
            <li key={item.productId} className="py-4 flex gap-4">
              <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div>
                <p className="font-medium text-[var(--color-secondary)]">{item.name}</p>
                <p className="text-xs text-[var(--color-muted)]">{item.brand} · {item.power}</p>
                <p className="text-sm mt-1">
                  {item.quantity} × {formatPrice(item.unitPrice)} = <strong>{formatPrice(item.unitPrice * item.quantity)}</strong>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white rounded-xl border border-[var(--border)] p-6 mt-6">
        <h2 className="font-bold text-[var(--color-secondary)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
          Linha do tempo
        </h2>
        <ol className="space-y-3">
          {order.timeline.map((ev) => (
            <li key={ev.id} className="text-sm border-l-2 border-[var(--color-accent)]/50 pl-4">
              <p className="font-medium text-[var(--color-text)]">{ev.title}</p>
              {ev.description && <p className="text-[var(--color-muted)] text-xs">{ev.description}</p>}
              <p className="text-xs text-[var(--color-muted)] mt-0.5">{formatDate(ev.at)}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
