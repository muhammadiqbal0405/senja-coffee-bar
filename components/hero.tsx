'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion'
import { ArrowDown, ArrowRight, Clock, Flame, Star } from 'lucide-react'
import { FloatingBeans } from '@/components/floating-beans'
import { Magnetic } from '@/components/magnetic'
import { EASE_OUT } from '@/components/reveal'

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } },
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const [glowActive, setGlowActive] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const cardY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%'])

  const glowX = useMotionValue(62)
  const glowY = useMotionValue(32)
  const smoothX = useSpring(glowX, { stiffness: 60, damping: 22, mass: 0.6 })
  const smoothY = useSpring(glowY, { stiffness: 60, damping: 22, mass: 0.6 })
  const glowBackground = useMotionTemplate`radial-gradient(460px circle at ${smoothX}% ${smoothY}%, color-mix(in srgb, var(--caramel) 30%, transparent), transparent 72%)`

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    glowX.set(((event.clientX - bounds.left) / bounds.width) * 100)
    glowY.set(((event.clientY - bounds.top) / bounds.height) * 100)
  }

  return (
    <section
      id="beranda"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setGlowActive(true)}
      onPointerLeave={() => setGlowActive(false)}
      className="surface-dark relative overflow-hidden text-cream"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{ backgroundImage: glowBackground }}
        animate={{ opacity: glowActive ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />
      <FloatingBeans />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-16 px-5 pb-24 pt-32 sm:px-8 sm:pt-36 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:pb-32 lg:pt-40">
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-2xl">
          <motion.p
            variants={itemVariants}
            className="glass-dark inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-latte"
          >
            <span className="size-1.5 rounded-full bg-caramel" aria-hidden="true" />
            <span className="sm:hidden">Specialty roastery · Braga</span>
            <span className="hidden sm:inline">Specialty roastery · Braga, Bandung</span>
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="mt-7 font-serif text-[clamp(2.85rem,6.2vw,5.3rem)] font-medium leading-[0.98] tracking-[-0.025em] text-milk text-balance"
          >
            A Perfect Cup,
            <br />
            <span className="italic text-caramel">A Perfect Moment.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="mt-7 max-w-lg text-lg leading-relaxed text-latte/85">
            Small-batch beans roasted every Tuesday in Braga, poured slow at the bar. Senja is a
            quiet corner for good coffee, warm light and unhurried mornings.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <Magnetic>
              <a
                href="#menu"
                className="group inline-flex items-center gap-3 rounded-full bg-cream py-2 pl-7 pr-2 text-sm font-semibold text-espresso shadow-[0_24px_50px_-26px_rgba(0,0,0,0.9)] transition-colors hover:bg-milk focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
              >
                Explore Our Menu
                <span className="grid size-10 place-items-center rounded-full bg-espresso text-cream transition-transform duration-300 group-hover:translate-y-0.5">
                  <ArrowDown className="size-4" aria-hidden="true" />
                </span>
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href="#tentang"
                className="glass-dark inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-cream transition-colors hover:bg-milk/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
              >
                Discover Our Story
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-latte/75"
          >
            <span className="inline-flex items-center gap-2">
              <Clock className="size-4 text-caramel" aria-hidden="true" />
              Open daily from 07:00
            </span>
            <span className="hidden h-4 w-px bg-milk/15 sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-2">
              <Star className="size-4 fill-caramel text-caramel" aria-hidden="true" />
              4.9 from 2,400+ neighbourhood regulars
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none"
          initial={{ opacity: 0, y: 44 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: EASE_OUT }}
        >
          <div className="relative">
            <motion.div
              style={prefersReducedMotion ? undefined : { y: imageY }}
              className="relative aspect-[4/5] overflow-hidden rounded-[2.4rem] border border-milk/15 shadow-[0_55px_110px_-45px_rgba(0,0,0,0.9)]"
            >
              <Image
                src="/images/hero-cup.jpg"
                alt="A flat white with rosetta latte art in a speckled ceramic cup, resting on a dark wooden table beside a linen napkin"
                fill
                priority
                sizes="(min-width: 1024px) 44vw, 90vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-espresso-deep/70 via-espresso-deep/5 to-transparent"
              />
            </motion.div>

            <motion.div
              style={prefersReducedMotion ? undefined : { y: cardY }}
              className="glass-dark absolute -left-4 top-8 w-44 rounded-[1.4rem] p-4 sm:-left-8 sm:w-52 sm:p-5"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-caramel">
                Signature pour
              </p>
              <p className="mt-1.5 font-serif text-xl leading-tight text-milk">Caramel Cloud</p>
              <p className="mt-2 text-xs leading-relaxed text-latte/75">
                Iced · house caramel · sea-salt cream
              </p>
              <div className="mt-3 flex items-center justify-between text-sm font-semibold text-milk">
                Rp 42K
                <span className="rounded-full border border-milk/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-latte">
                  Iced
                </span>
              </div>
            </motion.div>

            <div className="glass-dark absolute -bottom-7 right-0 w-56 rounded-[1.4rem] p-4 sm:-right-6 sm:w-64 sm:p-5">
              <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-caramel">
                <Flame className="size-3.5" aria-hidden="true" />
                Roasted in-house
              </p>
              <p className="mt-2 font-serif text-lg leading-tight text-milk">Gayo Highlands</p>
              <p className="mt-1 text-xs leading-relaxed text-latte/75">
                Washed · medium roast · cocoa &amp; palm sugar
              </p>
              <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
                <span className="h-1 w-8 rounded-full bg-caramel" />
                <span className="h-1 w-8 rounded-full bg-caramel" />
                <span className="h-1 w-8 rounded-full bg-milk/20" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
