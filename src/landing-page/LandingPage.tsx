import { DevelopersSection } from "./components/DevelopersSection";
import { EconomicInfrastructureBanner } from "./components/EconomicInfrastructureBanner";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { HomeDualCtaSection } from "./components/HomeDualCtaSection";
import { LeadershipTeamSection } from "./components/LeadershipTeamSection";
import { ReviewBadgesSection } from "./components/ReviewBadgesSection";
import { SchemaMarkup } from "./components/SchemaMarkup";
import { SectionFrame } from "./components/SectionFrame";
import { SocialProofPopup } from "./components/SocialProofPopup";
import { StatsSection } from "./components/StatsSection";
import { TechCapabilitiesSection } from "./components/TechCapabilitiesSection";
import { Testimonials } from "./components/Testimonials";
import { ValuePropsSection } from "./components/ValuePropsSection";
import { WhyDigitalPlatformSection } from "./components/WhyDigitalPlatformSection";
import { testimonials } from "./testimonialsAndFaqContent";

export function LandingPage() {
  return (
    <div className="bg-background text-foreground">
      <SchemaMarkup />
      <main className="isolate">
        <Hero />
        <ValuePropsSection />
        <StatsSection />
        <EconomicInfrastructureBanner />
        <LeadershipTeamSection />
        <SectionFrame>
          <Testimonials testimonials={testimonials} />
        </SectionFrame>
        <ReviewBadgesSection />
        <TechCapabilitiesSection />
        <WhyDigitalPlatformSection />
        <DevelopersSection />
        <HomeDualCtaSection />
      </main>
      <Footer />
      <SocialProofPopup testimonials={testimonials} />
    </div>
  );
}
