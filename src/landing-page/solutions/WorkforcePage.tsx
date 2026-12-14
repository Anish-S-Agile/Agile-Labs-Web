import { Footer } from "../components/Footer";
import { WorkforceCta } from "./workforce-people-services/WorkforceCta";
import { WorkforceHero } from "./workforce-people-services/WorkforceHero";
import { WorkforceIndustryUseCases } from "./workforce-people-services/WorkforceIndustryUseCases";
import { WorkforceLogoStrip } from "./workforce-people-services/WorkforceLogoStrip";
import { WorkforceOpportunity } from "./workforce-people-services/WorkforceOpportunity";
import { WorkforcePartners } from "./workforce-people-services/WorkforcePartners";
import { WorkforceSpotlight } from "./workforce-people-services/WorkforceSpotlight";
import { WorkforceUseCases } from "./workforce-people-services/WorkforceUseCases";
import { WorkforceWhyAxpert } from "./workforce-people-services/WorkforceWhyAxpert";

export function WorkforcePage() {
  return (
    <div className="bg-background text-foreground">
      <main className="isolate">
        <WorkforceHero />
        <WorkforceLogoStrip />
        <WorkforceOpportunity />
        <WorkforceWhyAxpert />
        <WorkforceUseCases />
        <WorkforceSpotlight />
        <WorkforceIndustryUseCases />
        <WorkforcePartners />
        <WorkforceCta />
      </main>
      <Footer />
    </div>
  );
}
