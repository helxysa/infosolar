'use client'

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react'
import { type Product } from '@/lib/products'

export interface CartItem {
  product: Product
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getTotal: () => number
  getSubtotal: () => number
  getItemCount: () => number
  discount: number
  setDiscount: (discount: number) => void
  couponCode: string | null
  setCouponCode: (code: string | null) => void
  shipping: number
  setShipping: (shipping: number) => void
  triggerShake: boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const CART_STORAGE_KEY = 'solar-solutions-cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [discount, setDiscount] = useState(0)
  const [couponCode, setCouponCode] = useState<string | null>(null)
  const [shipping, setShipping] = useState(0)
  const [triggerShake, setTriggerShake] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  // Carregar do localStorage na montagem
  useEffect(() => {
    const stored = localStorage.getItem(CART_STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setItems(parsed.items || [])
        setDiscount(parsed.discount || 0)
        setCouponCode(parsed.couponCode || null)
      } catch {
        console.error('Erro ao carregar carrinho do localStorage')
      }
    }
    setIsHydrated(true)
  }, [])

  // Salvar no localStorage quando mudar
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({
        items,
        discount,
        couponCode
      }))
    }
  }, [items, discount, couponCode, isHydrated])

  const addItem = useCallback((product: Product, quantity = 1) => {
    setItems(current => {
      const existingIndex = current.findIndex(item => item.product.id === product.id)
      
      if (existingIndex >= 0) {
        const updated = [...current]
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        }
        return updated
      }
      
      return [...current, { product, quantity }]
    })
    
    // Trigger shake animation
    setTriggerShake(true)
    setTimeout(() => setTriggerShake(false), 500)
  }, [])

  const removeItem = useCallback((productId: string) => {
    setItems(current => current.filter(item => item.product.id !== productId))
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId)
      return
    }
    
    setItems(current => 
      current.map(item => 
        item.product.id === productId 
          ? { ...item, quantity }
          : item
      )
    )
  }, [removeItem])

  const clearCart = useCallback(() => {
    setItems([])
    setDiscount(0)
    setCouponCode(null)
    setShipping(0)
  }, [])

  const getSubtotal = useCallback(() => {
    return items.reduce((total, item) => total + (item.product.price * item.quantity), 0)
  }, [items])

  const getTotal = useCallback(() => {
    const subtotal = getSubtotal()
    return subtotal - discount + shipping
  }, [getSubtotal, discount, shipping])

  const getItemCount = useCallback(() => {
    return items.reduce((count, item) => count + item.quantity, 0)
  }, [items])

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getTotal,
      getSubtotal,
      getItemCount,
      discount,
      setDiscount,
      couponCode,
      setCouponCode,
      shipping,
      setShipping,
      triggerShake
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart deve ser usado dentro de um CartProvider')
  }
  return context
}
