import fs from 'fs'
import path from 'path'
import type { Order, OrderStatusId } from '@/lib/orders'
import { orderStatusLabel } from '@/lib/orders'

const DATA_DIR = path.join(process.cwd(), 'data')
const DATA_FILE = path.join(DATA_DIR, 'orders.json')

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]', 'utf-8')
  }
}

export function readOrdersServer(): Order[] {
  try {
    ensureDataFile()
    const raw = fs.readFileSync(DATA_FILE, 'utf-8')
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function writeOrdersServer(orders: Order[]) {
  ensureDataFile()
  fs.writeFileSync(DATA_FILE, JSON.stringify(orders, null, 2), 'utf-8')
}

export function upsertOrderServer(order: Order) {
  const orders = readOrdersServer()
  const idx = orders.findIndex((o) => o.id === order.id)
  if (idx >= 0) {
    orders[idx] = order
  } else {
    orders.unshift(order)
  }
  writeOrdersServer(orders)
}

export function getOrderByIdServer(id: string): Order | undefined {
  return readOrdersServer().find((o) => o.id === id)
}

export function filterOrdersByEmail(email: string): Order[] {
  const e = email.trim().toLowerCase()
  return readOrdersServer().filter((o) => o.customer.email.toLowerCase() === e)
}

function timelineTitleForStatus(status: OrderStatusId): string {
  return orderStatusLabel[status]
}

export function patchOrderStatusServer(id: string, status: OrderStatusId): Order | null {
  const orders = readOrdersServer()
  const idx = orders.findIndex((o) => o.id === id)
  if (idx < 0) return null

  const prev = orders[idx]
  if (prev.status === status) return prev

  const now = new Date().toISOString()
  const newEvent = {
    id: `adm-${Date.now()}`,
    at: now,
    title: timelineTitleForStatus(status),
    description: 'Status atualizado pela equipe InforSolar.',
  }

  orders[idx] = {
    ...prev,
    status,
    updatedAt: now,
    timeline: [...prev.timeline, newEvent],
  }
  writeOrdersServer(orders)
  return orders[idx]
}
