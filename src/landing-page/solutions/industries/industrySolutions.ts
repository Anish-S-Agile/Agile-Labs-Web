// Pure data — no React/JSX/lucide imports. main.wasp.ts imports this file
// directly (not via a `ref`) to build the prerender path list at config-eval
// time, so it must stay free of anything that isn't plain TypeScript data.

export type IndustryLogo = { name: string; src: string };

export type IndustrySolution = {
  slug: string;
  name: string;
  /** Short eyebrow shown above the hero headline, e.g. "For healthcare teams". */
  tagline: string;
  heroHeadline: string;
  /** Shared by the hero subcopy and the "Build for any business type" card. */
  description: string;
  logos: IndustryLogo[];
};

export const industrySolutions: IndustrySolution[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    tagline: "For healthcare & hospital networks",
    heroHeadline: "Run hospital operations without slowing down patient care",
    description:
      "Digitise patient records and hospital operations across multi-site networks, with role-based access built in from day one.",
    logos: [{ name: "Kauvery Hospital", src: "/assets/logos/kavery.jpg" }],
  },
  {
    slug: "government-defence",
    name: "Government & Defence",
    tagline: "For government & public sector",
    heroHeadline: "Modernise citizen services without ripping out what works",
    description:
      "Modernise citizen services and internal operations with secure, audit-ready workflows built for public-sector scale.",
    logos: [
      { name: "BMRCL", src: "/assets/enterprise/bmrcl-logo.svg" },
      { name: "Government of Goa", src: "/assets/enterprise/goa-logo.png" },
      {
        name: "Government of Rajasthan",
        src: "/assets/enterprise/rajasthan-logo.png",
      },
    ],
  },
  {
    slug: "workforce-people-services",
    name: "Workforce & People Services",
    tagline: "For workforce & people services",
    heroHeadline: "Run workforce operations for thousands, from one workspace",
    description:
      "Run payroll, attendance, and workforce operations for thousands of employees across branch locations from one connected workspace.",
    logos: [{ name: "Quess Corp", src: "/assets/logos/quess.jpg" }],
  },
  {
    slug: "pharmaceuticals",
    name: "Pharmaceuticals",
    tagline: "For pharmaceutical distribution",
    heroHeadline: "Keep pharmaceutical distribution compliant at every branch",
    description:
      "Streamline distribution, compliance, and inventory tracking across a pan-India pharmaceutical supply chain.",
    logos: [{ name: "Prince Pharma", src: "/assets/logos/prince.jpg" }],
  },
  {
    slug: "retail-distribution",
    name: "Retail & Distribution",
    tagline: "For retail & distribution",
    heroHeadline: "Manage a growing outlet network without stitching systems together",
    description:
      "Track real-time inventory and manage a large retail outlet network without stitching together multiple systems.",
    logos: [{ name: "KSBCL", src: "/assets/logos/ksbcl.png" }],
  },
  {
    slug: "banking-financial-services",
    name: "Banking & Financial Services",
    tagline: "For banking & financial services",
    heroHeadline: "Automate lending and compliance without replacing your core systems",
    description:
      "Automate loan processing, compliance checks, and multi-branch operations without replacing your core banking systems.",
    logos: [],
  },
  {
    slug: "saas",
    name: "SaaS",
    tagline: "For SaaS companies",
    heroHeadline: "Ship onboarding, billing, and support workflows without a platform team",
    description:
      "Build customer onboarding, billing, and support workflows that scale with your product — without a large engineering team.",
    logos: [],
  },
  {
    slug: "e-commerce",
    name: "E-commerce",
    tagline: "For e-commerce",
    heroHeadline: "Run inventory and fulfilment across every channel from one system",
    description:
      "Manage inventory, order fulfilment, and multi-channel sales from one connected system as you scale your storefront.",
    logos: [],
  },
];

export type IndustrySlug = (typeof industrySolutions)[number]["slug"];
