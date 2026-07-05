import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AboutHero } from '@/components/about/about-hero'
import { Mission } from '@/components/about/mission'
import { Timeline } from '@/components/about/timeline'
import { Team } from '@/components/about/team'
import { CTASection } from '@/components/cta-section'

export const metadata = {
  title: 'About Us - Firm Foundation School',
  description: 'Learn about Firm Foundation Nursery and Junior School, our mission, history, and commitment to excellence in education.',
}

export default function AboutPage() {
  return (
    <main className="w-full">
      <Header />
      <AboutHero />
      <Mission />
      <Timeline />
      <Team />
      <CTASection />
      <Footer />
    </main>
  )
}
