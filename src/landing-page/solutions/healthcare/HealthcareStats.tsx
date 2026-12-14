import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { trustStats } from "./healthcareContent";

export function HealthcareStats() {
  return (
    <SectionFrame tone="dark" contentClassName="py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">Why Axpert</p>
        <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          A platform built for scale
        </h2>
        <p className="text-muted-foreground mt-4 text-base leading-7 sm:text-lg">
          Axpert has been running mission-critical applications for enterprises,
          governments, and hospital networks for over two decades.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4">
        {trustStats.map((stat, i) => (
          <ScrollReveal key={stat.value} delayMs={i * 100} className="h-full">
            <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47920]/50">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F47920] to-transparent opacity-60" />
              <p className="bg-gradient-to-r from-white to-[#FFB070] bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 text-sm leading-6 text-gray-300">{stat.description}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
