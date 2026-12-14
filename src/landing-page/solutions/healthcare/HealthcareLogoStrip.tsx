import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { trustLogos } from "./healthcareContent";

export function HealthcareLogoStrip() {
  return (
    <SectionFrame contentClassName="py-12 sm:py-16">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {trustLogos.map((logo, i) => (
          <ScrollReveal key={logo.name} delayMs={(i % 4) * 90}>
            <div className="group border-border bg-card flex h-24 items-center justify-center rounded-2xl border p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F47920]/40 hover:shadow-xl">
              <img
                src={logo.src}
                alt={logo.name}
                className="h-12 max-w-[170px] object-contain opacity-100 grayscale-[35%] transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0"
              />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
