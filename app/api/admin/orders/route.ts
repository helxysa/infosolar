import { NextRequest, NextResponse } from 'next/server'
import { readOrdersServer } from '@/lib/orders-server'

export const runtime = 'nodejs'

const COOKIE = 'infor_admin'

function isAdmin(request: NextRequest) {
  return request.cookies.get(COOKIE)?.value === '1'
}

export async function GET(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
  }
  const orders = readOrdersServer()
  return NextResponse.json(orders)
}
