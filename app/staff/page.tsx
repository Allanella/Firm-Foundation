import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { StaffDirectory } from '@/components/staff/staff-directory'
import { CTASection } from '@/components/cta-section'

export const metadata = {
  title: 'Staff - Firm Foundation School',
  description: 'Meet our dedicated team of educators and administrators committed to your child\'s success.',
}

export default function StaffPage() {
  return (
    <main className="w-full">
      <Header />
      <PageHero title="Our Staff" subtitle="Dedicated educators committed to excellence and your child's development" />
      <StaffDirectory />
      <CTASection />
      <Footer />
    </main>
  )
}
