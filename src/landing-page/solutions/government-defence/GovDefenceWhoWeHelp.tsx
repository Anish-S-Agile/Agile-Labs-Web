import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { whoWeHelpItems } from "./govDefenceContent";

const CARD_WIDTH = 380;
const CARD_GAP = 24;

/**
 * The reference's "Who we help" is a horizontal scroll-snap carousel — fixed
 * -width cards with the next one peeking at the edge, prev/next nav
 * buttons, and a thin scroll-progress track — not a symmetric grid. The
 * scroll-snap mechanic here is implemented with plain CSS/React (a native
 * browser feature, not Stripe's own carousel controller code); real named
 * customer logos from the reference (gov.sg, ASU, Torrens, UNICEF, etc.)
 * are Stripe's own customers' trademarks and aren't reused — only Axpert's
 * own real logos appear, same as the rest of this page.
 */
export function GovDefenceWhoWeHelp() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const scrollByCard = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({ left: direction * (CARD_WIDTH + CARD_GAP), behavior: "smooth" });
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  return (
    <SectionFrame className="bg-[#F6F9FC]" contentClassName="py-16 sm:py-20">
      <div className="flex items-start justify-between gap-6">
        <ScrollReveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#F47920]">Who we help</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0E27] sm:text-4xl">
            Serving government and defence organisations of every size
          </h2>
        </ScrollReveal>

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0A0E27]/15 text-[#0A0E27] transition-colors duration-200 hover:border-[#F47920] hover:text-[#F47920]"
            aria-label="Previous"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F47920]/10 text-[#F47920] transition-colors duration-200 hover:bg-[#F47920]/20"
            aria-label="Next"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="mt-12 -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-2 [scrollbar-width:none] lg:-mx-8 lg:px-8"
      >
        {whoWeHelpItems.map((item, i) => (
          <ScrollReveal
            key={item.title}
            delayMs={i * 90}
            className="flex shrink-0 snap-start flex-col overflow-hidden rounded-lg bg-white shadow-[0px_20px_40px_-16px_rgba(10,14,39,0.1)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_24px_48px_-16px_rgba(10,14,39,0.18)]"
            style={{ width: CARD_WIDTH }}
          >
            <div className="h-2 shrink-0 bg-[#F47920]" />
            <div className="flex flex-1 flex-col justify-between px-6 py-10 sm:px-10 sm:py-20 sm:pb-[68px]">
              <div>
                <h3 className="text-base font-bold tracking-tight text-[#0A0E27]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#425466]">{item.body}</p>
              </div>
            </div>
            {item.logos && (
              <div className="relative mt-auto flex flex-wrap items-center gap-2 border-t border-[#E7ECF1] px-4 py-6 sm:gap-6 sm:px-[30px] sm:py-8">
                {item.logos.map((logo) => (
                  <img
                    key={logo.name}
                    src={logo.src}
                    alt={logo.name}
                    className="h-6 max-w-[100px] object-contain"
                  />
                ))}
              </div>
            )}
          </ScrollReveal>
        ))}
      </div>

      <div className="relative mx-auto mt-8 h-0.5 w-44 rounded-full bg-[#0A0E27]/15">
        <div
          className="absolute top-0 left-0 h-0.5 rounded-full bg-[#F47920] transition-[left] duration-150 ease-out"
          style={{ width: "25%", left: `${progress * 75}%` }}
        />
      </div>
    </SectionFrame>
  );
}
