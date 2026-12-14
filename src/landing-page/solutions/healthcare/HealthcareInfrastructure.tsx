import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { infrastructureItems } from "./healthcareContent";

export function HealthcareInfrastructure() {
  return (
    <SectionFrame contentClassName="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">Platform</p>
        <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          The foundations Axpert is built on
        </h2>
        <p className="text-muted-foreground mt-4 text-base leading-7 sm:text-lg">
          Every workflow on this page runs on the same two engines, available
          in every Axpert deployment.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {infrastructureItems.map((item, i) => (
          <ScrollReveal key={item.title} delayMs={i * 120} className="h-full">
            <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0A0E27] to-[#141B45] p-8 text-white shadow-[0_24px_50px_-28px_rgba(10,14,39,0.9)] transition-all duration-300 hover:-translate-y-1.5">
              <div aria-hidden="true" className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#F47920]/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
              <span className="relative text-xs font-semibold tracking-widest text-[#F47920]">0{i + 1}</span>
              <h3 className="relative mt-3 border-l-2 border-[#F47920] pl-3 text-xl font-bold tracking-tight">
                {item.title}
              </h3>
              <p className="relative mt-3 pl-3 text-sm leading-6 text-white/75">{item.body}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
