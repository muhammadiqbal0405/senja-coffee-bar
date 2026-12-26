'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { FloatingBeans } from '@/components/floating-beans'
import { Magnetic } from '@/components/magnetic'
import { Reveal } from '@/components/reveal'
import { useShop } from '@/components/shop-context'
import { formatPrice, signatureDrink } from '@/lib/menu-data'

const notes = ['House-made caramel', 'Sea-salt cream', 'Roasted on Braga']

export function SpecialOffer() {
  const { addItem, openCart } = useShop()
  const prefersReducedMotion = useReducedMotion()

  const handleTry = () => {
    addItem(signatureDrink.id)
    openCart()
  }

  return (
    <section aria-labelledby="offer-title" className="surface-milk px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal className="mx-auto max-w-7xl">
        <div className="surface-offer relative overflow-hidden rounded-[2.6rem] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-0">
          <FloatingBeans />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div className="lg:py-20">
              <p className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-caramel">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Limited season
              </p>

              <h2
                id="offer-title"
                className="mt-6 font-serif text-[clamp(2.6rem,4.6vw,4.4rem)] leading-[0.98] tracking-[-0.02em] text-milk text-balance"
              >
                Meet the <span className="italic text-caramel">Caramel Cloud.</span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-relaxed text-latte/85">
                {signatureDrink.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
                <Magnetic>
                  <button
                    type="button"
                    onClick={handleTry}
                    className="group inline-flex items-center gap-3 rounded-full bg-caramel py-2 pl-7 pr-2 text-sm font-semibold text-espresso transition-colors hover:bg-latte focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-milk"
                  >
                    Try Our Signature Coffee
                    <span className="grid size-10 place-items-center rounded-full bg-espresso text-cream transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </button>
                </Magnetic>

                <span className="text-sm font-semibold text-milk">
                  {formatPrice(signatureDrink.price)}{' '}
                  <span className="font-normal text-latte/70">· iced or hot</span>
                </span>
              </div>

              <ul className="mt-10 flex flex-wrap gap-2">
                {notes.map((note) => (
                  <li
                    key={note}
                    className="glass-dark rounded-full px-4 py-2 text-xs font-medium text-latte"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative lg:py-14">
              <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative aspect-[4/5] overflow-hidden rounded-[2.2rem] border border-milk/15 shadow-[0_50px_100px_-45px_rgba(0,0,0,0.9)]"
                >
                  <Image
                    src={signatureDrink.image}
                    alt="A tall glass of iced Caramel Cloud — espresso swirling into vanilla milk and house-made caramel, finished with a salted cream cap"
                    fill
                    sizes="(min-width: 1024px) 40vw, 88vw"
                    className="object-cover"
                  />
                </motion.div>

                <div className="glass-dark absolute -bottom-6 -left-4 rounded-[1.3rem] px-5 py-4 sm:-left-8">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-caramel">
                    Signature
                  </p>
                  <p className="mt-1 font-serif text-2xl leading-none text-milk">
                    {formatPrice(signatureDrink.price)}
                  </p>
                </div>

                <div className="glass-dark absolute -right-3 top-6 rotate-3 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-latte sm:-right-6">
                  Iced or hot
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
