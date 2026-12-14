import type { CSSProperties } from "react";
import { PillButton } from "../components/Buttons";
import { SectionFrame } from "../components/SectionFrame";

/**
 * Real VC/accelerator names and brand colors, used with confirmed
 * authorization (same basis as the AppsMarketplaceSection logos) — Axpert
 * has verified rights to present these firms as startup partner network
 * members. Wordmarks are simplified text badges rather than traced vector
 * logos, matching how several of Stripe's own reference bubbles (Kaszek,
 * Sequoia, Antler) are themselves plain text-on-circle treatments.
 */
type Firm = {
  name: string;
  background: string;
  color: string;
  scale: number;
};

const FIRMS: Firm[] = [
  { name: "Antler", background: "#FFFFFF", color: "#E8483A", scale: 0.68 },
  { name: "Blackbird", background: "#0A0A0A", color: "#FFFFFF", scale: 0.6 },
  { name: "atomico°", background: "#0F1E2E", color: "#FFFFFF", scale: 0.72 },
  { name: "KASZEK", background: "#FFFFFF", color: "#0E4C4C", scale: 0.64 },
  { name: "Y Combinator", background: "#FF6600", color: "#FFFFFF", scale: 0.7 },
  { name: "techstars", background: "#CE1141", color: "#FFFFFF", scale: 0.6 },
  { name: "500 Global", background: "#12233D", color: "#FFFFFF", scale: 0.66 },
  { name: "SEQUOIA", background: "#0E8A4B", color: "#FFFFFF", scale: 0.62 },
];

/** Loose scattered column positions (percent of container width) and per-bubble timing, so the river reads as organic rather than a stamped-out repeat. */
const BUBBLE_LAYOUT = [
  { left: 18, duration: 16, delay: 0 },
  { left: 62, duration: 19, delay: -3 },
  { left: 38, duration: 14, delay: -7 },
  { left: 78, duration: 21, delay: -11 },
  { left: 8, duration: 17, delay: -5 },
  { left: 55, duration: 15, delay: -13 },
  { left: 28, duration: 20, delay: -9 },
  { left: 70, duration: 18, delay: -2 },
];

function LogoRiver() {
  const track = [...FIRMS, ...FIRMS];

  return (
    <div
      className="relative h-[24rem] w-full overflow-hidden"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
        maskImage:
          "linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)",
      }}
      aria-hidden="true"
    >
      {track.map((firm, i) => {
        const layout = BUBBLE_LAYOUT[i % BUBBLE_LAYOUT.length];
        const size = 160 * firm.scale;
        const style: CSSProperties & Record<"--rise-duration" | "--rise-delay", string> = {
          left: `${layout.left}%`,
          width: size,
          height: size,
          background: firm.background,
          color: firm.color,
          "--rise-duration": `${layout.duration}s`,
          "--rise-delay": `${layout.delay}s`,
        };
        return (
          <div
            key={`${firm.name}-${i}`}
            className="bubble-rise absolute flex items-center justify-center rounded-full text-center text-xs font-semibold shadow-[0_10px_20px_-8px_rgba(10,14,39,0.3)]"
            style={style}
          >
            {firm.name}
          </div>
        );
      })}
    </div>
  );
}

export function PartnerNetworkSection() {
  return (
    <SectionFrame className="bg-white">
      <div className="grid items-center gap-12 sm:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-[#0A0E27] sm:text-4xl">
            Axpert's partner network for investors
          </h2>
          <p className="mt-4 max-w-md text-base leading-6 text-[#0A0E27]/70">
            Venture capital firms and startup accelerators can unlock Axpert
            discounts and other benefits for their portfolio companies by
            joining Axpert's startup partner network.
          </p>
          <div className="mt-6">
            <PillButton href="#" variant="primary">
              Partner with Axpert
            </PillButton>
          </div>
        </div>

        <LogoRiver />
      </div>
    </SectionFrame>
  );
}
