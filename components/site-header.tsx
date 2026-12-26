'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, ShoppingBag, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { useShop } from '@/components/shop-context'
import { navItems } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const { itemCount, openCart } = useShop()
  const [activeSection, setActiveSection] = useState<string>(navItems[0].id)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section))

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible?.target.id) setActiveSection(visible.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.2, 0.6, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    window.addEventListener('resize', closeOnDesktop)

    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('resize', closeOnDesktop)
    }
  }, [mobileOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <div
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-[1.6rem] px-3 py-2.5 transition-all duration-500 sm:gap-3 sm:rounded-full sm:px-4',
          scrolled
            ? 'glass-dark'
            : 'border border-milk/10 bg-espresso/30 backdrop-blur-md',
        )}
      >
        <Logo className="text-cream" />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-milk/10 bg-espresso-deep/25 p-1 lg:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel',
                  isActive ? 'text-espresso' : 'text-latte/85 hover:text-milk',
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-cream"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCart}
            className="group relative hidden items-center gap-2 rounded-full bg-cream py-1.5 pl-5 pr-1.5 text-sm font-semibold text-espresso transition-colors hover:bg-milk focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel sm:inline-flex"
          >
            Order Now
            <span className="grid size-8 place-items-center rounded-full bg-espresso text-cream transition-transform duration-300 group-hover:rotate-6">
              <ShoppingBag className="size-4" aria-hidden="true" />
            </span>
            <CartBadge count={itemCount} />
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open bag, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
            className="relative grid size-10 place-items-center rounded-full border border-milk/15 bg-milk/10 text-cream sm:hidden"
          >
            <ShoppingBag className="size-[18px]" aria-hidden="true" />
            <CartBadge count={itemCount} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="grid size-10 place-items-center rounded-full border border-milk/15 bg-milk/10 text-cream lg:hidden"
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="glass-dark mx-auto mt-2 max-w-6xl overflow-hidden rounded-[1.6rem] p-3 lg:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="grid gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center justify-between rounded-2xl px-4 py-3 text-base transition-colors',
                      activeSection === item.id
                        ? 'bg-cream text-espresso'
                        : 'text-cream/85 hover:bg-milk/10',
                    )}
                  >
                    {item.label}
                    <ArrowRight className="size-4 opacity-60" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                openCart()
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-caramel px-5 py-3.5 text-sm font-semibold text-espresso"
            >
              Order Now
              <ShoppingBag className="size-4" aria-hidden="true" />
            </button>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

function CartBadge({ count }: { count: number }) {
  if (count === 0) return null

  return (
    <motion.span
      key={count}
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 520, damping: 20 }}
      className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-caramel px-1.5 py-0.5 text-[11px] font-bold leading-none text-espresso"
    >
      {count}
    </motion.span>
  )
}
