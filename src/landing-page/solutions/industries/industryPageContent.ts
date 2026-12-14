import { Network, ShieldCheck, Workflow, Zap } from "lucide-react";
import type {
  BucketItemContent,
  BucketListingContent,
} from "../EnterpriseBucketSection";
import type { DetailItemContent } from "../EnterpriseDetailGridSection";

// Shared visual configuration for each product screenshot, lifted verbatim
// from enterpriseContent.ts's tuned crop values (imageSize/imagePosition were
// hand-fitted to each source image's own proportions — reused as-is here
// rather than re-derived per sector). Only the surrounding title/description/
// links copy varies by sector below.
const RBAC_IMAGE = {
  imageSrc: "/assets/enterprise/rbac.png",
  imageSize: "auto 112%",
  imagePosition: "center",
  imageRevealDirection: "right" as const,
};
const CLOUD_IMAGE = {
  imageSrc: "/assets/enterprise/cloud.png",
  imageSize: "135% auto",
  imagePosition: "left bottom",
  imageWidthClass: "sm:w-1/2",
  imageRevealDirection: "bottom" as const,
};
const COMPLIANCE_IMAGE = {
  imageSrc: "/assets/enterprise/bmrcl.png",
  layout: "overlay" as const,
  imageSize: "cover",
  imagePosition: "center 55%",
  imageRevealDirection: "right" as const,
};
const WORKFLOW_BUILDER_IMAGE = {
  imageSrc: "/assets/enterprise/visual-builder.png",
  imageSize: "auto 220%",
  imagePosition: "left top",
  imageWidthClass: "sm:w-1/2",
  imageRevealDirection: "bottom" as const,
};
const SCALE_IMAGE = {
  imageSrc: "/assets/enterprise/scale-to-thousands.png",
  imageSize: "auto 200%",
  imagePosition: "left top",
  imageWidthClass: "sm:w-1/2",
  imageRevealDirection: "right" as const,
};
const TRIGGER_IMAGE = {
  imageSrc: "/assets/enterprise/trigger-automation.png",
  imageSize: "auto 180%",
  imagePosition: "left top",
  imageWidthClass: "sm:w-1/2",
  imageRevealDirection: "bottom" as const,
};
const CONNECTORS_IMAGE = {
  imageSrc: "/assets/enterprise/connectors.png",
  imageSize: "auto 110%",
  imagePosition: "40% top",
  imageWidthClass: "sm:w-1/2",
  imageRevealDirection: "right" as const,
};
const REST_API_IMAGE = {
  imageSrc: "/assets/enterprise/rest-api.png",
  layout: "overlay" as const,
  imageSize: "cover",
  imagePosition: "center top",
  imageRevealDirection: "bottom" as const,
};
const BYOD_IMAGE = {
  imageSrc: "/assets/enterprise/bring-your-own-data.png",
  layout: "overlay" as const,
  imageSize: "cover",
  imagePosition: "center top",
  imageRevealDirection: "right" as const,
};

// Reused platform-wide stats (same figures already shown on the Enterprise
// page's resource rails) — not sector-specific claims, so safe to repeat.
const UPTIME_STAT: BucketListingContent = {
  type: "Stat",
  stat: "99.9%",
  title: "Platform uptime SLA for enterprise deployments",
  href: "#",
};
const WORKFLOWS_STAT: BucketListingContent = {
  type: "Stat",
  stat: "1.2M+",
  title: "Workflows automated on Axpert every year",
  href: "#",
};
const CONNECTORS_STAT: BucketListingContent = {
  type: "Stat",
  stat: "50+",
  title: "Pre-built connectors available out of the box",
  href: "#",
};

export type IndustryBucketSectionContent = {
  id: string;
  title: string;
  description: string;
  items: BucketItemContent[];
  resources: BucketListingContent[];
};

export type IndustryPageContent = {
  primaryBucket: IndustryBucketSectionContent;
  integrationBucket: IndustryBucketSectionContent;
  outcomes: {
    id: string;
    title: string;
    description: string;
    items: DetailItemContent[];
  };
};

function integrationBucket(
  sectorNoun: string,
  systemsNoun: string,
  guideVariant: 1 | 2 | 3,
): IndustryBucketSectionContent {
  return {
    id: "integrations",
    title: "Connect to the systems your teams already use",
    description: `Sync with your existing ${systemsNoun} instead of replacing them.`,
    items: [
      {
        title: "Pre-built connectors",
        description: `Sync data with your existing ${systemsNoun} out of the box — no custom middleware needed.`,
        links: [
          { label: "Connectors", href: "#" },
          { label: "Data sync", href: "#" },
        ],
        ...CONNECTORS_IMAGE,
      },
      {
        title: "Open REST APIs",
        description:
          "Build custom integrations with a fully documented API and webhook events for every workflow.",
        links: [
          { label: "API reference", href: "#" },
          { label: "Webhooks", href: "#" },
        ],
        ...REST_API_IMAGE,
      },
      {
        title: "Bring your own data",
        description:
          "Connect legacy and on-premise databases directly, keeping data residency requirements intact.",
        links: [
          { label: "Legacy databases", href: "#" },
          { label: "Data residency", href: "#" },
        ],
        ...BYOD_IMAGE,
      },
    ],
    resources: [
      {
        type: "Guide",
        title: `How ${sectorNoun} teams integrate Axpert with their existing stack`,
        href: "#",
        guideVariant,
      },
      WORKFLOWS_STAT,
      CONNECTORS_STAT,
    ],
  };
}

function outcomesGrid(
  sectorNoun: string,
  appNoun: string,
  processNoun: string,
): DetailItemContent[] {
  return [
    {
      icon: Zap,
      title: "Faster time to value",
      description: [
        { text: `Launch new ${appNoun} in weeks with reusable ` },
        { text: "component libraries", href: "#" },
        { text: " and " },
        { text: "pre-built templates", href: "#" },
        { text: " that cut delivery time significantly." },
      ],
      ctaLabel: "Learn more",
      href: "#",
    },
    {
      icon: Workflow,
      title: "Intelligent process optimisation",
      description: [
        { text: `Continuously surface bottlenecks in ${processNoun} with ` },
        { text: "workflow analytics", href: "#" },
        { text: " and get automatic suggestions based on real usage patterns." },
      ],
      ctaLabel: "See how",
      href: "#",
    },
    {
      icon: Network,
      title: "Ecosystem and partner network",
      description: [
        { text: "Tap into a growing network of " },
        { text: "implementation partners", href: "#" },
        { text: " and " },
        { text: `${sectorNoun} templates`, href: "#" },
        { text: " to accelerate your rollout." },
      ],
      ctaLabel: "Learn more",
      href: "#",
    },
    {
      icon: ShieldCheck,
      title: "Governed self-service",
      description: [
        {
          text: "Let business teams build safely within guardrails set by IT, with ",
        },
        { text: "approval workflows", href: "#" },
        { text: " and access controls built in." },
      ],
      ctaLabel: "See how",
      href: "#",
    },
  ];
}

export const industryPageContent: Record<string, IndustryPageContent> = {
  healthcare: {
    primaryBucket: {
      id: "security-compliance",
      title: "Security and compliance for patient data",
      description:
        "Meet healthcare data protection requirements without slowing down clinical teams.",
      items: [
        {
          title: "Role-based access to patient records",
          description:
            "Give clinical, billing, and admin staff exactly the access they need, with granular roles and a full audit trail on every record.",
          links: [
            { label: "Access control", href: "#" },
            { label: "Audit trails", href: "#" },
            { label: "Single sign-on", href: "#" },
          ],
          ...RBAC_IMAGE,
        },
        {
          title: "Deploy on your terms",
          description:
            "Run Axpert in the cloud, on-premise, or in a private cloud across every hospital site — the same platform, with no compromise on security.",
          links: [
            { label: "Cloud", href: "#" },
            { label: "On-premise", href: "#" },
            { label: "Private cloud", href: "#" },
          ],
          ...CLOUD_IMAGE,
        },
        {
          title: "Built for regulated care",
          description:
            "Meet data residency and compliance requirements across multi-site hospital networks.",
          links: [
            { label: "Compliance", href: "#" },
            { label: "Data residency", href: "#" },
          ],
          ...COMPLIANCE_IMAGE,
        },
      ],
      resources: [
        {
          type: "Guide",
          title: "A practical guide to rolling out low-code across clinical teams",
          href: "#",
          guideVariant: 1,
        },
        {
          type: "Case study",
          title: "Kauvery Hospital digitises patient records and hospital operations with Axpert",
          href: "#",
          logoSrc: "/assets/logos/kavery.jpg",
        },
        UPTIME_STAT,
      ],
    },
    integrationBucket: integrationBucket("hospital", "HMIS, billing, and lab systems", 3),
    outcomes: {
      id: "outcomes",
      title: "Why healthcare teams choose Axpert",
      description:
        "Built to keep clinical and administrative operations moving, without adding overhead for IT.",
      items: outcomesGrid("healthcare", "patient-facing and back-office applications", "admissions, billing, and discharge"),
    },
  },

  "government-defence": {
    primaryBucket: {
      id: "security-compliance",
      title: "Security and compliance built for the public sector",
      description:
        "Meet the strictest audit and data-residency requirements without slowing down citizen services.",
      items: [
        {
          title: "Role-based access control",
          description:
            "Give every department exactly the access they need, with granular roles, full audit trails, and single sign-on.",
          links: [
            { label: "Access control", href: "#" },
            { label: "Audit trails", href: "#" },
            { label: "Single sign-on", href: "#" },
          ],
          ...RBAC_IMAGE,
        },
        {
          title: "Deploy on your terms",
          description:
            "Run Axpert in the cloud, on-premise, or in a private cloud — the same platform, with no compromise on your security posture.",
          links: [
            { label: "Cloud", href: "#" },
            { label: "On-premise", href: "#" },
            { label: "Private cloud", href: "#" },
          ],
          ...CLOUD_IMAGE,
        },
        {
          title: "Built for regulated industries",
          description:
            "Meet data residency and compliance requirements for government and defence deployments.",
          links: [
            { label: "Compliance", href: "#" },
            { label: "Data residency", href: "#" },
          ],
          ...COMPLIANCE_IMAGE,
        },
      ],
      resources: [
        {
          type: "Guide",
          title: "A practical guide to rolling out low-code across regulated teams",
          href: "#",
          guideVariant: 1,
        },
        {
          type: "Case study",
          title: "Government of Rajasthan secures citizen data while scaling to 30+ departments",
          href: "#",
          logoSrc: "/assets/enterprise/rajasthan-logo.png",
        },
        UPTIME_STAT,
      ],
    },
    integrationBucket: {
      ...integrationBucket("agency", "legacy and departmental systems", 3),
      resources: [
        {
          type: "Guide",
          title: "How government teams integrate Axpert with their existing stack",
          href: "#",
          guideVariant: 3,
        },
        {
          type: "Case study",
          title: "Government of Goa unifies 12 legacy systems onto a single Axpert integration layer",
          href: "#",
          logoSrc: "/assets/enterprise/goa-logo.png",
        },
        CONNECTORS_STAT,
      ],
    },
    outcomes: {
      id: "outcomes",
      title: "Why government & defence teams choose Axpert",
      description:
        "Built to modernise citizen services and internal operations without a large rebuild.",
      items: outcomesGrid("public-sector", "citizen-facing and internal applications", "approvals and case processing"),
    },
  },

  "workforce-people-services": {
    primaryBucket: {
      id: "workflow-automation",
      title: "Automate workforce operations at scale",
      description:
        "Run payroll, attendance, and people workflows across every branch without writing a line of code.",
      items: [
        {
          title: "Visual workflow builder",
          description:
            "Design approval chains, escalations, and business rules for HR and payroll with a drag-and-drop builder — no developers required.",
          links: [
            { label: "Workflow builder", href: "#" },
            { label: "Approval chains", href: "#" },
            { label: "Business rules", href: "#" },
          ],
          ...WORKFLOW_BUILDER_IMAGE,
        },
        {
          title: "Scale to thousands of employees",
          description:
            "Run the same payroll and attendance workflow across every branch location, with role-based routing and audit-ready history.",
          links: [
            { label: "Multi-branch rollout", href: "#" },
            { label: "Audit history", href: "#" },
          ],
          ...SCALE_IMAGE,
        },
        {
          title: "Trigger automation from anywhere",
          description:
            "Kick off workforce workflows from forms, APIs, scheduled jobs, or events in your existing HR systems.",
          links: [
            { label: "Triggers", href: "#" },
            { label: "Scheduled jobs", href: "#" },
            { label: "Event automation", href: "#" },
          ],
          ...TRIGGER_IMAGE,
        },
      ],
      resources: [
        {
          type: "Guide",
          title: "How workforce and people-services teams cut approval times from weeks to hours",
          href: "#",
          guideVariant: 2,
        },
        {
          type: "Case study",
          title: "Quess Corp streamlines workforce operations for thousands of employees on Axpert",
          href: "#",
          logoSrc: "/assets/logos/quess.jpg",
        },
        WORKFLOWS_STAT,
      ],
    },
    integrationBucket: integrationBucket("workforce", "HRMS and payroll systems", 3),
    outcomes: {
      id: "outcomes",
      title: "Why workforce & people-services teams choose Axpert",
      description:
        "Built to run payroll, attendance, and workforce operations across every branch location.",
      items: outcomesGrid("workforce", "onboarding and payroll applications", "attendance and payroll processing"),
    },
  },

  pharmaceuticals: {
    primaryBucket: {
      id: "security-compliance",
      title: "Compliance built into every branch",
      description:
        "Keep distribution, inventory, and compliance in sync across a pan-India supply chain.",
      items: [
        {
          title: "Role-based access control",
          description:
            "Give every branch and distributor exactly the access they need, with granular roles and a full audit trail.",
          links: [
            { label: "Access control", href: "#" },
            { label: "Audit trails", href: "#" },
            { label: "Single sign-on", href: "#" },
          ],
          ...RBAC_IMAGE,
        },
        {
          title: "Deploy on your terms",
          description:
            "Run Axpert in the cloud, on-premise, or in a private cloud across every distribution branch — no compromise on compliance.",
          links: [
            { label: "Cloud", href: "#" },
            { label: "On-premise", href: "#" },
            { label: "Private cloud", href: "#" },
          ],
          ...CLOUD_IMAGE,
        },
        {
          title: "Built for regulated distribution",
          description:
            "Meet compliance and data-residency requirements across a pan-India pharmaceutical supply chain.",
          links: [
            { label: "Compliance", href: "#" },
            { label: "Data residency", href: "#" },
          ],
          ...COMPLIANCE_IMAGE,
        },
      ],
      resources: [
        {
          type: "Guide",
          title: "A practical guide to compliance-ready low-code for pharma distribution",
          href: "#",
          guideVariant: 1,
        },
        {
          type: "Case study",
          title: "Prince Pharma manages pan-India distribution and compliance tracking with Axpert",
          href: "#",
          logoSrc: "/assets/logos/prince.jpg",
        },
        UPTIME_STAT,
      ],
    },
    integrationBucket: integrationBucket("distribution", "inventory and ERP systems", 3),
    outcomes: {
      id: "outcomes",
      title: "Why pharmaceutical distributors choose Axpert",
      description:
        "Built to keep a pan-India distribution network compliant and in sync.",
      items: outcomesGrid("pharmaceutical", "distribution and compliance applications", "inventory and compliance tracking"),
    },
  },

  "retail-distribution": {
    primaryBucket: {
      id: "workflow-automation",
      title: "Automate retail operations at scale",
      description:
        "Track inventory and run outlet operations across your network without writing a line of code.",
      items: [
        {
          title: "Visual workflow builder",
          description:
            "Design stock-replenishment, approval, and store-ops rules with a drag-and-drop builder — no developers required.",
          links: [
            { label: "Workflow builder", href: "#" },
            { label: "Approval chains", href: "#" },
            { label: "Business rules", href: "#" },
          ],
          ...WORKFLOW_BUILDER_IMAGE,
        },
        {
          title: "Scale to a large outlet network",
          description:
            "Run the same inventory and ops workflow across every outlet, with role-based routing and audit-ready history.",
          links: [
            { label: "Multi-outlet rollout", href: "#" },
            { label: "Audit history", href: "#" },
          ],
          ...SCALE_IMAGE,
        },
        {
          title: "Trigger automation from anywhere",
          description:
            "Kick off restocking or fulfilment workflows from forms, APIs, scheduled jobs, or events in your existing systems.",
          links: [
            { label: "Triggers", href: "#" },
            { label: "Scheduled jobs", href: "#" },
            { label: "Event automation", href: "#" },
          ],
          ...TRIGGER_IMAGE,
        },
      ],
      resources: [
        {
          type: "Guide",
          title: "How retail and distribution teams cut approval times from weeks to hours",
          href: "#",
          guideVariant: 2,
        },
        {
          type: "Case study",
          title: "KSBCL tracks real-time inventory across its retail outlet network with Axpert",
          href: "#",
          logoSrc: "/assets/logos/ksbcl.png",
        },
        WORKFLOWS_STAT,
      ],
    },
    integrationBucket: integrationBucket("retail", "inventory and point-of-sale systems", 3),
    outcomes: {
      id: "outcomes",
      title: "Why retail & distribution teams choose Axpert",
      description:
        "Built to track inventory and run outlet operations across a growing network.",
      items: outcomesGrid("retail", "inventory and outlet-ops applications", "stock replenishment and fulfilment"),
    },
  },

  "banking-financial-services": {
    primaryBucket: {
      id: "security-compliance",
      title: "Security and compliance for financial services",
      description:
        "Automate lending and compliance checks without replacing your core banking systems.",
      items: [
        {
          title: "Role-based access control",
          description:
            "Give every branch and team exactly the access they need, with granular roles, full audit trails, and single sign-on.",
          links: [
            { label: "Access control", href: "#" },
            { label: "Audit trails", href: "#" },
            { label: "Single sign-on", href: "#" },
          ],
          ...RBAC_IMAGE,
        },
        {
          title: "Deploy on your terms",
          description:
            "Run Axpert in the cloud, on-premise, or in a private cloud across every branch — no compromise on your security posture.",
          links: [
            { label: "Cloud", href: "#" },
            { label: "On-premise", href: "#" },
            { label: "Private cloud", href: "#" },
          ],
          ...CLOUD_IMAGE,
        },
        {
          title: "Built for regulated finance",
          description:
            "Meet compliance and data-residency requirements across multi-branch banking operations.",
          links: [
            { label: "Compliance", href: "#" },
            { label: "Data residency", href: "#" },
          ],
          ...COMPLIANCE_IMAGE,
        },
      ],
      resources: [
        {
          type: "Guide",
          title: "A practical guide to compliance-ready low-code for financial services",
          href: "#",
          guideVariant: 1,
        },
        UPTIME_STAT,
        WORKFLOWS_STAT,
      ],
    },
    integrationBucket: integrationBucket("bank", "core banking and finance systems", 3),
    outcomes: {
      id: "outcomes",
      title: "Why banking & financial services teams choose Axpert",
      description:
        "Built to automate lending and multi-branch operations without replacing your core systems.",
      items: outcomesGrid("banking", "loan-processing and compliance applications", "loan approvals and compliance checks"),
    },
  },

  saas: {
    primaryBucket: {
      id: "workflow-automation",
      title: "Automate customer lifecycle workflows",
      description:
        "Build onboarding, billing, and support workflows that scale with your product.",
      items: [
        {
          title: "Visual workflow builder",
          description:
            "Design onboarding, billing, and support-escalation rules with a drag-and-drop builder — no developers required.",
          links: [
            { label: "Workflow builder", href: "#" },
            { label: "Approval chains", href: "#" },
            { label: "Business rules", href: "#" },
          ],
          ...WORKFLOW_BUILDER_IMAGE,
        },
        {
          title: "Scale with your customer base",
          description:
            "Run the same onboarding and billing workflow as your customer base grows, with role-based routing and audit-ready history.",
          links: [
            { label: "Multi-tenant rollout", href: "#" },
            { label: "Audit history", href: "#" },
          ],
          ...SCALE_IMAGE,
        },
        {
          title: "Trigger automation from anywhere",
          description:
            "Kick off onboarding or billing workflows from forms, APIs, scheduled jobs, or events in your product.",
          links: [
            { label: "Triggers", href: "#" },
            { label: "Scheduled jobs", href: "#" },
            { label: "Event automation", href: "#" },
          ],
          ...TRIGGER_IMAGE,
        },
      ],
      resources: [
        {
          type: "Guide",
          title: "How SaaS teams cut onboarding and support turnaround from weeks to hours",
          href: "#",
          guideVariant: 2,
        },
        WORKFLOWS_STAT,
        CONNECTORS_STAT,
      ],
    },
    integrationBucket: integrationBucket("product", "billing and support tools", 3),
    outcomes: {
      id: "outcomes",
      title: "Why SaaS teams choose Axpert",
      description:
        "Built to ship customer onboarding, billing, and support workflows without a large engineering team.",
      items: outcomesGrid("SaaS", "onboarding and billing applications", "onboarding and support escalations"),
    },
  },

  "e-commerce": {
    primaryBucket: {
      id: "workflow-automation",
      title: "Automate fulfilment across every channel",
      description:
        "Manage inventory, order fulfilment, and multi-channel sales from one connected system.",
      items: [
        {
          title: "Visual workflow builder",
          description:
            "Design order-routing, fulfilment, and returns rules with a drag-and-drop builder — no developers required.",
          links: [
            { label: "Workflow builder", href: "#" },
            { label: "Approval chains", href: "#" },
            { label: "Business rules", href: "#" },
          ],
          ...WORKFLOW_BUILDER_IMAGE,
        },
        {
          title: "Scale across every channel",
          description:
            "Run the same inventory and fulfilment workflow across every sales channel, with role-based routing and audit-ready history.",
          links: [
            { label: "Multi-channel rollout", href: "#" },
            { label: "Audit history", href: "#" },
          ],
          ...SCALE_IMAGE,
        },
        {
          title: "Trigger automation from anywhere",
          description:
            "Kick off fulfilment or restocking workflows from forms, APIs, scheduled jobs, or events in your storefront.",
          links: [
            { label: "Triggers", href: "#" },
            { label: "Scheduled jobs", href: "#" },
            { label: "Event automation", href: "#" },
          ],
          ...TRIGGER_IMAGE,
        },
      ],
      resources: [
        {
          type: "Guide",
          title: "How e-commerce teams cut fulfilment turnaround from days to hours",
          href: "#",
          guideVariant: 2,
        },
        WORKFLOWS_STAT,
        CONNECTORS_STAT,
      ],
    },
    integrationBucket: integrationBucket("storefront", "inventory, payments, and shipping systems", 3),
    outcomes: {
      id: "outcomes",
      title: "Why e-commerce teams choose Axpert",
      description:
        "Built to manage inventory, fulfilment, and multi-channel sales as you scale your storefront.",
      items: outcomesGrid("e-commerce", "storefront and fulfilment applications", "order routing and returns"),
    },
  },
};
