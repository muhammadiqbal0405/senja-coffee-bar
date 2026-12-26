'use client'

import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { CartDrawer } from '@/components/cart-drawer'
import { findMenuItem } from '@/lib/menu-data'
import { ShopContext, type CartLine, type ShopContextValue } from '@/components/shop-context'

const MAX_QUANTITY = 9

export function ShopProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [isCartOpen, setCartOpen] = useState(false)

  const addItem = useCallback((id: string) => {
    setLines((current) => {
      const existing = current.find((line) => line.id === id)

      if (existing) {
        return current.map((line) =>
          line.id === id ? { ...line, quantity: Math.min(line.quantity + 1, MAX_QUANTITY) } : line,
        )
      }

      return [...current, { id, quantity: 1 }]
    })
  }, [])

  const setQuantity = useCallback((id: string, quantity: number) => {
    setLines((current) => {
      if (quantity <= 0) {
        return current.filter((line) => line.id !== id)
      }

      return current.map((line) =>
        line.id === id ? { ...line, quantity: Math.min(quantity, MAX_QUANTITY) } : line,
      )
    })
  }, [])

  const clearCart = useCallback(() => setLines([]), [])
  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  const value = useMemo<ShopContextValue>(() => {
    const itemCount = lines.reduce((total, line) => total + line.quantity, 0)
    const subtotal = lines.reduce((total, line) => {
      const item = findMenuItem(line.id)
      return item ? total + item.price * line.quantity : total
    }, 0)

    return { lines, itemCount, subtotal, isCartOpen, openCart, closeCart, addItem, setQuantity, clearCart }
  }, [lines, isCartOpen, openCart, closeCart, addItem, setQuantity, clearCart])

  return (
    <ShopContext.Provider value={value}>
      {children}
      <CartDrawer />
    </ShopContext.Provider>
  )
}
