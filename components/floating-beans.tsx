'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

const beans = [
  { className: 'left-[46%] top-[14%] scale-90 opacity-60', duration: 9, delay: 0, drift: 16, spin: 24 },
  { className: 'right-[4%] top-[24%] scale-75 opacity-50', duration: 11, delay: 1.2, drift: 22, spin: -32 },
  { className: 'left-[52%] bottom-[12%] scale-100 opacity-55', duration: 10, delay: 0.6, drift: 14, spin: 40 },
  { className: 'right-[34%] bottom-[8%] scale-[0.7] opacity-45', duration: 12, delay: 1.8, drift: 20, spin: -18 },
  { className: 'left-[6%] bottom-[18%] scale-[0.85] opacity-45', duration: 13, delay: 0.9, drift: 18, spin: 28 },
]

export function FloatingBeans({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 hidden lg:block', className)}>
      {beans.map((bean, index) => (
        <motion.span
          key={index}
          className={cn('coffee-bean', bean.className)}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -bean.drift, 0],
                  rotate: [0, bean.spin, 0],
                }
          }
          transition={{
            duration: bean.duration,
            delay: bean.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
