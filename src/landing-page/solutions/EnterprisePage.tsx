import { Footer } from "../components/Footer";
import { SimpleCapabilitySection, SimpleDetailSection, SimpleEnterpriseHero, SimpleWorkingWith } from "./EnterpriseSimple";
import {
  integrationSectionItems,
  integrationSectionResources,
  processOptimisationItems,
  securitySectionItems,
  securitySectionResources,
  workflowSectionItems,
  workflowSectionResources,
} from "./enterpriseContent";

const SECURITY_SECTION_ID = "enterprise-grade-security";
const WORKFLOW_SECTION_ID = "workflow-automation";
const INTEGRATION_SECTION_ID = "seamless-integration";
const PROCESS_SECTION_ID = "process-optimisation";
const WORKING_WITH_SECTION_ID = "working-with-axpert";

export function EnterprisePage() {
  return (
    <div className="bg-background text-foreground">
      <main className="isolate">
        <SimpleEnterpriseHero />
        <SimpleCapabilitySection
          tone="light"
          id={SECURITY_SECTION_ID}
          title="Enterprise-grade security"
          description="Meet the strictest security and compliance requirements without slowing down delivery."
          items={securitySectionItems}
          resources={securitySectionResources}
        />
        <SimpleCapabilitySection
          tone="dark"
          id={WORKFLOW_SECTION_ID}
          title="Workflow automation at scale"
          description="Automate multi-department processes across thousands of users without writing a line of code."
          items={workflowSectionItems}
          resources={workflowSectionResources}
        />
        <SimpleCapabilitySection
          tone="light"
          id={INTEGRATION_SECTION_ID}
          title="Seamless system integration"
          description="Connect Axpert to your existing ERP, HRMS, and legacy databases with pre-built connectors and open APIs."
          items={integrationSectionItems}
          resources={integrationSectionResources}
        />
        <SimpleDetailSection
          id={PROCESS_SECTION_ID}
          title="Reduce costs with intelligent process optimisation"
          description="Cut delivery time and operational overhead with reusable components, proactive bottleneck detection, and a governed self-service model built for scale."
          items={processOptimisationItems}
        />
        <SimpleWorkingWith id={WORKING_WITH_SECTION_ID} />
      </main>
      <Footer />
    </div>
  );
}
