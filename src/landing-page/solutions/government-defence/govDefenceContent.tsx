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
 * government-defence entry from industrySolutions.ts directly (same source
 * HealthcareHero.tsx draws from) rather than writing a second, divergent
 * version of the same claims.
 */
export type UseCaseItem = {
  icon: ReactNode;
  title: string;
  body: string;
  linkLabel: string;
  /** Two-colour pair for the card's ambient gradient-glow background — varied per card for visual rhythm, always drawn from Axpert's own palette. */
  accentColors: [string, string];
  /** Real screenshot/diagram, once provided — falls back to the honest "Image pending" placeholder when unset. */
  imageSrc?: string;
};

export const useCaseItems: UseCaseItem[] = [
  {
    icon: <GlobeWithBlockIcon />,
    title: "Automate workflows end-to-end",
    body: "Design permit, approval, and case-management workflows with Axpert's process engine (PEG) — no custom code required.",
    linkLabel: "Explore workflows",
    accentColors: ["#F47920", "#0A0E27"],
    imageSrc: "/assets/government-defence/process-def-gov.png",
  },
  {
    icon: <GlobeWithPersonIcon />,
    title: "Control access and stay audit-ready",
    body: "Give every department exactly the access they need, with a full audit trail on every record and change.",
    linkLabel: "Explore access control",
    accentColors: ["#93C5FD", "#0A0E27"],
    imageSrc: "/assets/governance%20metrics.jpg",
  },
  {
    icon: <BrowserWithCodeIcon />,
    title: "Connect to the systems you already run",
    body: "Sync data with existing legacy, ERP, and case-management systems using pre-built connectors and open REST APIs.",
    linkLabel: "Explore integrations",
    accentColors: ["#F47920", "#93C5FD"],
    imageSrc: "/assets/enterprise/rest-api.png",
  },
  {
    icon: <ChatBubblesIcon />,
    title: "Get real-time alerts on critical activity",
    body: "Trigger notifications for approvals, escalations, and critical events the moment they happen.",
    linkLabel: "Explore alerts",
    accentColors: ["#FDE0C4", "#F47920"],
    imageSrc: "/assets/bento/notifications.jpg",
  },
];

// Same real, already-published figures used on the home page's StatsSection
// and the Healthcare page — not new numbers invented for this page.
export const trustStats = [
  { value: "30+", description: "countries where Axpert applications are deployed" },
  { value: "250+", description: "enterprise clients running mission-critical apps on Axpert" },
  { value: "1,000+", description: "applications built on the Axpert platform" },
  { value: "20+", description: "years of Agile Labs engineering experience" },
];

// Real Axpert logos already used elsewhere (resourcesContent.ts /
// industrySolutions.ts) — not fabricated for this page.
export const trustLogos = [
  { name: "BMRCL", src: "/assets/enterprise/bmrcl-logo.svg" },
  { name: "Government of Goa", src: "/assets/enterprise/goa-logo.png" },
  { name: "Government of Rajasthan", src: "/assets/enterprise/rajasthan-logo.png" },
];

export type WhoWeHelpItem = {
  title: string;
  body: string;
  logos?: { name: string; src: string }[];
};

export const whoWeHelpItems: WhoWeHelpItem[] = [
  {
    title: "State and local government agencies",
    body: "Modernise citizen services and permit workflows with centralised oversight and local flexibility.",
    logos: [
      { name: "Government of Goa", src: "/assets/enterprise/goa-logo.png" },
      { name: "Government of Rajasthan", src: "/assets/enterprise/rajasthan-logo.png" },
    ],
  },
  {
    title: "Defence and law enforcement",
    body: "Run secure, auditable operations with role-based access built in from day one.",
  },
  {
    title: "Public-sector agencies and PSUs",
    body: "Scale the same workflows across departments, sites and shifts.",
    logos: [{ name: "BMRCL", src: "/assets/enterprise/bmrcl-logo.svg" }],
  },
  {
    title: "Government technology platforms",
    body: "Embed Axpert's workflow engine directly into your own platform.",
  },
];

// No verified Axpert consulting/technology partners for this sector yet —
// generic placeholder labels (not real firm names), per explicit direction
// to leave this as placeholder content until real logos are provided.
export const partnerPlaceholders = [
  "Systems integrator",
  "Cloud provider",
  "Implementation partner",
  "Technology partner",
  "Consulting partner",
  "Managed services partner",
];

// No real analyst/industry recognition for this sector yet — honest
// "pending" placeholders rather than fabricated awards (Gartner, Forrester,
// etc. from the reference are Stripe's own real recognitions, not Axpert's).
export const industryRecognitionPlaceholders = [
  "Award pending",
  "Award pending",
  "Award pending",
  "Award pending",
];
