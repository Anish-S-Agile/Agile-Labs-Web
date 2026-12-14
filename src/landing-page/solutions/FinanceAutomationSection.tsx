import type {
  BucketItemContent,
  BucketListingContent,
} from "./EnterpriseBucketSection";
import { EnterpriseBucketSection } from "./EnterpriseBucketSection";

/**
 * Reuses the same bucket-section design already built for the Enterprise
 * page's "Workflow automation at scale" section — Axpert doesn't have
 * Stripe's billing/tax/revenue-recognition products, so the copy here is
 * about the general finance/ops workflows Axpert's automation engine
 * actually supports. Images are left empty (see note on EnterpriseBucketSection's
 * BucketItemContent) for real screenshots to be dropped in later. The
 * "1.2M+" stat reuses the same figure already published on the Enterprise
 * page's ticker, not a new claim.
 */

const items: BucketItemContent[] = [
  {
    title: "Power flexible approval workflows",
    description:
      "Configure multi-step approval chains — for expenses, purchase orders, or vendor onboarding — without writing code.",
    links: [{ label: "Workflow Automation", href: "#" }],
    imageWidthClass: "sm:w-1/2",
    imageSrc: "/assets/approval-workflows-card.png",
    imageRevealDirection: "right",
  },
  {
    title: "Automate compliance checks",
    description:
      "Automatically validate records against your own compliance rules across regions and departments.",
    links: [{ label: "Custom Data Sources", href: "#" }],
    imageWidthClass: "sm:w-1/2",
    imageSrc: "/assets/compliance-checks-card.png",
    imageRevealDirection: "bottom",
  },
  {
    title: "Close reports faster with real-time insights",
    description:
      "Consolidate data across systems and generate custom reports without waiting on IT.",
    links: [
      { label: "Reporting", href: "#" },
      { label: "Custom Data Sources", href: "#" },
    ],
    imageWidthClass: "sm:w-1/2",
    imageSrc: "/assets/real-time-insights-card.png",
    imageRevealDirection: "right",
  },
];

const resources: BucketListingContent[] = [
  {
    type: "Case study",
    title: "Quess Corp consolidates workforce operations onto Axpert",
    href: "#",
    logoSrc: "/assets/logos/quess.jpg",
  },
  {
    type: "Stat",
    title: "Workflows automated on Axpert every year",
    href: "#",
    stat: "1.2M+",
  },
];

export function FinanceAutomationSection({ id }: { id?: string }) {
  return (
    <EnterpriseBucketSection
      id={id}
      title="Automate finance and operations workflows"
      description="Streamline approvals, compliance, and reporting so your finance team moves faster."
      items={items}
      resources={resources}
    />
  );
}
