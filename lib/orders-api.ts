import type { Order } from '@/lib/orders'

export async function syncOrderToServer(order: Order): Promise<boolean> {
  try {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    })
    return res.ok
  } catch {
    return false
  }
}

export async function fetchOrdersByEmail(email: string): Promise<Order[]> {
  const res = await fetch(`/api/orders?email=${encodeURIComponent(email)}`)
  if (!res.ok) return []
  return res.json()
}

export async function fetchOrderForCustomer(id: string, email: string): Promise<Order | null> {
  const res = await fetch(`/api/orders/${id}?email=${encodeURIComponent(email)}`)
  if (!res.ok) return null
  return res.json()
}

export const CUSTOMER_EMAIL_KEY = 'infor-customer-email'
