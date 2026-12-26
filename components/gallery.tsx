'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionIntro } from '@/components/section-intro'
import { galleryImages } from '@/lib/site-data'

const total = galleryImages.length

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const isOpen = activeIndex !== null

  const showNext = () =>
    setActiveIndex((current) => (current === null ? current : (current + 1) % total))
  const showPrev = () =>
    setActiveIndex((current) => (current === null ? current : (current - 1 + total) % total))

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowRight') showNext()
      if (event.key === 'ArrowLeft') showPrev()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  return (
    <section id="galeri" className="surface-cream relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionIntro
            eyebrow="Gallery"
            title={
              <>
                A seat by the <em className="italic text-coffee">window.</em>
              </>
            }
            description="Nine frames from ordinary days at Senja — the pour, the roast, the long table, and Braga after dark."
          />
        </Reveal>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3">
          {galleryImages.map((image, index) => (
            <Reveal key={image.src} delay={(index % 3) * 0.08} className="mb-4 break-inside-avoid sm:mb-5">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Open photo: ${image.caption}`}
                className="group relative block w-full overflow-hidden rounded-[1.7rem] text-left shadow-glass focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
              >
                <Image
                  src={image.src}
                  alt={image.caption}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 94vw"
                  className="h-auto w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between gap-2 rounded-2xl bg-milk/80 px-4 py-2.5 text-sm font-medium text-espresso opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  {image.caption}
                  <Expand className="size-4 shrink-0 text-coffee" aria-hidden="true" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo ${activeIndex + 1} of ${total}: ${galleryImages[activeIndex].caption}`}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-espresso-deep/92 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveIndex(null)}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery"
              className="glass-dark absolute right-4 top-4 grid size-11 place-items-center rounded-full text-cream transition-colors hover:bg-milk/20 sm:right-8 sm:top-8"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <motion.figure
              key={activeIndex}
              className="flex max-h-full flex-col items-center gap-4"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="overflow-hidden rounded-[1.6rem] border border-milk/15 shadow-2xl">
                <Image
                  src={galleryImages[activeIndex].src}
                  alt={galleryImages[activeIndex].caption}
                  width={galleryImages[activeIndex].width}
                  height={galleryImages[activeIndex].height}
                  sizes="92vw"
                  className="h-auto max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>

              <figcaption className="glass-dark rounded-full px-5 py-2.5 text-center text-sm text-cream">
                {galleryImages[activeIndex].caption}{' '}
                <span className="text-latte/65">
                  · {activeIndex + 1} / {total}
                </span>
              </figcaption>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="glass-dark grid size-11 place-items-center rounded-full text-cream transition-colors hover:bg-milk/20"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="glass-dark grid size-11 place-items-center rounded-full text-cream transition-colors hover:bg-milk/20"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
