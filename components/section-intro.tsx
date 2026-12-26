import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionIntroProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
}: SectionIntroProps) {
  const centered = align === 'center'
  const isDark = tone === 'dark'

  return (
    <div className={cn(centered && 'mx-auto text-center', className)}>
      <p
        className={cn(
          'inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em]',
          isDark ? 'text-caramel' : 'text-coffee',
        )}
      >
        <span className={cn('h-px w-6', isDark ? 'bg-caramel/70' : 'bg-coffee/50')} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          'mt-5 font-serif text-4xl leading-[1.05] tracking-[-0.01em] text-balance sm:text-5xl lg:text-[3.5rem]',
          isDark ? 'text-milk' : 'text-espresso',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-5 max-w-xl text-base leading-relaxed',
            centered && 'mx-auto',
            isDark ? 'text-latte/80' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
