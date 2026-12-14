import {
  ArrowLeftRight,
  Building2,
  Database,
  Globe,
  History,
  Layers,
  Lock,
  ShieldCheck,
  UploadCloud,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { routes } from "wasp/client/router";

// Currently unwired — the bento grid that opened these dialogs moved to
// src/landing-page/products/ProductBentoSection.tsx as placeholder cards
// with no click behavior. Kept here so this copy is ready to reconnect once
// that grid's real videos land.

export interface BentoDialogDetail {
  icon: LucideIcon;
  text: string;
}

export interface BentoDialogGraphicImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface BentoDialogDiscoverItem {
  title: string;
  description: string;
  href: string;
  video?: { src: string; alt: string };
  image?: BentoDialogGraphicImage;
}

export type BentoGraphicLayout = "image" | "duo" | "single" | "trio-row";

export interface BentoDialogQuote {
  text: string;
  name: string;
  title: string;
}

export interface BentoDialogData {
  label: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  checklist: string[];
  graphicLayout: BentoGraphicLayout;
  graphicImage?: BentoDialogGraphicImage;
  graphicImages?: BentoDialogGraphicImage[];
  graphicPoints?: string[];
  graphicLink?: { label: string; href: string };
  quote?: BentoDialogQuote;
  details: BentoDialogDetail[];
  discover: BentoDialogDiscoverItem[];
  discoverPoints?: string[];
}

function guideHref(slug: string) {
  return routes.DeveloperGuideArticleRoute.build({ params: { slug } });
}

export const bentoDialogs: BentoDialogData[] = [
  {
    label: "Workflows",
    title: "Automate workflows from end to end",
    description:
      "Model approvals, tasks, and business rules visually, then let Axpert's process engine run them — no code required.",
    primaryCta: {
      label: "Explore workflows",
      href: routes.DeveloperGuideArticleRoute.build({
        params: { slug: "process-engine" },
      }),
    },
    secondaryCta: {
      label: "See pricing details",
      href: routes.PricingPageRoute.to,
    },
    checklist: [
      "Design multi-step approval flows visually",
      "Trigger actions on events, schedules, or conditions",
      "Track every step with a full audit trail",
      "Adjust workflows without redeploying",
    ],
    graphicLayout: "image",
    graphicImage: {
      src: "/assets/bento/automate.jpg",
      alt: "Axpert workflow job definition screen",
      width: 3805,
      height: 1918,
    },
    details: [
      {
        icon: Workflow,
        text: "Build process flows with the Process Engine (PEG) — no scripting needed for standard approval chains.",
      },
      {
        icon: Zap,
        text: "Trigger notifications, scripts, or data updates automatically from form events.",
      },
      {
        icon: History,
        text: "Every change is tracked, so you can audit who did what and when.",
      },
    ],
    discover: [
      {
        title: "Scripts",
        description: "Server and client-side scripting for custom logic.",
        href: guideHref("scripts"),
        image: {
          src: "/assets/bento/scripts.jpg",
          alt: "Axpert Studio scripts editor",
          width: 3760,
          height: 1818,
        },
      },
      {
        title: "Notifications",
        description: "Alert users on key events across a workflow.",
        href: guideHref("notifications"),
        image: {
          src: "/assets/bento/notifications.jpg",
          alt: "Notifications preview",
          width: 1804,
          height: 1692,
        },
      },
      {
        title: "Rules",
        description: "The business rule engine behind every workflow.",
        href: guideHref("rules"),
        image: {
          src: "/assets/bento/rules.jpg",
          alt: "Axpert business rules and menu access editor",
          width: 1887,
          height: 1827,
        },
      },
    ],
    quote: {
      text: "The speed of development and change management in Axpert is tremendous. With Axpert we take less than a few hours to complete a task that used to take many days.",
      name: "V.S. Senthil Kumar",
      title: "Sr. General Manager - IT",
    },
  },
  {
    label: "Data",
    title: "Model data your way",
    description:
      "Define transaction structures, fields, and relationships once — Axpert handles the database, validation, and APIs for you.",
    primaryCta: {
      label: "Explore data tools",
      href: routes.DeveloperGuideArticleRoute.build({
        params: { slug: "create-a-dc" },
      }),
    },
    secondaryCta: {
      label: "See pricing details",
      href: routes.PricingPageRoute.to,
    },
    checklist: [
      "Create data containers and fields visually",
      "Import and export data in bulk",
      "Query and post data between structures",
      "Connect to Oracle, MySQL, PostgreSQL, or MS SQL",
    ],
    graphicLayout: "duo",
    graphicImages: [
      {
        src: "/assets/bento/data-tstruct.jpg",
        alt: "Tstruct Visualizer - drag and drop field components",
        width: 2292,
        height: 1332,
      },
      {
        src: "/assets/bento/data-genmap.jpg",
        alt: "Genmap supplier to customer field mapping editor",
        width: 3297,
        height: 1468,
      },
    ],
    details: [
      {
        icon: Database,
        text: "Every Tstruct automatically creates and manages its own backing database tables.",
      },
      {
        icon: ArrowLeftRight,
        text: "Move data between structures with Genmaps and MDmaps, no custom code required.",
      },
      {
        icon: UploadCloud,
        text: "Import and export records in bulk with built-in data tools.",
      },
    ],
    discover: [],
  },
  {
    label: "Access controls",
    title: "Granular access, built in",
    description:
      "Control exactly who can view, edit, or approve at every step, with role-based access across users, teams, and departments.",
    primaryCta: {
      label: "Explore access controls",
      href: routes.DeveloperGuideArticleRoute.build({
        params: { slug: "users-roles-responsibilities" },
      }),
    },
    secondaryCta: {
      label: "See pricing details",
      href: routes.PricingPageRoute.to,
    },
    checklist: [
      "Define roles and responsibilities per user",
      "Restrict access at the field, form, or record level",
      "Track logins and permission changes",
      "Apply the same rules across web, desktop, and mobile",
    ],
    graphicLayout: "single",
    graphicImages: [
      {
        src: "/assets/bento/access-rights.jpg",
        alt: "Axpert access rights editor",
        width: 1233,
        height: 550,
      },
    ],
    graphicPoints: [
      "Assign responsibilities to each role and see exactly what access they grant.",
      "Search, sort, and audit access rights across every responsibility in one table.",
      "Update a responsibility once and apply the change everywhere it's used.",
    ],
    graphicLink: {
      label: "Responsibilities",
      href: guideHref("users-roles-responsibilities"),
    },
    details: [
      {
        icon: ShieldCheck,
        text: "Assign roles and responsibilities to control what each user can see and do.",
      },
      {
        icon: Lock,
        text: "Restrict sensitive fields and actions without writing custom logic.",
      },
      {
        icon: Users,
        text: "Manage users centrally and apply changes across every app instantly.",
      },
    ],
    discover: [
      {
        title: "Global settings",
        description: "Configure connection and business-wide parameters.",
        href: guideHref("global-settings"),
        image: {
          src: "/assets/bento/global-settings.jpg",
          alt: "Axpert global variables editor",
          width: 1968,
          height: 853,
        },
      },
      {
        title: "App variables",
        description: "Application-level parameters used across every app.",
        href: guideHref("app-variables"),
        image: {
          src: "/assets/bento/app-variables.jpg",
          alt: "Axpert app variables editor",
          width: 1354,
          height: 502,
        },
      },
    ],
  },
  {
    label: "Any industry",
    title: "Built for every industry",
    description:
      "From government and healthcare to banking and logistics, Axpert adapts to how your industry actually works.",
    primaryCta: {
      label: "See who uses Axpert",
      href: "/resources#customer-stories",
    },
    secondaryCta: {
      label: "See pricing details",
      href: routes.PricingPageRoute.to,
    },
    checklist: [
      "Configure once, deploy across departments",
      "Meet compliance needs specific to your sector",
      "Scale from a single team to an entire enterprise",
      "Deploy on-premise, private cloud, or AgileCloud",
    ],
    graphicLayout: "image",
    graphicImage: {
      src: "/assets/bento/industry.jpg",
      alt: "Axpert deployed across industries",
      width: 2781,
      height: 1822,
    },
    details: [
      {
        icon: Building2,
        text: "Used by governments, hospitals, and banks across 30+ countries.",
      },
      {
        icon: Layers,
        text: "The same platform supports simple forms and complex enterprise systems alike.",
      },
      {
        icon: Globe,
        text: "Deploy on-premise, on your private cloud, or on the shared AgileCloud.",
      },
    ],
    discoverPoints: [
      "Configuration Studio lets any department build or adjust screens, forms, and workflows without writing code.",
      "Reuse the same low-code building blocks across every industry and department.",
      "Axpert Utility puts day-to-day admin tasks — data fixes, cache resets, system checks — in one place.",
      "Keep configuration and administration in sync without switching tools.",
    ],
    discover: [
      {
        title: "Configuration Studio",
        description: "Low-code app configuration for any department.",
        href: guideHref("configuration-studio"),
        image: {
          src: "/assets/bento/config-studio.jpg",
          alt: "Axpert Configuration Studio",
          width: 355,
          height: 775,
        },
      },
      {
        title: "Dashboard",
        description: "A home dashboard tailored to every role.",
        href: guideHref("dashboard"),
        image: {
          src: "/assets/bento/dashboard.jpg",
          alt: "Axpert home dashboard",
          width: 3289,
          height: 1654,
        },
      },
      {
        title: "Axpert Utility",
        description: "Utility menu tools for day-to-day administration.",
        href: guideHref("axpert-utility"),
        image: {
          src: "/assets/bento/axpert-utility.jpg",
          alt: "Axpert Utility menu",
          width: 1110,
          height: 1495,
        },
      },
    ],
  },
];
