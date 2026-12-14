import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { trustStats } from "./govDefenceContent";

export function GovDefenceStats() {
  return (
    <SectionFrame className="bg-[#F6F9FC]" contentClassName="py-16 sm:py-20">
      <ScrollReveal className="max-w-2xl">
        <p className="text-sm font-semibold text-[#F47920]">Why Axpert</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0E27] sm:text-4xl">
          Reliable infrastructure for the public sector
        </h2>
        <p className="mt-4 text-base leading-7 text-[#425466] sm:text-lg">
          Axpert has been running mission-critical applications for governments and enterprises
          for over two decades, with the reliability and compliance public-sector deployments
          demand.
        </p>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
        {trustStats.map((stat, i) => (
          <ScrollReveal key={stat.value} delayMs={i * 80}>
            <p className="border-l-2 border-[#F47920] pl-4 text-2xl font-bold text-[#0A0E27] sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1 pl-4 text-sm leading-6 text-[#425466]">{stat.description}</p>
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
