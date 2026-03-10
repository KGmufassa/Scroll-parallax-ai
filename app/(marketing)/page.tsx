import { FeaturesGrid } from "../components/marketing/FeaturesGrid";
import { FinalCta } from "../components/marketing/FinalCta";
import { HeroSection } from "../components/marketing/HeroSection";
import { HowItWorksTimeline } from "../components/marketing/HowItWorksTimeline";
import { MarketingLayout } from "../layouts/MarketingLayout";

export default function MarketingPage() {
  return (
    <MarketingLayout>
      <HeroSection />
      <FeaturesGrid />
      <HowItWorksTimeline />
      <FinalCta />
    </MarketingLayout>
  );
}
