import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Features } from '@/components/features'
import { Testimonials } from '@/components/testimonials'
import { CTASection } from '@/components/cta-section'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <main className="w-full">
      <Header />
      <Hero />
      <Features />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  )
}
