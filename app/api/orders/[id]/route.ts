import { NextRequest, NextResponse } from 'next/server'
import { getOrderByIdServer } from '@/lib/orders-server'

export const runtime = 'nodejs'

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params
  const email = request.nextUrl.searchParams.get('email')
  const order = getOrderByIdServer(id)
  if (!order) {
    return NextResponse.json({ error: 'Pedido não encontrado' }, { status: 404 })
  }
  if (!email?.trim()) {
    return NextResponse.json({ error: 'Informe o e-mail' }, { status: 400 })
  }
  if (order.customer.email.toLowerCase() !== email.trim().toLowerCase()) {
    return NextResponse.json({ error: 'Acesso negado' }, { status: 403 })
  }
  return NextResponse.json(order)
}
