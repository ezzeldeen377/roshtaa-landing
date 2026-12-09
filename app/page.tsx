import { AppShowcaseBanner } from "./components/AppShowcaseBanner";
import { BottomCtaStrip } from "./components/BottomCtaStrip";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { Navbar } from "./components/Navbar";
import { SpecialtiesSection } from "./components/SpecialtiesSection";
import { StatsStrip } from "./components/StatsStrip";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { WhyRoshtaaSection } from "./components/WhyRoshtaaSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FCFCFE]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatsStrip />
        <WhyRoshtaaSection />
        <SpecialtiesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <AppShowcaseBanner />
        <FaqSection />
        <BottomCtaStrip />
      </main>
      <Footer />
    </div>
  );
}
