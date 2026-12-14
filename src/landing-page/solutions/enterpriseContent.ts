import { Network, ShieldCheck, Workflow, Zap } from "lucide-react";
import type { BucketItemContent, BucketListingContent } from "./EnterpriseBucketSection";
import type { DetailItemContent } from "./EnterpriseDetailGridSection";

export type EnterpriseCapability = {
  title: string;
  description: string;
  imageSrc?: string;
  /** CSS background-position for the image (defaults to "center top"). */
  imagePosition?: string;
  /** CSS background-size (e.g. "auto 220%" to zoom into the top slice of a tall image). Defaults to "cover". */
  imageSize?: string;
};

// Placeholder copy — swap in real capability content/imagery later.
export const enterpriseCapabilities: EnterpriseCapability[] = [
  {
    title: "Enterprise-grade security",
    description:
      "Role-based access, full audit trails, and on-prem or private-cloud deployment options built for governments, hospitals, and banks.",
    imageSrc: "/assets/enterprise/enterprise-security.png",
    imagePosition: "left top",
  },
  {
    title: "Workflow automation at scale",
    description:
      "Automate multi-department processes across thousands of users without writing a line of code.",
    imageSrc: "/assets/enterprise/workflow-automation.png",
    // The bottom two-thirds of this screenshot is a dense SQL code editor
    // that turns illegible at card size — zoom into just the readable top
    // portion (title + ID/Name/Priority fields) instead of showing it all.
    // Anchored fully left (not center) since the title/labels are
    // left-aligned in the source screenshot — anything short of 0% still
    // clipped the title/id text at the left edge.
    imageSize: "auto 220%",
    imagePosition: "0% top",
  },
  {
    title: "Seamless system integration",
    description:
      "Connect Axpert to your existing ERP, HRMS, and legacy databases with pre-built connectors and open APIs.",
    imageSrc: "/assets/enterprise/system-integration.png",
  },
];

export type TickerItem = {
  label: string;
  text: string;
};

// Placeholder ticker copy — swap in real reports/case studies later.
export const enterpriseTickerItems: TickerItem[] = [
  {
    label: "Report",
    text: "Axpert named a Leader in enterprise low-code platforms",
  },
  {
    label: "Case study",
    text: "Government of Rajasthan cuts deployment time by 60%",
  },
  {
    label: "News",
    text: "Enterprises on Axpert automate 1.2M+ workflows a year",
  },
  {
    label: "Story",
    text: "Kauvery Hospital consolidates patient systems onto Axpert",
  },
];

// Deep-dive on the first hero capability card ("Enterprise-grade security").
// Placeholder copy/links — swap in real content later.
export const securitySectionItems: BucketItemContent[] = [
  {
    title: "Role-based access control",
    description:
      "Give every team member exactly the access they need, with granular roles, full audit trails, and single sign-on across your organisation.",
    links: [
      { label: "Access control", href: "#" },
      { label: "Audit trails", href: "#" },
      { label: "Single sign-on", href: "#" },
    ],
    imageSrc: "/assets/enterprise/rbac.png",
    // Source is a phone screenshot (device spans roughly y=260-1650 of a
    // 1920px-tall image) with dead white margin above/below it. Zoomed a
    // bit more than before, and the vertical position shifted down into
    // the source (not "top") so most of the trimmed margin comes off the
    // top rather than the bottom — bigger phone, less empty space above,
    // no crop at the bottom edge.
    imageSize: "auto 112%",
    imagePosition: "center",
    imageRevealDirection: "right",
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
    imageSrc: "/assets/enterprise/cloud.png",
    // Scaled up past 100% width so it fills more of the slot's height —
    // anchored left+bottom (not center) so all the extra width gets
    // trimmed off the right side only, keeping the left edge (tab bar,
    // URL start) intact instead of cropping into it. Widened slot (this
    // card's short description leaves dead space at the default 40% width)
    // makes the same 135% zoom render at a proportionally bigger size too.
    imageSize: "135% auto",
    imagePosition: "left bottom",
    imageWidthClass: "sm:w-1/2",
    imageRevealDirection: "bottom",
  },
  {
    title: "Built for regulated industries",
    description:
      "Meet data residency and compliance requirements for government, healthcare, and financial services deployments.",
    links: [
      { label: "Compliance", href: "#" },
      { label: "Data residency", href: "#" },
    ],
    imageSrc: "/assets/enterprise/bmrcl.png",
    // Overlay layout: image is a bottom-anchored background layer (half the
    // card's height) behind the text/pills, instead of a separate block
    // below them. Zoomed so the visible native slice covers the dashboard's
    // full "Overall Progress" + "Package Wise Progress" section (both
    // gauges and both bar charts) rather than the top of the page (map,
    // timeline) that was showing before and cropping the bottom two charts.
    // At the overlay layout's actual box shape (full card width, half the
    // card's height — very short and wide), a height-driven zoom can't fit
    // both chart rows without leaving blank gaps on the sides. Filled
    // ("cover", no gaps) and framed on the two gauge charts (skipping the
    // map above and the cramped bar-chart labels below) instead, which
    // reads as one clean, deliberate crop rather than an awkward mix.
    layout: "overlay",
    imageSize: "cover",
    imagePosition: "center 55%",
    imageRevealDirection: "right",
  },
];

export const securitySectionResources: BucketListingContent[] = [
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
  {
    type: "Stat",
    stat: "99.9%",
    title: "Platform uptime SLA for enterprise deployments",
    href: "#",
  },
];

// Deep-dive on the second hero capability card ("Workflow automation at scale").
// Placeholder copy/links — swap in real content later.
export const workflowSectionItems: BucketItemContent[] = [
  {
    title: "Visual workflow builder",
    description:
      "Design approval chains, escalations, and business rules with a drag-and-drop builder — no developers required.",
    links: [
      { label: "Workflow builder", href: "#" },
      { label: "Approval chains", href: "#" },
      { label: "Business rules", href: "#" },
    ],
    imageSrc: "/assets/enterprise/visual-builder.png",
    // Source is a near-square screenshot (title + component library grid);
    // the card's image slot is narrower and taller, so zoom in on the
    // top-left (title + first couple of rows of components) rather than
    // showing the whole thing shrunk down and illegible. This card's short
    // description leaves dead space next to a default-width image slot, so
    // widen the slot to eat into that space and reveal more of the
    // screenshot at the same zoom level instead of cropping it away.
    imageSize: "auto 220%",
    imagePosition: "left top",
    imageWidthClass: "sm:w-1/2",
    imageRevealDirection: "bottom",
  },
  {
    title: "Scale to thousands of users",
    description:
      "Run the same workflow across every department and location, with role-based routing and audit-ready history.",
    links: [
      { label: "Multi-department rollout", href: "#" },
      { label: "Audit history", href: "#" },
    ],
    imageSrc: "/assets/enterprise/scale-to-thousands.png",
    // Source is a wide admin table (User Logins); zoomed in modestly and
    // anchored top-left so the title bar plus the first couple of rows'
    // leftmost columns (username, roles) are legible instead of shrinking
    // the whole 5-column table down to illegible text.
    imageSize: "auto 200%",
    imagePosition: "left top",
    imageWidthClass: "sm:w-1/2",
    imageRevealDirection: "right",
  },
  {
    title: "Trigger automation from anywhere",
    description:
      "Kick off workflows from forms, APIs, scheduled jobs, or events in your existing systems.",
    links: [
      { label: "Triggers", href: "#" },
      { label: "Scheduled jobs", href: "#" },
      { label: "Event automation", href: "#" },
    ],
    imageSrc: "/assets/enterprise/trigger-automation.png",
    // Source is a process-builder screen split into a colorful step-flow
    // panel (left ~third) and a dense form-fields panel (right). Zoomed and
    // anchored top-left so only the step-flow panel (title + step badges)
    // shows, matching the crop to that panel's own proportions instead of
    // cropping into the dense form on the right.
    imageSize: "auto 180%",
    imagePosition: "left top",
    imageWidthClass: "sm:w-1/2",
    imageRevealDirection: "bottom",
  },
];

export const workflowSectionResources: BucketListingContent[] = [
  {
    type: "Guide",
    title: "How government teams cut approval times from weeks to hours",
    href: "#",
    guideVariant: 2,
  },
  {
    type: "Case study",
    title: "BMRCL automates ticketing operations across 60+ metro stations",
    href: "#",
    logoSrc: "/assets/enterprise/bmrcl-logo.svg",
  },
  {
    type: "Stat",
    stat: "1.2M+",
    title: "Workflows automated on Axpert every year",
    href: "#",
  },
];

// Deep-dive on the third hero capability card ("Seamless system integration").
// Placeholder copy/links — swap in real content later.
export const integrationSectionItems: BucketItemContent[] = [
  {
    title: "Pre-built connectors",
    description:
      "Sync data with popular ERP, HRMS, and finance systems out of the box — no custom middleware needed.",
    links: [
      { label: "Connectors", href: "#" },
      { label: "Data sync", href: "#" },
    ],
    imageSrc: "/assets/enterprise/connectors.png",
    // Source is a file-manager screenshot; the left nav sidebar is
    // irrelevant, so crop it out entirely and zoom out (rather than in) so
    // as much of the file-browser panel's own width as possible fits in
    // the slot instead of a tightly zoomed sliver of it.
    imageSize: "auto 110%",
    imagePosition: "40% top",
    imageWidthClass: "sm:w-1/2",
    imageRevealDirection: "right",
  },
  {
    title: "Open REST APIs",
    description:
      "Build custom integrations with a fully documented API and webhook events for every workflow.",
    links: [
      { label: "API reference", href: "#" },
      { label: "Webhooks", href: "#" },
    ],
    imageSrc: "/assets/enterprise/rest-api.png",
    // Overlay layout: image is a bottom-anchored background layer (half the
    // card's height) behind the text/pills. Filled ("cover") so the code
    // text renders at full, readable size — top-anchored to keep the most
    // representative lines (route handler + JS/CSS tabs) in frame.
    layout: "overlay",
    imageSize: "cover",
    imagePosition: "center top",
    imageRevealDirection: "bottom",
  },
  {
    title: "Bring your own data",
    description:
      "Connect legacy and on-premise databases directly, keeping data residency requirements intact.",
    links: [
      { label: "Legacy databases", href: "#" },
      { label: "Data residency", href: "#" },
    ],
    imageSrc: "/assets/enterprise/bring-your-own-data.png",
    // Same overlay treatment as the "Open REST APIs" card above.
    layout: "overlay",
    imageSize: "cover",
    imagePosition: "center top",
    imageRevealDirection: "right",
  },
];

export const integrationSectionResources: BucketListingContent[] = [
  {
    type: "Guide",
    title: "A practical guide to integrating Axpert with your existing stack",
    href: "#",
    guideVariant: 3,
  },
  {
    type: "Case study",
    title: "Government of Goa unifies 12 legacy systems onto a single Axpert integration layer",
    href: "#",
    logoSrc: "/assets/enterprise/goa-logo.png",
  },
  {
    type: "Stat",
    stat: "50+",
    title: "Pre-built connectors available out of the box",
    href: "#",
  },
];

// A fourth capability section (not one of the three hero cards) — placeholder
// copy/links, swap in real content later.
export const processOptimisationItems: DetailItemContent[] = [
  {
    icon: Zap,
    title: "Faster time to value",
    description: [
      { text: "Launch new applications in weeks with reusable " },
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
      { text: "Continuously surface bottlenecks with " },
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
      { text: "industry templates", href: "#" },
      { text: " to accelerate your rollout." },
    ],
    ctaLabel: "Learn more",
    href: "#",
  },
  {
    icon: ShieldCheck,
    title: "Governed self-service",
    description: [
      { text: "Let business teams build safely within guardrails set by IT, with " },
      { text: "approval workflows", href: "#" },
      { text: " and access controls built in." },
    ],
    ctaLabel: "See how",
    href: "#",
  },
];
