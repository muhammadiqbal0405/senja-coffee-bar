'use client'

import { createContext, useContext } from 'react'

export type CartLine = { id: string; quantity: number }

export type ShopContextValue = {
  lines: CartLine[]
  itemCount: number
  subtotal: number
  isCartOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (id: string) => void
  setQuantity: (id: string, quantity: number) => void
  clearCart: () => void
}

export const ShopContext = createContext<ShopContextValue | null>(null)

export function useShop() {
  const context = useContext(ShopContext)

  if (!context) {
    throw new Error('useShop must be used within a ShopProvider')
  }

  return context
}
