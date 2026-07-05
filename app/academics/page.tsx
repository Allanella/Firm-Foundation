import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { Programs } from '@/components/academics/programs'
import { Curriculum } from '@/components/academics/curriculum'
import { CoActivities } from '@/components/academics/co-activities'
import { CTASection } from '@/components/cta-section'

export const metadata = {
  title: 'Academics - Firm Foundation School',
  description: 'Explore our comprehensive curriculum, programs, and academic approach focused on holistic development.',
}

export default function AcademicsPage() {
  return (
    <main className="w-full">
      <Header />
      <PageHero title="Our Academics" subtitle="Comprehensive curriculum designed for holistic development and academic excellence" />
      <Programs />
      <Curriculum />
      <CoActivities />
      <CTASection />
      <Footer />
    </main>
  )
}
