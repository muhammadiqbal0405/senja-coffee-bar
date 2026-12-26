'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Reveal } from '@/components/reveal'
import { SectionIntro } from '@/components/section-intro'

const stats = [
  { value: 18, suffix: '', label: 'Coffee varieties', detail: 'Single origins rotating every month' },
  { value: 12, suffix: 'K+', label: 'Happy customers', detail: 'Cups poured on Braga since 2017' },
  { value: 9, suffix: '', label: 'Years of experience', detail: 'Roasting, brewing, and listening' },
]

function StatValue({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' })
  const prefersReducedMotion = useReducedMotion()
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return

    if (prefersReducedMotion) {
      setDisplay(value)
      return
    }

    let frame = 0
    const duration = 1400
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, prefersReducedMotion, value])

  return (
    <span ref={ref} className="font-serif text-5xl leading-none text-espresso sm:text-6xl">
      <span aria-hidden="true">
        {display}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  )
}

export function About() {
  const imageRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  })
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <section id="tentang" className="surface-cream relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div
              ref={imageRef}
              className="relative aspect-[4/5] overflow-hidden rounded-[2.2rem] shadow-lift"
            >
              <motion.div
                style={prefersReducedMotion ? undefined : { y: parallaxY }}
                className="absolute inset-x-0 -inset-y-[6%]"
              >
                <Image
                  src="/images/about-barista.jpg"
                  alt="A barista in a linen apron pulling a double espresso shot at a warm oak coffee bar"
                  fill
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover"
                />
              </motion.div>
            </div>

            <div className="absolute -bottom-8 -right-2 hidden w-44 overflow-hidden rounded-[1.5rem] border-4 border-cream shadow-lift sm:block lg:-right-8 lg:w-52">
              <div className="relative aspect-square">
                <Image
                  src="/images/roastery.jpg"
                  alt="Freshly roasted coffee beans turning in the brass cooling tray of our roaster"
                  fill
                  sizes="208px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="glass absolute bottom-5 left-5 max-w-[13rem] rounded-2xl px-4 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-coffee">
                Tuesday roast
              </p>
              <p className="mt-1 text-sm font-medium leading-snug text-espresso">
                Roasted weekly, never older than 14 days.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-4">
          <Reveal>
            <SectionIntro
              eyebrow="Our story"
              title={
                <>
                  Slow mornings,
                  <br />
                  <em className="italic text-coffee">roasted with intention.</em>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-muted-foreground">
              <p>
                Senja began in 2017 with a second-hand roaster, a rented corner on Jl. Braga and one
                stubborn belief: a neighbourhood deserves coffee that tastes like it was made for them.
                Nine years on, we still roast every batch ourselves — dialled in by hand, cupped every
                morning, never older than two weeks.
              </p>
              <p>
                We brew what we roast. Bright single origins for the filter bar, a deeper house blend
                for milk. Find a chair by the arched windows, let the afternoon light do its thing, and
                stay as long as the cup is warm.
              </p>
            </div>

            <p className="mt-7 font-serif text-lg italic text-coffee">
              — Arka &amp; Mira, founders
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-10 grid gap-8 border-t border-espresso/10 pt-8 sm:grid-cols-3">
              {stats.map((stat) => (
                <li key={stat.label}>
                  <StatValue value={stat.value} suffix={stat.suffix} />
                  <p className="mt-3 text-sm font-semibold text-espresso">{stat.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{stat.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
