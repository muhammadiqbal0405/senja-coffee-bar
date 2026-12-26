import { Coffee } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#beranda"
      aria-label="Senja — back to top"
      className={cn(
        'group inline-flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel',
        className,
      )}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cream text-espresso shadow-inner transition-transform duration-500 group-hover:-rotate-12">
        <Coffee className="size-5" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl tracking-tight">Senja</span>
        <span className="mt-1 hidden text-[10px] uppercase tracking-[0.26em] opacity-70 sm:block">
          Roastery &amp; Coffee Bar
        </span>
      </span>
    </a>
  )
}
