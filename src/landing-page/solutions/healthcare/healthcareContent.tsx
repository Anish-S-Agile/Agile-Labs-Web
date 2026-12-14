import {
  AreaChartIcon,
  BrowserWithCodeIcon,
  ChatBubblesIcon,
  GlobeWithBlockIcon,
  GlobeWithPersonIcon,
} from "../../components/BlendIcons";
import type { SplitDetailItem } from "./SplitDetailSection";

// Same blended-shape icon set used on the startups page (chat bubbles,
// chart, globe+person, browser+code, globe+block) — generic UI iconography
// reused across sections rather than one-off icons per item, matching how
// the reference page itself reuses a small icon set throughout its site.
export const administratorItems: SplitDetailItem[] = [
  {
    icon: <GlobeWithPersonIcon />,
    title: "Role-based access control",
    body: "Give clinical, billing, and admin staff exactly the access they need, with a full audit trail on every record.",
  },
  {
    icon: <GlobeWithBlockIcon />,
    title: "Manage multi-site networks",
    body: "Run the same workflows across every hospital site, with centralised oversight and local flexibility.",
  },
  {
    icon: <AreaChartIcon />,
    title: "Stay audit-ready",
    body: "Meet healthcare compliance and data-residency requirements without slowing down delivery.",
  },
];

export const careTeamItems: SplitDetailItem[] = [
  {
    icon: <BrowserWithCodeIcon />,
    title: "Visual workflow builder",
    body: "Design admission, referral, and discharge workflows with a drag-and-drop builder — no developers required.",
  },
  {
    icon: <ChatBubblesIcon />,
    title: "Real-time alerts",
    body: "Trigger notifications for critical results, follow-ups, and escalations the moment they happen.",
  },
  {
    icon: <GlobeWithPersonIcon />,
    title: "Built for every care team",
    body: "Scale the same workflows across departments and shifts, with role-based routing built in.",
  },
];

export const developerItems: SplitDetailItem[] = [
  {
    icon: <GlobeWithBlockIcon />,
    title: "Pre-built connectors",
    body: "Sync data with your existing HMIS, billing, and lab systems out of the box.",
  },
  {
    icon: <BrowserWithCodeIcon />,
    title: "Open REST APIs",
    body: "Build custom integrations with a fully documented API and webhook events.",
  },
];

// The reference's bare "Infrastructure" blocks have no icon and no CTA —
// just a title and a paragraph. Content is Axpert's own real platform
// primitives (already documented in developerGuideContent.ts), not invented.
export const infrastructureItems: { title: string; body: string }[] = [
  {
    title: "Configuration Studio",
    body: "Axpert's low-code configuration engine — the same tool used to build every form, workflow, and field on this page, without writing custom code for each hospital deployment.",
  },
  {
    title: "Process engine (PEG)",
    body: "Every workflow above — admissions, referrals, alerts, approvals — runs on Axpert's process engine, the automation layer that ties forms, rules, and notifications together.",
  },
];

// Real Axpert customer logos already used elsewhere (resourcesContent.ts),
// not sector-exclusive to healthcare — shown as a general trust strip.
export const trustLogos = [
  { name: "Kauvery Hospital", src: "/assets/logos/kavery.jpg" },
  { name: "Quess Corp", src: "/assets/logos/quess.jpg" },
  { name: "Government of Rajasthan", src: "/assets/logos/rajasthan.jpg" },
  { name: "Government of Goa", src: "/assets/logos/goa.jpg" },
  { name: "KSBCL", src: "/assets/logos/ksbcl.png" },
  { name: "Prince Pharma", src: "/assets/logos/prince.jpg" },
  { name: "Allsec Technologies", src: "/assets/logos/allsec.jpg" },
  { name: "MyLabs", src: "/assets/logos/mylabs.jpg" },
];

// Same real, already-published figures as the home page's StatsSection —
// not new numbers invented for this page.
export const trustStats = [
  { value: "30+", description: "countries where Axpert applications are deployed" },
  { value: "250+", description: "enterprise clients running mission-critical apps on Axpert" },
  { value: "1,000+", description: "applications built on the Axpert platform" },
  { value: "20+", description: "years of Agile Labs engineering experience" },
];
