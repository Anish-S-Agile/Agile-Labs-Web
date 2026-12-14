import { Award } from "lucide-react";
import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { industryRecognitionPlaceholders } from "./workforceContent";

/**
 * Same 2-column diagonal-clip card shape as
 * government-defence/GovDefenceIndustryRecognition.tsx. Axpert has no
 * equivalent analyst recognition for this sector yet (Stripe's cards here
 * are real Forrester/Gartner/IDC awards it actually won), so each card is
 * an honest "Award pending" placeholder rather than a fabricated badge.
 */
export function WorkforceIndustryRecognition() {
  return (
    <SectionFrame className="bg-[#F6F9FC]" contentClassName="py-16 sm:py-20">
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
            className="grid grid-cols-[132px_1fr] overflow-hidden rounded-lg border border-[#E3E8F0] bg-white min-[600px]:grid-cols-[152px_1fr] min-[750px]:grid-cols-[132px_1fr] min-[900px]:grid-cols-[152px_1fr]"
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
