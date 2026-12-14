import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { industrySolutions } from "../industries/industrySolutions";

const workforce = industrySolutions.find((s) => s.slug === "workforce-people-services")!;

export function WorkforceLogoStrip() {
  return (
    <SectionFrame contentClassName="py-12 sm:py-16">
      {/* Matches the reference's UserLogoGrid rule exactly: grid:auto/repeat(n,1fr)
          with only a 60px row-gap and no column-gap at all (column spacing
          comes purely from the 1fr track distribution) — same as
          HealthcareLogoStrip.tsx and GovDefenceLogoStrip.tsx. Fewer real
          logos shown (1) rather than padding the grid out with fabricated
          ones. */}
      <div className="grid grid-cols-2 items-center justify-items-center gap-y-[60px] sm:grid-cols-4">
        {workforce.logos.map((logo, i) => (
          <ScrollReveal key={logo.name} delayMs={i * 80}>
            <img src={logo.src} alt={logo.name} className="h-12 max-w-[170px] object-contain" />
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
