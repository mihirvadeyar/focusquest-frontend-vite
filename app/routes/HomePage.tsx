import HeroSection from "../components/HeroSection";
import FeatureCardsSection from "../components/FeatureCardsSection";
import CTASection from "../components/CTASection";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeatureCardsSection />
      <CTASection />
    </div>
  );
}