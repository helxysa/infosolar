import { NextRequest, NextResponse } from 'next/server'
import type { Order } from '@/lib/orders'
import { upsertOrderServer, filterOrdersByEmail } from '@/lib/orders-server'

export const runtime = 'nodejs'

/** Cliente: GET ?email=... | Admin (cookie): lista completa via rota /api/admin/orders */
export async function GET(request: NextRequest) {
  const email = request.nextUrl.searchParams.get('email')
  if (!email?.trim()) {
    return NextResponse.json({ error: 'Informe o e-mail (?email=)' }, { status: 400 })
  }
  const orders = filterOrdersByEmail(email)
  return NextResponse.json(orders)
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Order
    if (!body?.id || !body?.orderNumber || !body?.customer?.email) {
      return NextResponse.json({ error: 'Pedido inválido' }, { status: 400 })
    }
    upsertOrderServer(body)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Erro ao salvar pedido' }, { status: 500 })
  }
}
