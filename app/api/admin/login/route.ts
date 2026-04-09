import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

const COOKIE = 'infor_admin'

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { password?: string }
    const expected = process.env.ADMIN_PASSWORD || 'infor-solar-admin'
    if (!body.password || body.password !== expected) {
      return NextResponse.json({ error: 'Senha incorreta' }, { status: 401 })
    }
    const res = NextResponse.json({ ok: true })
    res.cookies.set(COOKIE, '1', {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 12,
      secure: process.env.NODE_ENV === 'production',
    })
    return res
  } catch {
    return NextResponse.json({ error: 'Erro' }, { status: 500 })
  }
}
