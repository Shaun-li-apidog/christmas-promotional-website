import { SnowEffect } from "@/components/snow-effect"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { PrizesSection } from "@/components/prizes-section"
import { TimelineSection } from "@/components/timeline-section"
import { CTASection } from "@/components/cta-section"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <SnowEffect />
      <HeroSection />
      <FeaturesSection />
      <PrizesSection />
      <TimelineSection />
      <CTASection />
    </main>
  )
}
