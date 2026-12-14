import { Footer } from "../components/Footer";
import { GovDefenceCta } from "./government-defence/GovDefenceCta";
import { GovDefenceHero } from "./government-defence/GovDefenceHero";
import { GovDefenceLogoStrip } from "./government-defence/GovDefenceLogoStrip";
import { GovDefenceOpportunity } from "./government-defence/GovDefenceOpportunity";
import { GovDefencePartners } from "./government-defence/GovDefencePartners";
import { GovDefenceStats } from "./government-defence/GovDefenceStats";
import { GovDefenceTestimonial } from "./government-defence/GovDefenceTestimonial";
import { GovDefenceUseCases } from "./government-defence/GovDefenceUseCases";
import { GovDefenceWhoWeHelp } from "./government-defence/GovDefenceWhoWeHelp";

export function GovernmentDefencePage() {
  return (
    <div className="bg-background text-foreground">
      <main className="isolate">
        <GovDefenceHero />
        <GovDefenceLogoStrip />
        <GovDefenceOpportunity />
        <GovDefenceStats />
        <GovDefenceUseCases />
        <GovDefenceTestimonial />
        <GovDefenceWhoWeHelp />
        <GovDefencePartners />
        <GovDefenceCta />
      </main>
      <Footer />
    </div>
  );
}
