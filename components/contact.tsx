'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionIntro } from '@/components/section-intro'
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from '@/components/social-icons'
import { address, contactDetails, getOpenStatus, openingHours } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const socials = [
  { label: 'Senja on Instagram', href: 'https://www.instagram.com', Icon: InstagramIcon },
  { label: 'Senja on TikTok', href: 'https://www.tiktok.com', Icon: TikTokIcon },
  { label: 'Senja on Facebook', href: 'https://www.facebook.com', Icon: FacebookIcon },
  { label: 'Senja on WhatsApp', href: 'https://wa.me/', Icon: WhatsAppIcon },
]

export function Contact() {
  const [status, setStatus] = useState<{ isOpen: boolean; label: string } | null>(null)
  const [todayIndex, setTodayIndex] = useState<number | null>(null)

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setStatus(getOpenStatus(now))
      setTodayIndex(
        openingHours.findIndex((entry) => (entry.days as readonly number[]).includes(now.getDay())),
      )
    }

    update()
    const timer = window.setInterval(update, 60000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section id="kontak" className="surface-milk relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <Reveal>
            <SectionIntro
              eyebrow="Visit us"
              title={
                <>
                  Come sit <em className="italic text-coffee">with us.</em>
                </>
              }
              description="Two minutes from Gedung Merdeka, down the cobblestones of Braga. Look for the warm windows and the smell of caramel."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="glass flex gap-4 rounded-[1.6rem] p-6 sm:col-span-2">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-coffee">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-espresso">Senja Roastery &amp; Coffee Bar</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {address.line1}
                    <br />
                    {address.line2}
                  </p>
                </div>
              </div>

              <div className="glass rounded-[1.6rem] p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-coffee">
                    <Clock className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-xl text-espresso">Opening hours</h3>
                </div>

                <ul className="mt-5 space-y-1.5 text-sm">
                  {openingHours.map((entry, index) => {
                    const isToday = index === todayIndex

                    return (
                      <li
                        key={entry.label}
                        className={cn(
                          'flex items-center justify-between gap-2 rounded-xl px-3 py-2',
                          isToday ? 'bg-cream/90 text-espresso' : 'text-muted-foreground',
                        )}
                      >
                        <span className="flex items-center gap-2 whitespace-nowrap">
                          <span className={cn(isToday && 'font-semibold')}>{entry.label}</span>
                          {isToday ? (
                            <span className="rounded-full bg-espresso px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-milk">
                              Today
                            </span>
                          ) : null}
                        </span>
                        <span className="whitespace-nowrap tabular-nums">
                          {entry.open}–{entry.close}
                        </span>
                      </li>
                    )
                  })}
                </ul>

                {status ? (
                  <p
                    className={cn(
                      'mt-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold',
                      status.isOpen ? 'bg-espresso text-milk' : 'bg-cream text-coffee',
                    )}
                  >
                    <span
                      className={cn(
                        'size-1.5 rounded-full',
                        status.isOpen ? 'bg-caramel' : 'bg-coffee/60',
                      )}
                      aria-hidden="true"
                    />
                    {status.label}
                  </p>
                ) : null}
              </div>

              <div className="glass flex flex-col rounded-[1.6rem] p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-coffee">
                    <Phone className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-xl text-espresso">Say hello</h3>
                </div>

                <ul className="mt-5 space-y-3 text-sm">
                  <li>
                    <a
                      href={contactDetails.phoneHref}
                      className="inline-flex items-center gap-2 text-espresso transition-colors hover:text-coffee"
                    >
                      <Phone className="size-4 text-coffee" aria-hidden="true" />
                      {contactDetails.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${contactDetails.email}`}
                      className="inline-flex items-center gap-2 text-espresso transition-colors hover:text-coffee"
                    >
                      <Mail className="size-4 text-coffee" aria-hidden="true" />
                      {contactDetails.email}
                    </a>
                  </li>
                </ul>

                <ul className="mt-6 flex items-center gap-2">
                  {socials.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={label}
                        className="grid size-10 place-items-center rounded-full border border-espresso/12 bg-cream text-espresso transition-colors hover:bg-espresso hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                      >
                        <Icon className="size-[18px]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative">
          <div className="relative h-full min-h-[26rem] overflow-hidden rounded-[2.2rem] border border-espresso/10 shadow-lift">
            <Image
              src="/images/map-braga.png"
              alt="Street map of Braga, Bandung, showing the Senja coffee bar on Jalan Braga"
              fill
              sizes="(min-width: 1024px) 50vw, 92vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-espresso-deep/35 to-transparent"
            />

            <p className="glass absolute left-4 top-4 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-espresso">
              Braga · Bandung
            </p>

            <div className="glass absolute inset-x-4 bottom-4 flex flex-col gap-4 rounded-[1.5rem] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-serif text-xl leading-tight text-espresso">Find the warm windows</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Jl. Braga No. 112 — a four-minute walk from Gedung Merdeka.
                </p>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  Map data © OpenStreetMap contributors
                </p>
              </div>
              <a
                href={address.mapsUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3 text-sm font-semibold text-milk transition-colors hover:bg-coffee focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
              >
                Open in Maps
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
