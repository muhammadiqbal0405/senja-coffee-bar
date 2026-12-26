'use client'

import Image from 'next/image'
import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Plus } from 'lucide-react'
import { EASE_OUT, Reveal } from '@/components/reveal'
import { SectionIntro } from '@/components/section-intro'
import { useShop } from '@/components/shop-context'
import { formatPrice, menuCategories, menuItems, type MenuCategory } from '@/lib/menu-data'
import { cn } from '@/lib/utils'

type Filter = 'All' | MenuCategory

const filters: Filter[] = ['All', ...menuCategories]

export function MenuSection() {
  const { addItem } = useShop()
  const [activeFilter, setActiveFilter] = useState<Filter>('All')
  const [justAdded, setJustAdded] = useState<string | null>(null)
  const addedTimer = useRef<number | null>(null)

  const visibleItems = useMemo(
    () => (activeFilter === 'All' ? menuItems : menuItems.filter((item) => item.category === activeFilter)),
    [activeFilter],
  )

  const handleAdd = (id: string) => {
    addItem(id)
    setJustAdded(id)

    if (addedTimer.current) window.clearTimeout(addedTimer.current)
    addedTimer.current = window.setTimeout(() => setJustAdded(null), 1500)
  }

  return (
    <section id="menu" className="surface-milk relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <Reveal>
            <SectionIntro
              eyebrow="The menu"
              title={
                <>
                  Ten house favourites,
                  <br />
                  <em className="italic text-coffee">poured to order.</em>
                </>
              }
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:max-w-xs">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Every drink starts with beans roasted here on Braga. Oat, almond and coconut milk are
              always free of charge — just say the word.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div
            role="group"
            aria-label="Filter the menu by category"
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            {filters.map((filter) => {
              const isActive = filter === activeFilter

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isActive}
                  className={cn(
                    'relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel',
                    isActive
                      ? 'text-milk'
                      : 'border border-espresso/12 bg-cream/70 text-coffee hover:border-espresso/25 hover:text-espresso',
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="menu-filter-pill"
                      className="absolute inset-0 rounded-full bg-espresso"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  ) : null}
                  <span className="relative z-10">{filter}</span>
                </button>
              )
            })}

            <span
              aria-live="polite"
              className="ml-auto hidden text-xs uppercase tracking-[0.2em] text-coffee/70 sm:inline-flex"
            >
              Showing {visibleItems.length} of {menuItems.length}
            </span>
          </div>
        </Reveal>

        <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleItems.map((item, index) => {
              const wasAdded = justAdded === item.id

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 26, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min(index * 0.05, 0.3),
                    ease: EASE_OUT,
                  }}
                  className="group glass flex h-full flex-col rounded-[1.9rem] p-3 transition-shadow duration-500 hover:shadow-lift"
                >
                  <div className="relative aspect-square overflow-hidden rounded-[1.45rem]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                      className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-espresso-deep/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    {item.badge ? (
                      <span className="absolute left-3 top-3 rounded-full bg-espresso/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream backdrop-blur">
                        {item.badge}
                      </span>
                    ) : null}
                    <span className="glass absolute right-3 top-3 rounded-full px-3 py-1.5 text-sm font-semibold text-espresso">
                      {formatPrice(item.price)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-3 pb-2 pt-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-coffee/80">
                      {item.category}
                    </p>
                    <h3 className="mt-2 font-serif text-[1.45rem] leading-tight text-espresso">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>

                    <div className="mt-auto pt-6">
                      <button
                        type="button"
                        onClick={() => handleAdd(item.id)}
                        aria-label={
                          wasAdded ? `${item.name} added to your bag` : `Add ${item.name} to your bag`
                        }
                        className={cn(
                          'group/btn flex w-full items-center justify-between gap-3 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel',
                          wasAdded
                            ? 'bg-caramel text-espresso'
                            : 'bg-cream text-espresso hover:bg-espresso hover:text-milk',
                        )}
                      >
                        {wasAdded ? 'Added to your bag' : 'Add to Cart'}
                        <span
                          className={cn(
                            'grid size-6 place-items-center rounded-full transition-colors duration-300',
                            wasAdded
                              ? 'bg-espresso text-cream'
                              : 'bg-espresso/10 text-espresso group-hover/btn:bg-milk group-hover/btn:text-espresso',
                          )}
                        >
                          {wasAdded ? (
                            <Check className="size-3.5" aria-hidden="true" />
                          ) : (
                            <Plus className="size-4" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
