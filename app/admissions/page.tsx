import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { AdmissionProcess } from '@/components/admissions/admission-process'
import { Fees } from '@/components/admissions/fees'
import { AdmissionForm } from '@/components/admissions/admission-form'
import { FAQ } from '@/components/admissions/faq'
import { CTASection } from '@/components/cta-section'

export const metadata = {
  title: 'Admissions - Firm Foundation School',
  description: 'Join Firm Foundation. Learn about our admission process, fees, and how to apply.',
}

export default function AdmissionsPage() {
  return (
    <main className="w-full">
      <Header />
      <PageHero title="Admissions" subtitle="Join the Firm Foundation family and give your child the best education" />
      <AdmissionProcess />
      <Fees />
      <AdmissionForm />
      <FAQ />
      <CTASection />
      <Footer />
    </main>
  )
}
