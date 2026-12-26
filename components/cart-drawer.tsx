'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Coffee, Minus, Plus, X } from 'lucide-react'
import { useShop } from '@/components/shop-context'
import { findMenuItem, formatPrice } from '@/lib/menu-data'

export function CartDrawer() {
  const { lines, itemCount, subtotal, isCartOpen, closeCart, setQuantity, clearCart } = useShop()
  const [placed, setPlaced] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isCartOpen) return
    setPlaced(false)
  }, [isCartOpen])

  useEffect(() => {
    if (!isCartOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isCartOpen, closeCart])

  const scrollToMenu = () => {
    closeCart()
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handlePlaceOrder = () => {
    setPlaced(true)
    clearCart()
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <motion.div
            aria-hidden="true"
            onClick={closeCart}
            className="absolute inset-0 bg-espresso-deep/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="relative flex h-full w-full max-w-md flex-col bg-milk shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          >
            <div className="flex items-center justify-between border-b border-espresso/10 px-6 py-5">
              <h2 id="cart-title" className="font-serif text-2xl text-espresso">
                Your bag{' '}
                <span className="font-sans text-sm font-normal text-muted-foreground">({itemCount})</span>
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeCart}
                aria-label="Close bag"
                className="grid size-10 place-items-center rounded-full border border-espresso/12 text-espresso transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            {placed ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <span className="grid size-16 place-items-center rounded-full bg-cream text-caramel">
                  <Check className="size-7" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-2xl text-espresso">Order noted</h3>
                <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                  Show this screen at the bar and we&apos;ll start pouring. Your drinks will be ready in
                  about five minutes.
                </p>
                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-milk transition-colors hover:bg-coffee"
                >
                  Back to Senja
                </button>
              </div>
            ) : lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <span className="grid size-16 place-items-center rounded-full bg-cream text-coffee">
                  <Coffee className="size-7" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-2xl text-espresso">Your bag is still empty</h3>
                <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                  Start with the Caramel Cloud, or take it slow with a slow-drip cold brew.
                </p>
                <button
                  type="button"
                  onClick={scrollToMenu}
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-milk transition-colors hover:bg-coffee"
                >
                  Browse the menu
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
                  {lines.map((line) => {
                    const item = findMenuItem(line.id)
                    if (!item) return null

                    return (
                      <li
                        key={line.id}
                        className="flex gap-4 rounded-2xl border border-espresso/8 bg-cream/70 p-3"
                      >
                        <div className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <p className="truncate font-medium text-espresso">{item.name}</p>
                          <p className="text-xs uppercase tracking-[0.16em] text-coffee/70">
                            {item.category}
                          </p>
                          <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                            <span className="text-sm font-semibold text-espresso">
                              {formatPrice(item.price)}
                            </span>
                            <div className="inline-flex items-center gap-1 rounded-full border border-espresso/12 bg-milk p-1">
                              <button
                                type="button"
                                onClick={() => setQuantity(line.id, line.quantity - 1)}
                                aria-label={`Remove one ${item.name}`}
                                className="grid size-7 place-items-center rounded-full text-espresso transition-colors hover:bg-cream"
                              >
                                <Minus className="size-3.5" aria-hidden="true" />
                              </button>
                              <span className="w-5 text-center text-sm font-medium tabular-nums" aria-live="polite">
                                {line.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQuantity(line.id, line.quantity + 1)}
                                aria-label={`Add one more ${item.name}`}
                                className="grid size-7 place-items-center rounded-full text-espresso transition-colors hover:bg-cream"
                              >
                                <Plus className="size-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>

                <div className="space-y-4 border-t border-espresso/10 px-6 py-5">
                  <div className="flex items-end justify-between">
                    <span className="text-sm text-muted-foreground">Subtotal</span>
                    <span className="font-serif text-2xl text-espresso">{formatPrice(subtotal)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handlePlaceOrder}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-6 py-4 text-sm font-semibold text-milk transition-colors hover:bg-coffee focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                  >
                    Order for pickup
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                  <p className="text-center text-xs leading-relaxed text-muted-foreground">
                    Pay at the bar when you pick up. We&apos;ll hold your cup for 30 minutes.
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
