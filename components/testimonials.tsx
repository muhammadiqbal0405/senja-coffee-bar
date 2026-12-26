'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { EASE_OUT, Reveal } from '@/components/reveal'
import { SectionIntro } from '@/components/section-intro'
import { testimonials } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const slideVariants: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction > 0 ? 56 : -56 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -56 : 56 }),
}

export function Testimonials() {
  const prefersReducedMotion = useReducedMotion()
  const [slide, setSlide] = useState({ index: 0, direction: 1 })
  const [paused, setPaused] = useState(false)

  const paginate = useCallback((step: number) => {
    setSlide((current) => ({
      index: (current.index + step + testimonials.length) % testimonials.length,
      direction: step,
    }))
  }, [])

  const goTo = (index: number) => {
    setSlide((current) => ({ index, direction: index > current.index ? 1 : -1 }))
  }

  useEffect(() => {
    if (paused || prefersReducedMotion) return
    const timer = window.setInterval(() => paginate(1), 7000)
    return () => window.clearInterval(timer)
  }, [paused, prefersReducedMotion, paginate])

  const testimonial = testimonials[slide.index]

  return (
    <section aria-labelledby="reviews-title" className="surface-dark relative overflow-hidden py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionIntro
            eyebrow="Kind words"
            title={
              <span id="reviews-title">
                Loved by the <em className="italic text-caramel">neighbourhood.</em>
              </span>
            }
            description="Regulars, cyclists, freelancers and first-timers — here is what they say after the last sip."
            align="center"
            tone="dark"
          />
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-14 max-w-3xl">
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className="relative min-h-[24rem] sm:min-h-[21rem]">
              <AnimatePresence mode="wait" initial={false} custom={slide.direction}>
                <motion.blockquote
                  key={slide.index}
                  custom={slide.direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                  aria-live="polite"
                  className="glass-dark flex flex-col gap-6 rounded-[2.2rem] p-8 sm:p-12"
                >
                  <div className="flex items-center justify-between gap-4">
                    <Quote className="size-8 text-caramel" aria-hidden="true" />
                    <div className="flex items-center gap-1" role="img" aria-label="Rated 5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, star) => (
                        <Star key={star} className="size-4 fill-caramel text-caramel" aria-hidden="true" />
                      ))}
                    </div>
                  </div>

                  <p className="font-serif text-xl leading-snug text-milk sm:text-[1.65rem]">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>

                  <footer className="mt-auto flex items-center gap-4 pt-2">
                    <Image
                      src={testimonial.avatar}
                      alt=""
                      width={56}
                      height={56}
                      className="size-14 rounded-full border border-milk/20 object-cover"
                    />
                    <div>
                      <p className="font-medium text-milk">{testimonial.name}</p>
                      <p className="text-sm text-latte/70">{testimonial.detail}</p>
                    </div>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => paginate(-1)}
                  aria-label="Previous testimonial"
                  className="glass-dark grid size-11 place-items-center rounded-full text-cream transition-colors hover:bg-milk/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => paginate(1)}
                  aria-label="Next testimonial"
                  className="glass-dark grid size-11 place-items-center rounded-full text-cream transition-colors hover:bg-milk/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {testimonials.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Show testimonial ${index + 1}: ${item.name}`}
                    aria-current={index === slide.index ? 'true' : undefined}
                    className={cn(
                      'h-2.5 rounded-full transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel',
                      index === slide.index ? 'w-8 bg-caramel' : 'w-2.5 bg-milk/25 hover:bg-milk/50',
                    )}
                  />
                ))}
              </div>

              <span className="text-xs tracking-[0.24em] text-latte/60">
                {String(slide.index + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
