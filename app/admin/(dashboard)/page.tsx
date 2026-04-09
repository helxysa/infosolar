'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { formatPrice } from '@/lib/products'
import { orderStatusLabel, type Order } from '@/lib/orders'

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export default function AdminPedidosPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch('/api/admin/orders', { credentials: 'include' })
        if (!res.ok) throw new Error('Falha ao carregar')
        const data = await res.json()
        if (!cancelled) setOrders(data)
      } catch {
        if (!cancelled) setErr('Não foi possível carregar os pedidos.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const totalVendas = orders.reduce((s, o) => s + o.pricing.total, 0)

  return (
    <div>
      <h1 className="text-2xl font-bold text-[var(--color-secondary)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
        Pedidos
      </h1>
      <p className="text-[var(--color-muted)] text-sm mb-8">
        Visualize e atualize o status de todas as compras registradas no servidor.
      </p>

      {!loading && !err && (
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-[var(--border)] p-5 shadow-sm">
            <p className="text-sm text-[var(--color-muted)]">Total de pedidos</p>
            <p className="text-2xl font-bold text-[var(--color-secondary)]">{orders.length}</p>
          </div>
          <div className="bg-white rounded-xl border border-[var(--border)] p-5 shadow-sm">
            <p className="text-sm text-[var(--color-muted)]">Volume (soma dos totais)</p>
            <p className="text-2xl font-bold text-[var(--color-primary)]">{formatPrice(totalVendas)}</p>
          </div>
          <div className="bg-white rounded-xl border border-[var(--border)] p-5 shadow-sm">
            <p className="text-sm text-[var(--color-muted)]">Arquivo de dados</p>
            <p className="text-sm font-medium text-[var(--color-text)]">data/orders.json</p>
          </div>
        </div>
      )}

      {loading && (
        <div className="bg-white rounded-xl border p-12 text-center text-[var(--color-muted)]">Carregando…</div>
      )}
      {err && <div className="bg-red-50 text-red-800 rounded-xl p-4 mb-6">{err}</div>}

      {!loading && !err && orders.length === 0 && (
        <div className="bg-white rounded-xl border border-[var(--border)] p-12 text-center text-[var(--color-muted)]">
          Nenhum pedido no servidor ainda. Finalize uma compra na loja para aparecer aqui.
        </div>
      )}

      {!loading && orders.length > 0 && (
        <div className="bg-white rounded-xl border border-[var(--border)] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/80">
                  <th className="text-left p-4 font-semibold text-[var(--color-secondary)]">Pedido</th>
                  <th className="text-left p-4 font-semibold text-[var(--color-secondary)]">Cliente</th>
                  <th className="text-left p-4 font-semibold text-[var(--color-secondary)]">Data</th>
                  <th className="text-left p-4 font-semibold text-[var(--color-secondary)]">Status</th>
                  <th className="text-right p-4 font-semibold text-[var(--color-secondary)]">Total</th>
                  <th className="p-4" />
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="p-4 font-mono font-medium text-[var(--color-text)]">{o.orderNumber}</td>
                    <td className="p-4">
                      <div className="font-medium text-[var(--color-text)]">{o.customer.name}</div>
                      <div className="text-xs text-[var(--color-muted)]">{o.customer.email}</div>
                    </td>
                    <td className="p-4 text-[var(--color-muted)] whitespace-nowrap">{formatDate(o.createdAt)}</td>
                    <td className="p-4">
                      <span className="inline-block text-xs font-semibold px-2 py-1 rounded-full bg-[var(--color-secondary)]/10 text-[var(--color-secondary)]">
                        {orderStatusLabel[o.status]}
                      </span>
                    </td>
                    <td className="p-4 text-right font-semibold text-[var(--color-primary)] whitespace-nowrap">
                      {formatPrice(o.pricing.total)}
                    </td>
                    <td className="p-4 text-right">
                      <Link
                        href={`/admin/pedidos/${o.id}`}
                        className="text-[var(--color-primary)] font-medium hover:underline"
                      >
                        Gerenciar
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
