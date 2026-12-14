import type { ReactNode } from "react";
import { routes } from "wasp/client/router";
import { CalloutLink, pillButtonClassName } from "./Buttons";
import { ScrollReveal } from "./ScrollReveal";
import { SectionFrame } from "./SectionFrame";

/** Animated SVG illustrations that act out each claim: approvals flowing
 * through a workflow, a role-based portal, and growth over time. */
const PATH_TOP = "M74 32h30a12 12 0 0 1 12 12v0a12 12 0 0 1-12 12H126";
const PATH_MID = "M74 75h52";
const PATH_BOT = "M74 118h30a12 12 0 0 0 12-12v0a12 12 0 0 0-12-12H126";

function WorkflowIllustration() {
  return (
    <svg viewBox="0 0 200 150" className="h-full w-full" aria-hidden="true">
      {[18, 61, 104].map((y, i) => (
        <g key={y}>
          <rect x="14" y={y} width="60" height="28" rx="6" fill="#FFFFFF" fillOpacity="0.12">
            <animate attributeName="fill-opacity" values="0.12;0.32;0.12" dur="3s" begin={`${i}s`} repeatCount="indefinite" />
          </rect>
          <rect x="22" y={y + 10} width="28" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.5" />
          <rect x="22" y={y + 16} width="18" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.3" />
        </g>
      ))}
      {[PATH_TOP, PATH_MID, PATH_BOT].map((d) => (
        <path key={d} d={d} stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="2" fill="none" strokeDasharray="4 4">
          <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1.2s" repeatCount="indefinite" />
        </path>
      ))}
      {[PATH_TOP, PATH_MID, PATH_BOT].map((d, i) => (
        <circle key={`dot-${i}`} r="4" fill="#FFFFFF">
          <animateMotion dur="3s" begin={`${i}s`} repeatCount="indefinite" path={d} />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.9;1" dur="3s" begin={`${i}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <rect x="126" y="61" width="60" height="28" rx="6" fill="#F47920">
        <animate attributeName="opacity" values="1;0.85;1" dur="1s" repeatCount="indefinite" />
      </rect>
      <path d="M144 75l6 6 12-12" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30">
        <animate attributeName="stroke-dashoffset" values="30;0;0;30" keyTimes="0;0.3;0.8;1" dur="3s" repeatCount="indefinite" />
      </path>
    </svg>
  );
}

function DigitalExperienceIllustration() {
  return (
    <svg viewBox="0 0 200 150" className="h-full w-full" aria-hidden="true">
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="4s" repeatCount="indefinite" />
        <rect x="56" y="14" width="88" height="122" rx="14" fill="#FFFFFF" fillOpacity="0.14" />
        <rect x="66" y="30" width="68" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.55" />
        <rect x="66" y="48" width="68" height="34" rx="6" fill="#F47920">
          <animate attributeName="width" values="68;68;40;68" keyTimes="0;0.4;0.6;1" dur="5s" repeatCount="indefinite" />
        </rect>
        <rect x="66" y="90" width="30" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.35" />
        <rect x="104" y="90" width="30" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.35">
          <animate attributeName="fill-opacity" values="0.35;0.8;0.35" dur="2.5s" repeatCount="indefinite" />
        </rect>
        <rect x="66" y="108" width="68" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.35" />
        <circle cx="100" cy="126" r="3" fill="#FFFFFF" fillOpacity="0.55" />
      </g>
      {/* three roles: citizen, patient, employee */}
      {[
        { cx: 24, cy: 40, d: "0s" },
        { cx: 176, cy: 70, d: "0.8s" },
        { cx: 28, cy: 112, d: "1.6s" },
      ].map((u) => (
        <g key={u.cx}>
          <circle cx={u.cx} cy={u.cy} r="12" fill="#FFFFFF" fillOpacity="0.16">
            <animate attributeName="r" values="12;15;12" dur="2.4s" begin={u.d} repeatCount="indefinite" />
          </circle>
          <circle cx={u.cx} cy={u.cy - 3} r="3.5" fill="#FFFFFF" />
          <path d={`M${u.cx - 6} ${u.cy + 7}a6 5 0 0 1 12 0`} fill="#FFFFFF" />
        </g>
      ))}
    </svg>
  );
}

function GrowthIllustration() {
  const bars = [36, 58, 48, 78, 68, 96];
  return (
    <svg viewBox="0 0 200 150" className="h-full w-full" aria-hidden="true">
      {bars.map((h, i) => (
        <rect
          key={i}
          x={20 + i * 27}
          y={126 - h}
          width="16"
          height={h}
          rx="3"
          fill={i === 5 ? "#F47920" : "#FFFFFF"}
          fillOpacity={i === 5 ? 1 : 0.18}
        >
          <animate attributeName="height" values={`0;${h};${h};0`} keyTimes="0;0.35;0.9;1" dur="5s" begin={`${i * 0.15}s`} repeatCount="indefinite" />
          <animate attributeName="y" values={`126;${126 - h};${126 - h};126`} keyTimes="0;0.35;0.9;1" dur="5s" begin={`${i * 0.15}s`} repeatCount="indefinite" />
        </rect>
      ))}
      <path d="M18 96 L60 74 L96 88 L182 30" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="220">
        <animate attributeName="stroke-dashoffset" values="220;0;0;220" keyTimes="0;0.45;0.9;1" dur="5s" repeatCount="indefinite" />
      </path>
      <path d="M162 30h20v20" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.4;0.5;0.9;1" dur="5s" repeatCount="indefinite" />
      </path>
    </svg>
  );
}

const VALUE_PROPS: {
  illustration: () => ReactNode;
  highlight: string;
  rest: string;
  description: string;
  linkText: string;
  href: string;
}[] = [
  {
    illustration: WorkflowIllustration,
    highlight: "Operational efficiency",
    rest: " without the integration headaches",
    description:
      "Automate multi-step approvals and business rules with the Process Engine (PEG) — full audit trail included, no scripting for standard chains.",
    linkText: "See how workflows are automated",
    href: routes.ProductsRoute.to,
  },
  {
    illustration: DigitalExperienceIllustration,
    highlight: "Elevated digital experiences",
    rest: " for every user",
    description:
      "Give citizens, patients, and employees a portal built for their role, with field-level access enforced identically everywhere.",
    linkText: "See it for enterprise",
    href: routes.EnterpriseSolutionRoute.to,
  },
  {
    illustration: GrowthIllustration,
    highlight: "Faster time to value",
    rest: " than manual development",
    description:
      "Go from workflow to production in days using Tstruct data modeling and a growing library of reusable components.",
    linkText: "Start with Quickstart",
    href: routes.StartupSolutionRoute.to,
  },
];

export function ValuePropsSection() {
  return (
    <SectionFrame>
      <div className="max-w-xl">
        <h2 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          Build your vision, with your team.
        </h2>
        <p className="text-muted-foreground mt-4 text-lg leading-7">
          Deliver transformational results with low-code applications that
          perform to your exact specifications, with enterprise security and
          dependability built in.
        </p>
        <div className="mt-6">
          <a href={routes.ProductsRoute.to} className={pillButtonClassName("dark")}>
            Explore the platform
          </a>
        </div>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {VALUE_PROPS.map((prop, i) => (
          <ScrollReveal key={prop.highlight} delayMs={i * 120}>
            <div className="group relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#0A0E27] to-[#1A6FC4] p-6 shadow-lg transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(26,111,196,0.6)]">
              <div aria-hidden="true" className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
              <div aria-hidden="true" className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[#F47920]/25 blur-3xl" />
              <div className="relative h-full w-full transition-transform duration-500 group-hover:scale-105">
                <prop.illustration />
              </div>
            </div>
            <h3 className="text-foreground mt-4 text-base font-semibold leading-6">
              <span className="text-[#F47920]">{prop.highlight}</span>
              {prop.rest}
            </h3>
            <p className="text-muted-foreground mt-2 text-sm leading-6">
              {prop.description}
            </p>
            <div className="mt-3">
              <CalloutLink href={prop.href}>{prop.linkText}</CalloutLink>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
