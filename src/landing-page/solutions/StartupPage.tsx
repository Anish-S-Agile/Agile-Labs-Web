import { Footer } from "../components/Footer";
import { AppsMarketplaceSection } from "./AppsMarketplaceSection";
import { BusinessTypesSection } from "./BusinessTypesSection";
import { EnterpriseFixedNav, type EnterpriseFixedNavItem } from "./EnterpriseFixedNav";
import { FinanceAutomationSection } from "./FinanceAutomationSection";
import { GetStartedSection } from "./GetStartedSection";
import { IntegrationsSection } from "./IntegrationsSection";
import { PartnerNetworkSection } from "./PartnerNetworkSection";
import { PartnerProgrammeSection } from "./PartnerProgrammeSection";
import { QuickstartSection } from "./QuickstartSection";
import { RevOpsDashboardSection } from "./RevOpsDashboardSection";
import { SupportEcosystemSection } from "./SupportEcosystemSection";
import { ScaleSection } from "./ScaleSection";
import { StartupHero } from "./StartupHero";

const BUSINESS_TYPES_ID = "business-types";
const GET_STARTED_ID = "get-started";
const FINANCE_AUTOMATION_ID = "finance-automation";
const SCALE_ID = "scale";
const INTEGRATIONS_ID = "integrations";
const SUPPORT_ID = "support";

// One nav item per major section on the page — same pattern as the
// Enterprise page's fixed nav, but this one stays visible for the rest of
// the page once shown (requireLastVisible={false}) rather than also hiding
// again near the footer.
const fixedNavItems: EnterpriseFixedNavItem[] = [
  { id: BUSINESS_TYPES_ID, label: "Business types" },
  { id: GET_STARTED_ID, label: "Get started" },
  { id: FINANCE_AUTOMATION_ID, label: "Finance automation" },
  { id: SCALE_ID, label: "Scale" },
  { id: INTEGRATIONS_ID, label: "Integrations" },
  { id: SUPPORT_ID, label: "Support" },
];

export function StartupPage() {
  return (
    <div className="bg-background text-foreground">
      <EnterpriseFixedNav items={fixedNavItems} requireLastVisible={false} />
      <main className="isolate">
        <StartupHero />
        <BusinessTypesSection id={BUSINESS_TYPES_ID} />
        <PartnerProgrammeSection />
        <GetStartedSection id={GET_STARTED_ID} />
        <FinanceAutomationSection id={FINANCE_AUTOMATION_ID} />
        <ScaleSection id={SCALE_ID} />
        <IntegrationsSection id={INTEGRATIONS_ID} />
        <QuickstartSection />
        <AppsMarketplaceSection />
        <RevOpsDashboardSection />
        <PartnerNetworkSection />
        <SupportEcosystemSection id={SUPPORT_ID} />
      </main>
      <Footer />
    </div>
  );
}
