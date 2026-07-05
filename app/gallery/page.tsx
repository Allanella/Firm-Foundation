import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { GalleryGrid } from '@/components/gallery/gallery-grid'
import { CTASection } from '@/components/cta-section'

export const metadata = {
  title: 'Gallery - Firm Foundation School',
  description: 'Explore photos and videos of school life, facilities, and student activities at Firm Foundation.',
}

export default function GalleryPage() {
  return (
    <main className="w-full">
      <Header />
      <PageHero title="School Gallery" subtitle="A glimpse into the vibrant community and activities at Firm Foundation" />
      <GalleryGrid />
      <CTASection />
      <Footer />
    </main>
  )
}
