import { Building2, Landmark, Stethoscope } from "lucide-react";
import { routes } from "wasp/client/router";
import { CalloutLink } from "./Buttons";
import { ScrollReveal } from "./ScrollReveal";
import { SectionFrame } from "./SectionFrame";

// KPI figures are the same published numbers used in the customer stories
// (Kauvery, KSBCL, Quess) — not new claims.
const INDUSTRIES = [
  {
    name: "Healthcare",
    icon: Stethoscope,
    blurb: "Multi-site patient records and hospital operations, role-based from day one.",
    href: routes.HealthcareSolutionRoute.to,
    image: "/assets/healthcare-hero.png",
    kpi: "40+",
    kpiLabel: "hospitals on the network",
    cardTitle: "Hospital networks run on Axpert",
    cardDescription: "40+ hospitals unify patient records and access control on a single platform.",
  },
  {
    name: "Government & Defence",
    icon: Landmark,
    blurb: "Secure, audit-ready citizen services and public-sector workflows.",
    href: routes.GovernmentDefenceSolutionRoute.to,
    image: "/assets/government-hero.webp",
    kpi: "1,000+",
    kpiLabel: "retail outlets",
    cardTitle: "e-Governance at state scale",
    cardDescription: "Digitised distribution and citizen services across thousands of outlets.",
  },
  {
    name: "Workforce & People Services",
    icon: Building2,
    blurb: "Payroll, attendance, and workforce operations across thousands of employees.",
    href: routes.WorkforceSolutionRoute.to,
    image: "/assets/workforce-hero.png",
    kpi: "10,000+",
    kpiLabel: "employees managed",
    cardTitle: "Workforce operations, consolidated",
    cardDescription: "10,000+ employees managed across branch locations from one workspace.",
  },
];

export function IndustryRecognitionSection() {
  return (
    <SectionFrame tone="dark">
      <h2 className="text-foreground max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
        Axpert is built for industries that can&rsquo;t afford downtime.
      </h2>

      <ScrollReveal>
        <div className="industry-marquee-mask mt-12 -mx-6 overflow-hidden px-6 py-6 lg:-mx-8 lg:px-8">
          <div className="industry-marquee-track flex w-max gap-6">
            {[...INDUSTRIES, ...INDUSTRIES].map((industry, i) => (
              <div key={`${industry.name}-${i}`} className="flex" aria-hidden={i >= INDUSTRIES.length}>
              <a
              href={industry.href}
              className="group relative flex h-full w-[22rem] shrink-0 flex-col sm:w-[25rem] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-7 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-[#F47920]/50 hover:shadow-[0_30px_60px_-30px_rgba(244,121,32,0.5)]"
            >
              <div aria-hidden="true" className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#F47920]/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F47920] to-transparent" />

              {"image" in industry && industry.image && (
                <div className="relative -mx-7 -mt-7 mb-6 aspect-[20/21] overflow-hidden bg-[#F1F6FD]">
                  <img
                    src={industry.image}
                    alt={industry.name}
                    loading="lazy"
                    className="block h-full w-full object-cover object-top"
                  />
                </div>
              )}

              <div className="relative flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#F47920] to-[#FF9A4D] text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <industry.icon className="h-5 w-5" />
                </span>
                <h3 className="text-foreground text-lg font-semibold">{industry.name}</h3>
              </div>

              <div className="relative mt-8">
                <p className="bg-gradient-to-r from-white to-[#FFB070] bg-clip-text pb-1 text-5xl leading-[1.15] font-bold tracking-tight text-transparent sm:text-6xl">
                  {industry.kpi}
                </p>
                <p className="mt-1 text-xs font-semibold tracking-widest text-[#F47920] uppercase">
                  {industry.kpiLabel}
                </p>
              </div>

              <p className="text-muted-foreground relative mt-6 text-sm leading-6">{industry.blurb}</p>

              <div className="relative mt-6 border-t border-white/10 pt-5">
                <p className="text-foreground text-sm font-semibold">{industry.cardTitle}</p>
                <p className="text-muted-foreground mt-1.5 text-xs leading-5">{industry.cardDescription}</p>
              </div>

              <span className="relative mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-[#F47920]">
                Learn more
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform duration-200 group-hover:translate-x-1">
                  <path d="M0.5 5.5h7" />
                  <path d="M1.5 1.5l4 4-4 4" />
                </svg>
              </span>
              </a>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </SectionFrame>
  );
}
