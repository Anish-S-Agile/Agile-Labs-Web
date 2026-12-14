import type { CSSProperties } from "react";
import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { partnerPlaceholders } from "./govDefenceContent";

/** Same loose scattered layout/timing as PartnerNetworkSection.tsx's bubble river, reused here. */
const BUBBLE_LAYOUT = [
  { left: 18, duration: 16, delay: 0 },
  { left: 62, duration: 19, delay: -3 },
  { left: 38, duration: 14, delay: -7 },
  { left: 78, duration: 21, delay: -11 },
  { left: 8, duration: 17, delay: -5 },
  { left: 55, duration: 15, delay: -13 },
];

/**
 * The reference's "Partners" section shows a scrolling logo river of real
 * consulting/tech firms (Accenture, AWS, Deloitte, IBM, SAP, etc.) that
 * partner with Stripe. Axpert has no verified equivalent partner logos for
 * this sector yet, so the same bubble-rise mechanic from
 * PartnerNetworkSection.tsx is reused with generic, clearly-placeholder
 * labels (dashed outline, muted text) rather than real or invented firm
 * names — swap for real partner logos when confirmed.
 *
 * Matches the reference's LogoRiver exactly: hidden entirely below 900px
 * (it's a desktop-only decorative flourish, not present on mobile at all)
 * and each bubble carries a permanent box-shadow, not just on hover.
 */
function PartnerLogoRiver() {
  const track = [...partnerPlaceholders, ...partnerPlaceholders];

  return (
    <div
      className="relative hidden h-[24rem] w-full overflow-hidden min-[900px]:block"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
        maskImage:
          "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
      }}
      aria-hidden="true"
    >
      {track.map((label, i) => {
        const layout = BUBBLE_LAYOUT[i % BUBBLE_LAYOUT.length];
        const size = 150;
        const style: CSSProperties & Record<"--rise-duration" | "--rise-delay", string> = {
          left: `${layout.left}%`,
          width: size,
          height: size,
          "--rise-duration": `${layout.duration}s`,
          "--rise-delay": `${layout.delay}s`,
        };
        return (
          <div
            key={`${label}-${i}`}
            className="bubble-rise group absolute flex items-center justify-center rounded-full border-2 border-dashed border-[#0A0E27]/20 bg-white text-center text-xs font-medium text-[#0A0E27]/40 shadow-[0_15px_35px_rgba(10,14,39,0.1),0_3px_10px_rgba(10,14,39,0.07)] transition-all duration-300 ease-out hover:scale-110 hover:border-solid hover:border-[#F47920]/40 hover:text-[#0A0E27]/70 hover:shadow-[0_20px_45px_rgba(10,14,39,0.14),0_5px_15px_rgba(10,14,39,0.1)]"
            style={style}
          >
            {label}
          </div>
        );
      })}
    </div>
  );
}

export function GovDefencePartners() {
  return (
    <SectionFrame className="bg-white">
      <div className="grid items-center gap-12 sm:grid-cols-2">
        <ScrollReveal>
          <p className="text-sm font-semibold text-[#F47920]">Partners</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0E27] sm:text-4xl">
            Work with expert partners to integrate Axpert
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-[#425466]">
            Meet your goals faster with help from Axpert's growing partner network —
            implementation and technology partners who understand public-sector procurement and
            can help bring fragmented workflows into one platform.
          </p>
        </ScrollReveal>

        <PartnerLogoRiver />
      </div>
    </SectionFrame>
  );
}
