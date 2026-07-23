import { MarketingFooter } from "@/components/layout/marketing-footer"
import { MarketingHeader } from "@/components/layout/marketing-header"
import { AboutSection } from "@/features/marketing/components/about-section"
import { CtaSection } from "@/features/marketing/components/cta-section"
import { HeroSection } from "@/features/marketing/components/hero-section"
import { ProblemSection } from "@/features/marketing/components/problem-section"
import { SolutionSection } from "@/features/marketing/components/solution-section"

export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col">
      <MarketingHeader />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <AboutSection />
        <CtaSection />
      </main>

      <MarketingFooter />
    </div>
  )
}
