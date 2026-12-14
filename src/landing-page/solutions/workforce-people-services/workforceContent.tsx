import type { ReactNode } from "react";
import {
  BrowserWithCodeIcon,
  ChatBubblesIcon,
  GlobeWithBlockIcon,
  GlobeWithPersonIcon,
} from "../../components/BlendIcons";

/**
 * Real Axpert content only — no invented customers, quotes, awards, or
 * partner names. The hero/logo-strip copy reuses the already-approved
 * workforce-people-services entry from industrySolutions.ts directly (same
 * source HealthcareHero.tsx/GovDefenceHero.tsx draw from).
 */
export type DetailItem = {
  icon: ReactNode;
  title: string;
  body: string;
};

// The reference's "Why Stripe" here is 4 plain detail blocks (not a 4-stat
// number grid like Healthcare/GovDefence) — reused real Axpert dev-guide
// primitives (Rules engine, Barcode/QR scanner, Configuration Studio,
// access control), reframed for workforce operations.
export const whyAxpertItems: DetailItem[] = [
  {
    icon: <GlobeWithBlockIcon />,
    title: "Automate payroll cycles",
    body: "Axpert's rules engine calculates pay, deductions, and approvals automatically, cutting manual payroll processing time.",
  },
  {
    icon: <ChatBubblesIcon />,
    title: "Track attendance anywhere",
    body: "Barcode and QR scan-to-fill fields let staff check in and out from any branch, with no separate hardware to install.",
  },
  {
    icon: <BrowserWithCodeIcon />,
    title: "Configure without code",
    body: "Axpert's Configuration Studio lets operations teams build and adjust workforce forms and workflows without engineering time.",
  },
  {
    icon: <GlobeWithPersonIcon />,
    title: "Keep employee data secure",
    body: "Role-based access control gives HR, payroll, and site managers exactly the visibility they need, with a full audit trail.",
  },
];

export type UseCaseItem = {
  icon: ReactNode;
  title: string;
  body: string;
  linkLabel: string;
  accentColors: [string, string];
  imageSrc?: string;
};

// Same real Axpert platform primitives used elsewhere on the site
// (developerGuideContent.ts), reframed for workforce operations rather
// than invented for this page.
export const useCaseItems: UseCaseItem[] = [
  {
    icon: <GlobeWithBlockIcon />,
    title: "Customise how you track work",
    body: "Set up shift schedules, leave calendars, and attendance rules for any branch, role, or shift pattern.",
    linkLabel: "Explore scheduling",
    accentColors: ["#F47920", "#0A0E27"],
    imageSrc: "/assets/bento/data-tstruct.jpg",
  },
  {
    icon: <GlobeWithPersonIcon />,
    title: "Report on workforce data instantly",
    body: "Grid-based views and SQL-driven reports give operations and finance teams real-time visibility into headcount and cost.",
    linkLabel: "Explore reporting",
    accentColors: ["#93C5FD", "#0A0E27"],
    imageSrc: "/assets/bento/dashboard.jpg",
  },
  {
    icon: <BrowserWithCodeIcon />,
    title: "Move workforce data in bulk",
    body: "Import and export employee, payroll, and attendance records in bulk when onboarding new branches or migrating systems.",
    linkLabel: "Explore data tools",
    accentColors: ["#F47920", "#93C5FD"],
    imageSrc: "/assets/bento/data-genmap.jpg",
  },
  {
    icon: <ChatBubblesIcon />,
    title: "Connect to the systems you already run",
    body: "Sync data with existing HR, payroll, and finance systems using Axpert's REST APIs.",
    linkLabel: "Explore integrations",
    accentColors: ["#FDE0C4", "#F47920"],
    imageSrc: "/assets/enterprise/rest-api.png",
  },
];

// Real, already-published case study (now in resourcesContent.ts) — not a
// fabricated quote. The reference's "Customer spotlight" is itself a
// company-level case-study card (title + 2 stat callouts + products-used
// list + "Read story" link), not a personal quote — the same shape as
// Axpert's own real, already-published Quess Corp numbers below.
export const spotlight = {
  logo: "/assets/logos/quess.jpg",
  image: "/assets/case-studies/quess.webp",
  title: "Quess Corp consolidates workforce operations onto Axpert.",
  stats: [
    { value: "50+", label: "branch locations" },
    { value: "10,000+", label: "employees managed" },
  ],
  products: "Workforce Solutions, Access Control, Custom Data Sources",
  ctaLabel: "Read story",
};

export type IndustryUseCaseItem = {
  title: string;
  body: string;
  logos?: { name: string; src: string }[];
};

// The reference's "Industry use cases" carousel has 5 named sub-segments
// (each with a small logo row of real customers in that segment) —
// reframed here as genuine workforce/people-services categories rather
// than any fabricated company names, matching the same count.
export const industryUseCaseItems: IndustryUseCaseItem[] = [
  {
    title: "Staffing and recruitment agencies",
    body: "Manage contractor onboarding, timesheets, and payroll across multiple client sites from one workspace.",
  },
  {
    title: "BPOs and shared service centres",
    body: "Run attendance, shift scheduling, and payroll for large, always-on workforces across multiple locations.",
    logos: [{ name: "Quess Corp", src: "/assets/logos/quess.jpg" }],
  },
  {
    title: "Retail and hospitality chains",
    body: "Track attendance and manage staffing across dozens of branch locations, with centralised oversight.",
  },
  {
    title: "Facilities and security services",
    body: "Coordinate shift-based workforces across client sites, with role-based access for site supervisors.",
  },
  {
    title: "Construction and industrial workforce",
    body: "Manage site-based attendance and payroll for large contractor workforces across multiple project sites.",
  },
];

// No verified Axpert consulting/technology partners for this sector yet —
// generic placeholder labels (not real firm names), same convention as
// GovDefencePartners.tsx.
export const partnerPlaceholders = [
  "Systems integrator",
  "Payroll partner",
  "Implementation partner",
  "Technology partner",
  "HR consulting partner",
  "Managed services partner",
];

// No real analyst/industry recognition for this sector yet — honest
// "pending" placeholders rather than fabricated awards.
export const industryRecognitionPlaceholders = ["Award pending", "Award pending", "Award pending", "Award pending"];
