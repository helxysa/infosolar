'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import {
  ArrowLeft,
  Building2,
  CreditCard,
  MapPin,
  Package,
  Phone,
  QrCode,
  FileText,
  User,
  Clock,
  Hash,
} from 'lucide-react'
import {
  getOrderById,
  orderStatusLabel,
  paymentMethodLabel,
  type Order,
} from '@/lib/orders'
import { fetchOrderForCustomer, CUSTOMER_EMAIL_KEY } from '@/lib/orders-api'
import { formatPrice } from '@/lib/products'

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

export default function ContaPedidoDetalhePage() {
  const params = useParams()
  const id = typeof params.id === 'string' ? params.id : ''
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function run() {
      if (!id) {
        setLoading(false)
        return
      }
      const email =
        typeof window !== 'undefined'
          ? sessionStorage.getItem(CUSTOMER_EMAIL_KEY)
          : null
      if (email) {
        const remote = await fetchOrderForCustomer(id, email)
        if (!cancelled && remote) {
          setOrder(remote)
          setLoading(false)
          return
        }
      }
      if (!cancelled) {
        setOrder(getOrderById(id) ?? null)
        setLoading(false)
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, [id])

  if (loading) {
    return (
      <div className="py-16 flex flex-col items-center justify-center text-[var(--color-muted)]">
        Carregando…
      </div>
    )
  }

  if (!order) {
    return (
      <div className="py-12 flex flex-col items-center justify-center px-4 text-center">
        <Package className="w-12 h-12 text-[var(--color-muted)] mb-4" />
        <p className="text-[var(--color-muted)] mb-6 max-w-sm">
          Pedido não encontrado. Use o mesmo e-mail da compra em &quot;Meus
          pedidos&quot; ou abra o link neste aparelho onde finalizou o pedido.
        </p>
        <Link
          href="/conta/pedidos"
          className="text-[var(--color-primary)] font-semibold hover:underline"
        >
          Voltar para meus pedidos
        </Link>
      </div>
    )
  }

  const pay = order.payment
  const addr = order.shippingAddress

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-[var(--color-brand-blue)] to-[var(--color-brand-blue-dark)] text-white rounded-xl p-5 md:p-6 shadow-md border border-black/10">
        <Link
          href="/conta/pedidos"
          className="inline-flex items-center gap-2 text-white/85 hover:text-white text-sm mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar aos pedidos
        </Link>
        <div className="flex flex-wrap items-center gap-3 gap-y-2">
          <h1
            className="text-xl md:text-2xl font-bold"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Pedido {order.orderNumber}
          </h1>
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusBadgeClass(order.status)}`}
          >
            {orderStatusLabel[order.status]}
          </span>
        </div>
        <p className="text-[var(--color-brand-tagline)] text-sm mt-0.5">
          Realizado em {formatDate(order.createdAt)}
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-xl border border-[var(--border)] shadow-[0_4px_24px_rgba(0,0,0,0.06)] p-6">
            <h2
              className="text-lg font-bold text-[var(--color-secondary)] mb-4 flex items-center gap-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <Clock className="w-5 h-5 text-[var(--color-primary)]" />
              Andamento
            </h2>
            <ol className="relative border-l-2 border-[var(--color-accent)]/40 ml-3 space-y-6 pl-6">
              {order.timeline.map((ev) => (
                <li key={ev.id} className="relative">
                  <span className="absolute -left-[1.4rem] top-1 w-3 h-3 rounded-full bg-[var(--color-accent)] ring-4 ring-white" />
                  <p className="font-semibold text-[var(--color-text)]">{ev.title}</p>
                  {ev.description && (
                    <p className="text-sm text-[var(--color-muted)] mt-0.5">
                      {ev.description}
                    </p>
                  )}
                  <p className="text-xs text-[var(--color-muted)] mt-1">
                    {formatDate(ev.at)}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="bg-white rounded-xl border border-[var(--border)] shadow-[0_4px_24px_rgba(0,0,0,0.06)] overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2
                className="text-lg font-bold text-[var(--color-secondary)] flex items-center gap-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <Package className="w-5 h-5 text-[var(--color-primary)]" />
                Itens do pedido
              </h2>
            </div>
            <ul className="divide-y divide-gray-100">
              {order.items.map((item) => (
                <li key={item.productId} className="p-4 md:p-6 flex gap-4">
                  <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[var(--color-secondary)]">{item.name}</p>
                    <p className="text-sm text-[var(--color-muted)]">
                      {item.brand} · {item.power}
                    </p>
                    <p className="text-xs text-[var(--color-muted)] capitalize mt-1">
                      Categoria: {item.category}
                    </p>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm">
                      <span className="text-[var(--color-muted)]">
                        Qtd:{' '}
                        <strong className="text-[var(--color-text)]">{item.quantity}</strong>
                      </span>
                      <span className="text-[var(--color-muted)]">
                        Unit.:{' '}
                        <strong className="text-[var(--color-text)]">
                          {formatPrice(item.unitPrice)}
                        </strong>
                      </span>
                      <span className="text-[var(--color-primary)] font-bold">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-xl border border-[var(--border)] shadow-[0_4px_24px_rgba(0,0,0,0.06)] p-6">
            <h2
              className="text-lg font-bold text-[var(--color-secondary)] mb-4 flex items-center gap-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <MapPin className="w-5 h-5 text-[var(--color-primary)]" />
              Entrega
            </h2>
            <div className="grid lg:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide mb-2">
                  Endereço
                </p>
                <p className="text-[var(--color-text)]">
                  {addr.street}, {addr.number}
                  {addr.complement ? ` — ${addr.complement}` : ''}
                  <br />
                  {addr.neighborhood} — {addr.city}/{addr.state}
                  <br />
                  CEP {addr.cep}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wide mb-2">
                  Frete
                </p>
                <p className="text-[var(--color-text)]">{order.shipping.type}</p>
                <p className="text-sm text-[var(--color-muted)] mt-1">
                  Prazo estimado: {order.shipping.estimatedDays}
                </p>
                <p className="text-sm mt-2">
                  Valor:{' '}
                  {order.shipping.price === 0 ? (
                    <span className="text-[var(--color-accent)] font-semibold">Grátis</span>
                  ) : (
                    <span className="font-semibold">{formatPrice(order.shipping.price)}</span>
                  )}
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-white rounded-xl border border-[var(--border)] shadow-[0_4px_24px_rgba(0,0,0,0.06)] p-6">
            <h2
              className="text-lg font-bold text-[var(--color-secondary)] mb-4 flex items-center gap-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <User className="w-5 h-5 text-[var(--color-primary)]" />
              Cliente
            </h2>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <span className="text-[var(--color-muted)] shrink-0">Nome</span>
                <span className="text-[var(--color-text)]">{order.customer.name}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-muted)] shrink-0">E-mail</span>
                <span className="text-[var(--color-text)] break-all">
                  {order.customer.email}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[var(--color-muted)] shrink-0 mt-0.5" />
                <span className="text-[var(--color-text)]">{order.customer.phone}</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-muted)] shrink-0">CPF</span>
                <span className="text-[var(--color-text)]">{order.customer.cpf}</span>
              </li>
              {order.customer.isPJ && (
                <>
                  <li className="flex gap-2">
                    <Building2 className="w-4 h-4 text-[var(--color-muted)] shrink-0" />
                    <span className="text-[var(--color-text)]">
                      {order.customer.razaoSocial}
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[var(--color-muted)] shrink-0">CNPJ</span>
                    <span className="text-[var(--color-text)]">{order.customer.cnpj}</span>
                  </li>
                </>
              )}
            </ul>
          </section>

          <section className="bg-white rounded-xl border border-[var(--border)] shadow-[0_4px_24px_rgba(0,0,0,0.06)] p-6">
            <h2
              className="text-lg font-bold text-[var(--color-secondary)] mb-4 flex items-center gap-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <CreditCard className="w-5 h-5 text-[var(--color-primary)]" />
              Pagamento
            </h2>
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-2">
                {pay.method === 'pix' && <QrCode className="w-4 h-4 text-[var(--color-muted)]" />}
                {pay.method === 'boleto' && <FileText className="w-4 h-4 text-[var(--color-muted)]" />}
                {pay.method === 'credit' && <CreditCard className="w-4 h-4 text-[var(--color-muted)]" />}
                {pay.method === 'financing' && <Building2 className="w-4 h-4 text-[var(--color-muted)]" />}
                <span className="text-[var(--color-text)]">{paymentMethodLabel[pay.method]}</span>
              </p>
              {pay.method === 'credit' && pay.cardLast4 && (
                <p className="text-[var(--color-muted)]">
                  {pay.cardBrand} final{' '}
                  <span className="font-mono text-[var(--color-text)]">**** {pay.cardLast4}</span>
                  {pay.installments ? ` · ${pay.installments}x` : ''}
                </p>
              )}
              {pay.method === 'pix' &&
                pay.pixDiscountApplied != null &&
                pay.pixDiscountApplied > 0 && (
                  <p className="text-[var(--color-accent)] text-xs">
                    Desconto PIX aplicado: {formatPrice(pay.pixDiscountApplied)}
                  </p>
                )}
            </div>
          </section>

          <section className="bg-white rounded-xl border border-[var(--border)] shadow-[0_4px_24px_rgba(0,0,0,0.06)] p-6">
            <h2
              className="text-lg font-bold text-[var(--color-secondary)] mb-4 flex items-center gap-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <Hash className="w-5 h-5 text-[var(--color-primary)]" />
              Resumo financeiro
            </h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between text-[var(--color-muted)]">
                <dt>Subtotal</dt>
                <dd className="text-[var(--color-text)]">{formatPrice(order.pricing.subtotal)}</dd>
              </div>
              {order.pricing.discount > 0 && (
                <div className="flex justify-between text-[var(--color-accent)]">
                  <dt>
                    Desconto{' '}
                    {order.pricing.couponCode ? `(${order.pricing.couponCode})` : ''}
                  </dt>
                  <dd>-{formatPrice(order.pricing.discount)}</dd>
                </div>
              )}
              {order.pricing.pixDiscount > 0 && (
                <div className="flex justify-between text-[var(--color-accent)]">
                  <dt>Desconto PIX</dt>
                  <dd>-{formatPrice(order.pricing.pixDiscount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-[var(--color-muted)]">
                <dt>Frete</dt>
                <dd className="text-[var(--color-text)]">
                  {order.pricing.shipping === 0 ? 'Grátis' : formatPrice(order.pricing.shipping)}
                </dd>
              </div>
              <div className="flex justify-between pt-3 border-t border-gray-100 text-base font-bold">
                <dt className="text-[var(--color-secondary)]">Total</dt>
                <dd
                  className="text-[var(--color-primary)]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {formatPrice(order.pricing.total)}
                </dd>
              </div>
            </dl>
          </section>

          <p className="text-xs text-[var(--color-muted)] text-center px-2">
            ID interno: <span className="font-mono">{order.id}</span>
          </p>
        </div>
      </div>
    </div>
  )
}
