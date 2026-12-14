import { Award } from "lucide-react";
import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { industryRecognitionPlaceholders } from "./govDefenceContent";

/**
 * The reference's IndustryPageIndustryRecognitionCard is a 2-column card
 * (132px/152px fixed-width logo panel, diagonally clipped on its right
 * edge, plus a content column) in a 2-up grid with 32px gaps — not a
 * centered box. Axpert has no equivalent recognition for this sector yet
 * (Stripe's are real analyst awards it actually won — Gartner, Forrester,
 * IDC), so the logo panel stays a muted, unmistakably-empty placeholder
 * rather than a fabricated badge, but the card's actual shape is matched.
 */
export function GovDefenceIndustryRecognition() {
  return (
    <SectionFrame contentClassName="py-16 sm:py-20">
      <ScrollReveal className="max-w-2xl">
        <p className="text-sm font-semibold text-[#F47920]">Industry recognition</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0E27] sm:text-4xl">
          Building a track record of recognition
        </h2>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-1 gap-8 min-[750px]:grid-cols-2">
        {industryRecognitionPlaceholders.map((label, i) => (
          <ScrollReveal
            key={i}
            delayMs={i * 80}
            className="grid grid-cols-[132px_1fr] overflow-hidden rounded-lg border border-[#E3E8F0] min-[600px]:grid-cols-[152px_1fr] min-[750px]:grid-cols-[132px_1fr] min-[900px]:grid-cols-[152px_1fr]"
          >
            <div
              className="flex items-center justify-center bg-[#0A0E27]/[0.04]"
              style={{ clipPath: "polygon(0 0, 100% 0, 85% 100%, 0 100%)" }}
            >
              <Award size={28} strokeWidth={1.5} className="text-[#0A0E27]/25" />
            </div>
            <div className="flex flex-col gap-2 p-6 min-[900px]:pr-12">
              <p className="text-[15px] leading-tight font-semibold tracking-[0.2px] text-[#0A0E27]/40">
                {label}
              </p>
              <p className="mt-auto self-end text-sm font-medium text-[#0A0E27]/25">
                Read more →
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
