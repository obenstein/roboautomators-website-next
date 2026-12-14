'use client'
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct } from '@/app/data/products'

export type CartLine = { productId: string; quantity: number }

type CartContextValue = {
  lines: CartLine[]
  itemCount: number
  subtotal: number
  addToCart: (productId: string, quantity?: number) => void
  setQuantity: (productId: string, quantity: number) => void
  removeFromCart: (productId: string) => void
  clearCart: () => void
}

const STORAGE_KEY = 'roboautomators-cart-v1'
const MAX_QTY = 99

const CartContext = createContext<CartContextValue | null>(null)

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [lines, setLines] = useState<CartLine[]>([])
  const [loaded, setLoaded] = useState(false)

  // Load once on the client. localStorage can throw in private browsing on
  // older iOS Safari, so every access is guarded.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[]
        setLines(
          parsed.filter((l) => getProduct(l.productId) && Number.isInteger(l.quantity) && l.quantity > 0)
        )
      }
    } catch {
      /* ignore */
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* ignore */
    }
  }, [lines, loaded])

  const addToCart = useCallback((productId: string, quantity = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.productId === productId)
      if (existing) {
        return prev.map((l) =>
          l.productId === productId ? { ...l, quantity: Math.min(MAX_QTY, l.quantity + quantity) } : l
        )
      }
      return [...prev, { productId, quantity }]
    })
  }, [])

  const setQuantity = useCallback((productId: string, quantity: number) => {
    setLines((prev) =>
      quantity <= 0
        ? prev.filter((l) => l.productId !== productId)
        : prev.map((l) => (l.productId === productId ? { ...l, quantity: Math.min(MAX_QTY, quantity) } : l))
    )
  }, [])

  const removeFromCart = useCallback((productId: string) => {
    setLines((prev) => prev.filter((l) => l.productId !== productId))
  }, [])

  const clearCart = useCallback(() => setLines([]), [])

  const value = useMemo<CartContextValue>(() => {
    const itemCount = lines.reduce((n, l) => n + l.quantity, 0)
    const subtotal = lines.reduce((sum, l) => sum + (getProduct(l.productId)?.price ?? 0) * l.quantity, 0)
    return { lines, itemCount, subtotal, addToCart, setQuantity, removeFromCart, clearCart }
  }, [lines, addToCart, setQuantity, removeFromCart, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
