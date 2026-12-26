import { About } from '@/components/about'
import { Contact } from '@/components/contact'
import { Gallery } from '@/components/gallery'
import { Hero } from '@/components/hero'
import { MenuSection } from '@/components/menu-section'
import { ShopProvider } from '@/components/shop-provider'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SpecialOffer } from '@/components/special-offer'
import { Testimonials } from '@/components/testimonials'

export default function Page() {
  return (
    <ShopProvider>
      <a
        href="#beranda"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-cream focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-espresso"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <SpecialOffer />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
      <div
        aria-hidden="true"
        className="grain-overlay pointer-events-none fixed inset-0 z-[80] opacity-[0.05]"
      />
    </ShopProvider>
  )
}
