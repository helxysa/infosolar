import { NextRequest, NextResponse } from 'next/server'
import { getOrderByIdServer, patchOrderStatusServer } from '@/lib/orders-server'
import type { OrderStatusId } from '@/lib/orders'

export const runtime = 'nodejs'

const COOKIE = 'infor_admin'

function isAdmin(request: NextRequest) {
  return request.cookies.get(COOKIE)?.value === '1'
}

const ALLOWED: OrderStatusId[] = [
  'aguardando_pagamento',
  'pagamento_confirmado',
  'em_separacao',
  'enviado',
  'entregue',
  'cancelado',
]

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }
  const { id } = await context.params
  const order = getOrderByIdServer(id)
  if (!order) {
    return NextResponse.json({ error: 'Pedido não encontrado' }, { status: 404 })
  }
  return NextResponse.json(order)
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }
  const { id } = await context.params
  try {
    const body = (await request.json()) as { status?: OrderStatusId }
    const status = body.status
    if (!status || !ALLOWED.includes(status)) {
      return NextResponse.json({ error: 'Status inválido' }, { status: 400 })
    }
    const updated = patchOrderStatusServer(id, status)
    if (!updated) {
      return NextResponse.json({ error: 'Pedido não encontrado' }, { status: 404 })
    }
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: 'Erro ao atualizar' }, { status: 500 })
  }
}
