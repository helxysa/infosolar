import type { CartItem } from '@/contexts/cart-context'

export type PaymentMethodId = 'credit' | 'pix' | 'boleto' | 'financing'

export type OrderStatusId =
  | 'aguardando_pagamento'
  | 'pagamento_confirmado'
  | 'em_separacao'
  | 'enviado'
  | 'entregue'
  | 'cancelado'

export interface OrderTimelineEvent {
  id: string
  at: string
  title: string
  description?: string
}

export interface OrderLineItem {
  productId: string
  name: string
  brand: string
  image: string
  unitPrice: number
  quantity: number
  power: string
  category: string
}

export interface Order {
  id: string
  orderNumber: string
  createdAt: string
  updatedAt: string
  status: OrderStatusId
  customer: {
    name: string
    email: string
    phone: string
    cpf: string
    isPJ: boolean
    cnpj?: string
    razaoSocial?: string
  }
  shippingAddress: {
    cep: string
    street: string
    number: string
    complement: string
    neighborhood: string
    city: string
    state: string
  }
  shipping: {
    type: string
    price: number
    estimatedDays: string
  }
  payment: {
    method: PaymentMethodId
    installments?: number
    cardLast4?: string
    cardBrand?: string
    pixDiscountApplied?: number
  }
  items: OrderLineItem[]
  pricing: {
    subtotal: number
    discount: number
    couponCode: string | null
    shipping: number
    pixDiscount: number
    total: number
  }
  timeline: OrderTimelineEvent[]
}

const STORAGE_KEY = 'infor-solar-pedidos'

export function loadOrders(): Order[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Order[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveOrders(orders: Order[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders))
}

export function addOrder(order: Order) {
  const orders = loadOrders()
  orders.unshift(order)
  saveOrders(orders)
}

export function getOrderById(id: string): Order | undefined {
  return loadOrders().find((o) => o.id === id)
}

function orderStatusFromPayment(method: PaymentMethodId): OrderStatusId {
  if (method === 'pix' || method === 'boleto') return 'aguardando_pagamento'
  if (method === 'financing') return 'pagamento_confirmado'
  return 'pagamento_confirmado'
}

function buildTimeline(createdAt: string, method: PaymentMethodId): OrderTimelineEvent[] {
  const base: OrderTimelineEvent[] = [
    {
      id: 't1',
      at: createdAt,
      title: 'Pedido registrado',
      description: 'Recebemos seu pedido e enviamos a confirmação por e-mail.',
    },
  ]

  if (method === 'credit') {
    base.push({
      id: 't2',
      at: createdAt,
      title: 'Pagamento aprovado',
      description: 'Transação no cartão concluída com sucesso.',
    })
    base.push({
      id: 't3',
      at: createdAt,
      title: 'Em separação',
      description: 'Equipe está conferindo e embalando os itens.',
    })
  } else if (method === 'pix') {
    base.push({
      id: 't2',
      at: createdAt,
      title: 'Aguardando pagamento PIX',
      description: 'Finalize o pagamento em até 30 minutos após gerar o QR Code.',
    })
  } else if (method === 'boleto') {
    base.push({
      id: 't2',
      at: createdAt,
      title: 'Boleto disponível',
      description: 'Após a compensação (até 3 dias úteis), seguimos com o pedido.',
    })
  } else {
    base.push({
      id: 't2',
      at: createdAt,
      title: 'Análise de financiamento',
      description: 'Um consultor entrará em contato para as próximas etapas.',
    })
  }

  return base
}

function lineItemsFromCart(items: CartItem[]): OrderLineItem[] {
  return items.map((i) => ({
    productId: i.product.id,
    name: i.product.name,
    brand: i.product.brand,
    image: i.product.image,
    unitPrice: i.product.price,
    quantity: i.quantity,
    power: i.product.power,
    category: i.product.category,
  }))
}

function cardLast4(cardNumber: string): string | undefined {
  const d = cardNumber.replace(/\D/g, '')
  if (d.length < 4) return undefined
  return d.slice(-4)
}

export interface CreateOrderInput {
  items: CartItem[]
  personal: {
    name: string
    cpf: string
    email: string
    phone: string
    isPJ: boolean
    cnpj: string
    razaoSocial: string
  }
  address: {
    cep: string
    street: string
    neighborhood: string
    city: string
    state: string
    number: string
    complement: string
  }
  payment: {
    method: PaymentMethodId
    installments: number
    cardNumber: string
  }
  shipping: { type: string; price: number; days: string } | null
  couponCode: string | null
  discount: number
  subtotal: number
  pixDiscount: number
  total: number
}

export function createOrder(input: CreateOrderInput): Order {
  const id = `IS-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
  const orderNumber = `IS${Date.now().toString(36).toUpperCase()}`
  const now = new Date().toISOString()
  const method = input.payment.method

  const shippingPrice = input.shipping?.price ?? 0

  const order: Order = {
    id,
    orderNumber,
    createdAt: now,
    updatedAt: now,
    status: orderStatusFromPayment(method),
    customer: {
      name: input.personal.name,
      email: input.personal.email,
      phone: input.personal.phone,
      cpf: input.personal.cpf,
      isPJ: input.personal.isPJ,
      cnpj: input.personal.isPJ ? input.personal.cnpj : undefined,
      razaoSocial: input.personal.isPJ ? input.personal.razaoSocial : undefined,
    },
    shippingAddress: {
      cep: input.address.cep,
      street: input.address.street,
      number: input.address.number,
      complement: input.address.complement,
      neighborhood: input.address.neighborhood,
      city: input.address.city,
      state: input.address.state,
    },
    shipping: {
      type: input.shipping?.type ?? '—',
      price: shippingPrice,
      estimatedDays: input.shipping?.days ?? '—',
    },
    payment: {
      method,
      installments: method === 'credit' ? input.payment.installments : undefined,
      cardLast4: method === 'credit' ? cardLast4(input.payment.cardNumber) : undefined,
      cardBrand: method === 'credit' ? 'Cartão' : undefined,
      pixDiscountApplied: method === 'pix' ? input.pixDiscount : undefined,
    },
    items: lineItemsFromCart(input.items),
    pricing: {
      subtotal: input.subtotal,
      discount: input.discount,
      couponCode: input.couponCode,
      shipping: shippingPrice,
      pixDiscount: input.pixDiscount,
      total: input.total,
    },
    timeline: buildTimeline(now, method),
  }

  return order
}

export const orderStatusLabel: Record<OrderStatusId, string> = {
  aguardando_pagamento: 'Aguardando pagamento',
  pagamento_confirmado: 'Pagamento confirmado',
  em_separacao: 'Em separação',
  enviado: 'Enviado',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
}

export const paymentMethodLabel: Record<PaymentMethodId, string> = {
  credit: 'Cartão de crédito',
  pix: 'PIX',
  boleto: 'Boleto bancário',
  financing: 'Financiamento',
}
