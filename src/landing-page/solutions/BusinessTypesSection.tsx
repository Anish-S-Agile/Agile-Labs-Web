import { useRef } from "react";
import { Link as WaspRouterLink, routes } from "wasp/client/router";
import { PillArrow } from "../components/Buttons";
import { SectionFrame } from "../components/SectionFrame";
import { industrySolutions } from "./industries/industrySolutions";

/**
 * Layout mirrors a common "accented card carousel" pattern (colored top-bar
 * cards, prev/next scroll nav, logo strip along the bottom of each card) —
 * populated with Axpert's own industries and its real customers. Content
 * lives in ./industries/industrySolutions.ts, shared with each industry's
 * own /solutions/:slug page so the two can't drift apart.
 */

export function BusinessTypesSection({ id }: { id?: string }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollByCard(direction: 1 | -1) {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    // Measure the actual rendered card width (it's responsive — 1/3 of the
    // scroller on large screens) rather than assuming a fixed pixel size.
    const firstCard = scroller.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard?.getBoundingClientRect().width ?? 420;
    const gap = 16; // matches gap-4
    scroller.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  }

  return (
    <SectionFrame id={id} className="bg-[#F6F9FC]" contentClassName="py-32 sm:py-40">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-[#0A0E27] sm:text-3xl">
            Build for any business type
          </h2>
          <p className="mt-2 max-w-lg text-base text-[#0A0E27]/60">
            Growing businesses across every industry run on Axpert.
            Let&rsquo;s build the right foundation for yours.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous business type"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0A0E27]/15 text-[#0A0E27]/60 transition-all duration-200 hover:scale-110 hover:border-[#F47920]/60 hover:text-[#0A0E27]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M9.613 2.62 5.107 7.124h9.137v1.75H5.107l4.506 4.506-1.238 1.238-6-6L1.756 8l.619-.62 6-6 1.238 1.24Z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next business type"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F47920] text-white transition-all duration-200 hover:scale-110 hover:bg-[#C85C0A]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="m6.387 2.62 4.506 4.505H1.756v1.75h9.137l-4.506 4.506 1.238 1.238 6-6L14.245 8l-.618-.62-6-6-1.239 1.24Z" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="[&::-webkit-scrollbar]:hidden mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pt-3 pr-6 pb-3"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {industrySolutions.map((type) => (
          <div
            key={type.slug}
            className="w-[85%] shrink-0 snap-start overflow-hidden rounded-lg bg-white shadow-none transition-shadow duration-300 hover:shadow-[0px_8px_16px_-8px_rgba(0,0,0,0.1),0px_13px_27px_-12px_rgba(50,50,93,0.25)] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
          >
            <div aria-hidden="true" className="h-2 bg-[#F47920]" />
            <div className="flex h-full min-h-[420px] flex-col p-8">
              <h3 className="text-xl font-semibold text-[#0A0E27]">
                {type.name}
              </h3>
              <p className="mt-3 text-base leading-7 text-[#0A0E27]/70">
                {type.description}
              </p>
              <div className="mt-5">
                {/* Healthcare has its own bespoke page/route, not the shared template. */}
                {type.slug === "healthcare" ? (
                  <WaspRouterLink
                    to={routes.HealthcareSolutionRoute.to}
                    className="group inline-flex items-center gap-1 text-sm font-medium text-[#F47920] transition-colors duration-300 hover:text-[#C85C0A]"
                  >
                    Learn more
                    <PillArrow />
                  </WaspRouterLink>
                ) : (
                  <WaspRouterLink
                    to={routes.IndustrySolutionRoute.to}
                    params={{ slug: type.slug }}
                    className="group inline-flex items-center gap-1 text-sm font-medium text-[#F47920] transition-colors duration-300 hover:text-[#C85C0A]"
                  >
                    Learn more
                    <PillArrow />
                  </WaspRouterLink>
                )}
              </div>
              <div
                className={
                  type.logos.length > 0
                    ? "border-border mt-auto flex items-end gap-6 border-t pt-4"
                    : "mt-auto"
                }
              >
                {type.logos.map((logo) => (
                  <img
                    key={logo.name}
                    src={logo.src}
                    alt={logo.name}
                    className="h-7 max-w-[100px] object-contain"
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
