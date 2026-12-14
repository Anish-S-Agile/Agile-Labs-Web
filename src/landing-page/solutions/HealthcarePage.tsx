import { Footer } from "../components/Footer";
import { HealthcareCta } from "./healthcare/HealthcareCta";
import {
  administratorItems,
  careTeamItems,
  developerItems,
} from "./healthcare/healthcareContent";
import { HealthcareHero } from "./healthcare/HealthcareHero";
import { HealthcareInfrastructure } from "./healthcare/HealthcareInfrastructure";
import { HealthcareLogoStrip } from "./healthcare/HealthcareLogoStrip";
import { HealthcareResources } from "./healthcare/HealthcareResources";
import { HealthcareStats } from "./healthcare/HealthcareStats";
import { SplitDetailSection } from "./healthcare/SplitDetailSection";
import { SystemConnectMockup } from "./healthcare/SystemConnectMockup";

export function HealthcarePage() {
  return (
    <div className="bg-background text-foreground">
      <main className="isolate">
        <HealthcareHero />
        <HealthcareLogoStrip />
        <SplitDetailSection
          eyebrow="For hospital administrators"
          title="Run hospital operations without the overhead"
          description="Give administrators the tools to manage compliance, staffing, and multi-site operations from one platform."
          items={administratorItems}
          theme="dark"
          imageSrc="/assets/HIMS.jpg"
          imageAlt="Hospital information management"
          imageAspectClass="aspect-[4/5]"
        />
        <SplitDetailSection
          eyebrow="For clinical & care teams"
          title="Keep care teams focused on patients, not paperwork"
          description="Automate the administrative work around patient care so clinical staff can spend less time on data entry."
          items={careTeamItems}
          theme="light"
          variant="grid"
        />
        <SplitDetailSection
          eyebrow="For IT & developers"
          title="Connect to the systems your hospital already runs"
          description="Connect Axpert to your existing HMIS, billing, and lab systems with pre-built connectors and open APIs."
          items={developerItems}
          theme="dark"
          imageSlot={<SystemConnectMockup />}
          imageAspectClass="aspect-[4/3]"
        />
        <HealthcareInfrastructure />
        <HealthcareStats />
        <HealthcareResources />
        <HealthcareCta />
      </main>
      <Footer />
    </div>
  );
}
