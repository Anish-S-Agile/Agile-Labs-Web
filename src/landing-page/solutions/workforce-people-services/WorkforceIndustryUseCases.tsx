import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { industryUseCaseItems } from "./workforceContent";

const CARD_WIDTH = 380;
const CARD_GAP = 24;

/**
 * Same horizontal scroll-snap carousel mechanic as
 * government-defence/GovDefenceWhoWeHelp.tsx (plain CSS scroll-snap, not
 * Stripe's own carousel controller) — this reference page's version has 5
 * cards instead of 4, so the progress-track indicator width is sized for
 * a fifth of the track rather than a quarter.
 */
export function WorkforceIndustryUseCases() {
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
          <p className="text-sm font-semibold text-[#F47920]">Industry use cases</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0E27] sm:text-4xl">
            Join the organisations already growing on Axpert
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
        {industryUseCaseItems.map((item, i) => (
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
          style={{ width: "20%", left: `${progress * 80}%` }}
        />
      </div>
    </SectionFrame>
  );
}
