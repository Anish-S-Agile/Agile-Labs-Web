import { useRef } from "react";
import { routes } from "wasp/client/router";
import {
  GradientBorderOverlay,
  handleGradientBorderMouseMove,
} from "../components/GradientBorderCard";
import { SectionFrame } from "../components/SectionFrame";
import { CULTURE_LINKS } from "./careersContent";

const CULTURE_HREFS = [
  routes.DeveloperGuideRoute.to,
  routes.GovernmentDefenceSolutionRoute.to,
  routes.HealthcareSolutionRoute.to,
  routes.StartupSolutionRoute.to,
  routes.EnterpriseSolutionRoute.to,
];

export function CareersCultureCarousel({ id }: { id: string }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollByCard(direction: 1 | -1) {
    scrollerRef.current?.scrollBy({ left: direction * 320, behavior: "smooth" });
  }

  return (
    <SectionFrame id={id}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
            Stay curious
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl text-lg leading-7">
            A closer look at what teams are actually building on Axpert.
          </p>
        </div>

        <div className="flex gap-2 self-end">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous"
            className="border-border text-muted-foreground flex h-9 w-9 items-center justify-center rounded-md border transition-colors duration-300 hover:border-[#F47920]/60"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M9.613 2.62 5.107 7.124h9.137v1.75H5.107l4.506 4.506-1.238 1.238-6-6L1.756 8l.619-.62 6-6 1.238 1.24Z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next"
            className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F47920] text-white transition-colors duration-300 hover:bg-[#C85C0A]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="m6.387 2.62 4.506 4.505H1.756v1.75h9.137l-4.506 4.506 1.238 1.238 6-6L14.245 8l-.618-.62-6-6-1.239 1.24Z" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="[&::-webkit-scrollbar]:hidden mt-10 -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pt-3 pr-6 pb-3 pl-6 lg:-mx-8 lg:pl-8"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {CULTURE_LINKS.map((item, i) => (
          <a
            key={item.title}
            href={CULTURE_HREFS[i]}
            onMouseMove={handleGradientBorderMouseMove}
            className="group border-border bg-card relative w-80 shrink-0 snap-start overflow-hidden rounded-lg border p-6 transition-transform duration-500 ease-out hover:-translate-y-1"
          >
            <GradientBorderOverlay />
            <h3 className="text-foreground text-lg font-semibold">{item.title}</h3>
            <p className="text-muted-foreground mt-2 text-sm leading-6">
              {item.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#F47920]">
              {item.linkText}
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                <path d="M0.5 5.5h7" />
                <path d="M1.5 1.5l4 4-4 4" />
              </svg>
            </span>
          </a>
        ))}
      </div>
    </SectionFrame>
  );
}
