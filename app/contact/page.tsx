import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { ContactForm } from '@/components/contact/contact-form'
import { ContactInfo } from '@/components/contact/contact-info'
import { CTASection } from '@/components/cta-section'

export const metadata = {
  title: 'Contact Us - Firm Foundation School',
  description: 'Get in touch with Firm Foundation. Visit us, call us, or send a message. We are here to help.',
}

export default function ContactPage() {
  return (
    <main className="w-full">
      <Header />
      <PageHero title="Contact Us" subtitle="We would love to hear from you. Reach out anytime!" />
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <ContactForm />
          <ContactInfo />
        </div>
      </div>
      <CTASection />
      <Footer />
    </main>
  )
}