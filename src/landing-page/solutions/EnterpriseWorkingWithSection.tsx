import type { ReactNode } from "react";
import { cn } from "../../client/utils";
import { TransactionGlobe } from "../components/DevelopersSection";
import { SectionFrame } from "../components/SectionFrame";

const ARROW = (
  <svg
    width="10"
    height="10"
    viewBox="0 0 10 10"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
  >
    <path d="M0.5 5.5h7" />
    <path d="M1.5 1.5l4 4-4 4" />
  </svg>
);

/**
 * No border at all — Stripe's AccentedCard reads its accent purely from a
 * flush, full-width bar along the top edge (matching the card's own corner
 * radius) plus a soft shadow, not an outline.
 */
function AccentedCard({
  accent,
  topGlow = true,
  className,
  children,
}: {
  accent: string;
  topGlow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl bg-white", className)}>
      {topGlow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[5px] rounded-t-[inherit]"
          style={{ backgroundColor: accent }}
        />
      )}
      {children}
    </div>
  );
}

function TechAccountCard() {
  return (
    <AccentedCard
      accent="linear-gradient(91.53deg, #F47920 0%, #FF5996 100%)"
      topGlow={false}
      className="relative min-h-[420px] shadow-[0_8px_24px_-8px_rgba(10,20,45,0.15)] lg:min-h-[520px]"
    >
      {/* Oversized and offset so only its upper-left arc peeks into the
          card — the globe is a big fixed-FOV scene, so it needs to be
          bigger than its visible window rather than squeezed to fit it.
          The `[&>div]` override cancels TransactionGlobe's own min-height
          classes, which would otherwise force a non-square (distorted)
          aspect ratio at this size. */}
      <div className="pointer-events-none absolute -right-32 -bottom-32 h-[440px] w-[440px] opacity-90 [&>div]:!h-full [&>div]:!min-h-0 sm:-right-24 sm:-bottom-24 sm:h-[560px] sm:w-[560px]">
        <TransactionGlobe
          nodeColor={0x635bff}
          globeColor={0xf6f9fc}
          showDataCard={false}
          edgeAccentColor={0xf47920}
        />
      </div>
      <a href="#" className="relative z-10 block h-full p-10">
        <h3 className="max-w-xs text-2xl font-bold tracking-tight text-[#0A0E27]">
          Dedicated technical account management
        </h3>
        <p className="mt-3 max-w-xs text-base leading-7 text-[#425466]">
          Reach your goals faster with proactive engagement from Axpert's
          implementation and platform experts.
        </p>
        <span className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#F47920]">
          Learn more
          {ARROW}
        </span>
      </a>
    </AccentedCard>
  );
}

function TestimonialCard() {
  return (
    <AccentedCard
      accent="#3A6DED"
      className="min-h-[420px] bg-[#141B36] shadow-[0_8px_24px_-8px_rgba(10,20,45,0.4)] lg:min-h-[520px]"
    >
      <a href="#" className="group flex h-full flex-col justify-between p-10">
        <div>
          <p className="text-lg font-bold tracking-tight text-white">
            Meridian Health Group
          </p>
          <blockquote className="mt-6">
            <p className="text-lg leading-8 text-white/90">
              “Working closely with Axpert's technical account team helped us
              cut deployment time in half and get straight answers, fast.”
            </p>
            <footer className="mt-4 text-sm text-white/60">
              <span className="font-semibold text-white">R. Sharma</span>, Head
              of IT Operations
            </footer>
          </blockquote>
        </div>
        <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-white">
          Read story
          {ARROW}
        </span>
      </a>
    </AccentedCard>
  );
}

function DetailCard({
  accent,
  title,
  description,
  href,
  ctaLabel = "Learn more",
}: {
  accent: string;
  title: string;
  description: string;
  href: string;
  ctaLabel?: string;
}) {
  return (
    <AccentedCard accent={accent} className="shadow-[0_8px_24px_-8px_rgba(10,20,45,0.15)]">
      <a href={href} className="group block p-8">
        <h4 className="text-lg font-bold tracking-tight text-[#0A0E27]">{title}</h4>
        <p className="mt-2 text-sm leading-6 text-[#425466]">{description}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#F47920]">
          {ctaLabel}
          {ARROW}
        </span>
      </a>
    </AccentedCard>
  );
}

const INTEGRATE_FASTER_ACCENT = "#F47920";
const SYSTEMS_ACCENT = "#FF5996";

/**
 * "Working with Axpert" — mirrors Stripe's enterprise hub layout: a 2:1 row
 * (technical account management card with a background globe + a
 * testimonial card), then a 2-up "Integrate faster" card group, then a
 * 3-up "Use Axpert with your systems" card group.
 */
export function EnterpriseWorkingWithSection({ id }: { id?: string }) {
  return (
    <SectionFrame id={id} contentClassName="max-w-[96rem]">
      <h2 className="text-4xl font-bold tracking-tight text-[#0A0E27] sm:text-5xl">
        Working with Axpert
      </h2>

      <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TechAccountCard />
        </div>
        <TestimonialCard />
      </div>

      <div className="mt-16">
        <h3 className="text-2xl font-bold tracking-tight text-[#0A0E27]">
          Integrate faster
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <DetailCard
            accent={INTEGRATE_FASTER_ACCENT}
            title="Implementation services"
            description="Launch faster and with fewer resources with help from Axpert's in-house delivery experts, who support compliance and data security requirements throughout rollout."
            href="#"
          />
          <DetailCard
            accent={INTEGRATE_FASTER_ACCENT}
            title="Certified partners"
            description="Engage a certified Axpert partner for strategy, implementation, deployment, or managed services tailored to your organisation."
            href="#"
          />
        </div>
      </div>

      <div className="mt-16">
        <h3 className="text-2xl font-bold tracking-tight text-[#0A0E27]">
          Use Axpert with your systems
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <DetailCard
            accent={SYSTEMS_ACCENT}
            title="Data pipeline"
            description="Connect Axpert to your data warehouse. Centralising Axpert data with other business data helps you unlock new operational insights."
            href="#"
          />
          <DetailCard
            accent={SYSTEMS_ACCENT}
            title="Connector marketplace"
            description="Connect Axpert with the tools that run your business. Discover connectors for ERP, HRMS, CRM, and more, or build your own custom integrations."
            href="#"
          />
          <DetailCard
            accent={SYSTEMS_ACCENT}
            title="Deploy on infrastructure you control"
            description="Run Axpert on your own cloud or on-premise infrastructure while keeping the same low-code experience and governance model."
            href="#"
          />
        </div>
      </div>
    </SectionFrame>
  );
}
