'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Lock } from 'lucide-react'

const DEMO_ADMIN_PASSWORD = 'infor-solar-admin'

function LoginForm() {
  const [password, setPassword] = useState(DEMO_ADMIN_PASSWORD)
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const from = searchParams.get('from') || '/admin'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    setLoading(true)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (res.ok) {
        router.push(from)
        router.refresh()
      } else {
        const data = await res.json().catch(() => ({}))
        setErr((data as { error?: string }).error || 'Senha incorreta')
      }
    } catch {
      setErr('Erro de conexão')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)] p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl border border-[var(--border)] shadow-[0_4px_24px_rgba(0,0,0,0.08)] max-w-sm w-full"
      >
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 rounded-xl bg-[var(--color-brand-blue)]/10 flex items-center justify-center">
            <Lock className="w-7 h-7 text-[var(--color-brand-blue)]" />
          </div>
        </div>
        <h1
          className="text-xl font-bold text-[var(--color-secondary)] text-center mb-1"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Administração
        </h1>
        <p className="text-sm text-[var(--color-muted)] text-center mb-6">InforSolar — acesso restrito</p>
        <p className="text-xs text-[var(--color-muted)] text-center mb-4 bg-[var(--color-bg)] rounded-lg px-3 py-2">
          Apenas demonstração visual: senha já vem preenchida — clique em <strong className="text-[var(--color-text)]">Entrar</strong>.
        </p>
        <label className="block text-sm font-medium text-[var(--color-text)] mb-2">Senha</label>
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          placeholder="••••••••"
        />
        {err && <p className="text-red-600 text-sm mb-4">{err}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] disabled:opacity-60 text-white py-3 rounded-lg font-semibold transition-colors"
        >
          {loading ? 'Entrando…' : 'Entrar'}
        </button>
        <Link href="/" className="block text-center text-sm text-[var(--color-muted)] mt-6 hover:text-[var(--color-secondary)]">
          Voltar ao site
        </Link>
      </form>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-24 flex justify-center text-[var(--color-muted)]">Carregando…</div>}>
      <LoginForm />
    </Suspense>
  )
}
