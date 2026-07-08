import { Navbar } from '@/components/navbar'
import { SmoothScrollProvider } from '@/components/providers'
import { QuoteModalProvider } from '@/components/quote-modal-provider'
import { Hero } from '@/components/hero'
import { TrustedBrands } from '@/components/trusted-brands'
import { Features } from '@/components/features'
import { Services } from '@/components/services'
import { Timeline } from '@/components/timeline'
import { Portfolio } from '@/components/portfolio'
import { Pricing } from '@/components/pricing'
import { Testimonials } from '@/components/testimonials'
import { ContactCTA } from '@/components/contact-cta'
import { FAQ } from '@/components/faq'
import { FloatingCTA } from '@/components/floating-cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <SmoothScrollProvider>
      <QuoteModalProvider>
        <Navbar />
        <main>
          <Hero />
          <TrustedBrands />
          <Features />
          <Services />
          <Timeline />
          <Portfolio />
          <Pricing />
          <Testimonials />
          <ContactCTA />
          <FAQ />
        </main>
        <FloatingCTA />
        <Footer />
      </QuoteModalProvider>
    </SmoothScrollProvider>
  )
}
