import Header from '@/components/sections/Header'
import MarketTicker from '@/components/sections/MarketTicker'
import HeroSection from '@/components/sections/HeroSection'
import MarketIntelligenceSection from '@/components/sections/MarketIntelligenceSection'
import { EditorPicksSection, ExploreTopicsSection } from '@/components/sections/EditorPicksSection'
import GuidesHubSection from '@/components/sections/GuidesHubSection'
import ContentGridSection from '@/components/sections/ContentGridSection'
import { NewsletterSection, CommunityTrustSection } from '@/components/sections/NewsletterSection'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      {/* Fixed header spacer — h-14 (header) + h-8 (ticker) */}
      <div className="h-14" />
      <MarketTicker />
      <HeroSection />
      <MarketIntelligenceSection />
      <EditorPicksSection />
      <ExploreTopicsSection />
      <GuidesHubSection />
      <ContentGridSection />
      <NewsletterSection />
      <CommunityTrustSection />
      <Footer />
    </main>
  )
}
