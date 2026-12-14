import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";

const OPPORTUNITY_ITEMS = [
  {
    title: "Offer fast, intuitive digital services",
    body: "Give citizens and staff simple digital forms and workflows for permits, applications and requests — accessible on web or mobile, no engineering team required.",
  },
  {
    title: "Maximise operational visibility and audit readiness",
    body: "Automate approvals and reporting to minimise manual errors, with a full audit trail on every record giving compliance and audit teams real-time visibility.",
  },
];

/**
 * Matches the reference's "The opportunity" section: intro copy, then a
 * plain 2-col row of title+body blocks with no icon and no CTA — same
 * bare Copy/ComposableDetailBlock shape as HealthcareInfrastructure.tsx.
 */
export function GovDefenceOpportunity() {
  return (
    <SectionFrame contentClassName="py-16 sm:py-20">
      <ScrollReveal className="max-w-2xl">
        <p className="text-sm font-semibold text-[#F47920]">The opportunity</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0E27] sm:text-4xl">
          Simplify operations for the communities you serve
        </h2>
        <p className="mt-4 text-base leading-7 text-[#0A0E27]/70 sm:text-lg">
          Running citizen services and internal government operations shouldn't mean juggling
          disconnected systems. Digitise the workflows already in place, without a multi-year
          rebuild.
        </p>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
        {OPPORTUNITY_ITEMS.map((item, i) => (
          <ScrollReveal key={item.title} delayMs={i * 100}>
            <h3 className="border-l-2 border-[#F47920] pl-3 text-lg font-bold tracking-tight text-[#0A0E27]">
              {item.title}
            </h3>
            <p className="mt-2 max-w-md pl-3 text-sm leading-6 text-[#425466]">{item.body}</p>
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
