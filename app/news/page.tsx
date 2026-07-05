import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { NewsList } from '@/components/news/news-list'
import { CTASection } from '@/components/cta-section'

export const metadata = {
  title: 'News & Updates - Firm Foundation School',
  description: 'Stay informed with the latest news, announcements, and updates from Firm Foundation School.',
}

export default function NewsPage() {
  return (
    <main className="w-full">
      <Header />
      <PageHero title="News & Updates" subtitle="Stay informed with the latest happenings at Firm Foundation" />
      <NewsList />
      <CTASection />
      <Footer />
    </main>
  )
}
