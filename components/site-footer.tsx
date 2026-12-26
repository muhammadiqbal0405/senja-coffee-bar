'use client'

import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Check, Send } from 'lucide-react'
import { Logo } from '@/components/logo'
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from '@/components/social-icons'
import { address, navItems } from '@/lib/site-data'

const socials = [
  { label: 'Senja on Instagram', href: 'https://www.instagram.com', Icon: InstagramIcon },
  { label: 'Senja on TikTok', href: 'https://www.tiktok.com', Icon: TikTokIcon },
  { label: 'Senja on Facebook', href: 'https://www.facebook.com', Icon: FacebookIcon },
  { label: 'Senja on WhatsApp', href: 'https://wa.me/', Icon: WhatsAppIcon },
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function SiteFooter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = email.trim()

    if (!EMAIL_PATTERN.test(value)) {
      setError('Please enter a valid email, like hello@example.com.')
      return
    }

    setError(null)
    setSubscribed(true)
  }

  return (
    <footer className="surface-dark relative overflow-hidden text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.6fr_1.1fr] lg:gap-16">
          <div>
            <Logo className="text-cream" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-latte/75">
              A specialty roastery and coffee bar on Jl. Braga. Small batches, slow mornings, and a
              seat by the window whenever you need one.
            </p>
            <ul className="mt-6 flex items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-milk/15 bg-milk/10 text-cream transition-colors hover:bg-cream hover:text-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-caramel">
              Explore
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-latte/80 transition-colors hover:text-milk focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-caramel"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-caramel">
              Sunday letter
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-latte/75">
              New beans, seasonal drinks and first dibs on weekend pop-ups. One short email a month,
              no foam.
            </p>

            <AnimatePresence mode="wait" initial={false}>
              {subscribed ? (
                <motion.div
                  key="subscribed"
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="glass-dark mt-5 flex items-start gap-3 rounded-[1.4rem] px-5 py-4 text-sm leading-relaxed text-milk"
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-caramel text-espresso">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  <span>
                    You&apos;re on the list — the next Sunday letter lands in your inbox with the first
                    batch of the month.
                  </span>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-5"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <div className="glass-dark flex flex-col gap-2 rounded-[1.4rem] p-2 sm:flex-row sm:items-center">
                    <input
                      id="newsletter-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value)
                        if (error) setError(null)
                      }}
                      aria-invalid={error ? 'true' : undefined}
                      aria-describedby={error ? 'newsletter-error' : undefined}
                      className="w-full rounded-full bg-transparent px-4 py-3 text-sm text-milk placeholder:text-latte/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                    />
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-caramel px-5 py-3 text-sm font-semibold text-espresso transition-colors hover:bg-latte focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-milk"
                    >
                      Subscribe
                      <Send className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                  {error ? (
                    <p id="newsletter-error" className="mt-2 px-2 text-xs text-caramel">
                      {error}
                    </p>
                  ) : null}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-milk/10 pt-6 text-xs text-latte/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Senja Roastery &amp; Coffee Bar. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <p>
              {address.line1} · {address.line2}
            </p>
            <a
              href="#beranda"
              aria-label="Back to top"
              className="grid size-9 shrink-0 place-items-center rounded-full border border-milk/15 text-latte transition-colors hover:bg-cream hover:text-espresso"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
