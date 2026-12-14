import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { trustLogos } from "./govDefenceContent";

export function GovDefenceLogoStrip() {
  return (
    <SectionFrame contentClassName="py-12 sm:py-16">
      {/* Matches Stripe's own UserLogoGrid rule exactly: grid:auto/repeat(n,1fr)
          with only a 60px row-gap and no column-gap (column spacing comes
          purely from 1fr track distribution) — same as
          HealthcareLogoStrip.tsx. Fewer real logos shown (3) rather than
          padding the grid out with fabricated ones. */}
      <div className="grid grid-cols-2 items-center justify-items-center gap-y-[60px] sm:grid-cols-4">
        {trustLogos.map((logo, i) => (
          <ScrollReveal key={logo.name} delayMs={i * 80}>
            <img src={logo.src} alt={logo.name} className="h-12 max-w-[170px] object-contain" />
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
