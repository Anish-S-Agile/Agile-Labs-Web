import { useRef, useState } from "react";
import { cn } from "../../client/utils";
import { CalloutLink } from "../components/Buttons";
import { handleGradientBorderMouseMove } from "../components/GradientBorderCard";
import { SectionFrame } from "../components/SectionFrame";

/**
 * Layout mirrors a common "get started" carousel pattern (header + prev/next
 * nav, a row of complexity tabs with a progress underline, a horizontal
 * card carousel with an image panel per card, and a closing gradient
 * callout card) — reimplemented with Axpert's real product surfaces
 * (visual builder, workflow automation, custom data sources, plugins, API)
 * rather than Stripe's payments products, since Axpert doesn't process
 * payments. Each card's image panel is empty for now (see `image` on
 * CARDS below) — real screenshots go there later.
 */

type Tier = "No code" | "Low code" | "Some code" | "API";

const TIERS: { tier: Tier; caption: string; color: string }[] = [
  { tier: "No code", caption: "Fastest", color: "#1A6FC4" },
  { tier: "Low code", caption: "Fully optimised", color: "#F47920" },
  { tier: "Some code", caption: "Customisable", color: "#1A7A4A" },
  { tier: "API", caption: "Most control", color: "#7C5CE0" },
];

const CARDS: {
  tier: Tier;
  title: string;
  description: string;
  /** No image yet — swap in later; card renders an empty placeholder until then. */
  image?: string;
}[] = [
  {
    tier: "No code",
    title: "Visual App Builder",
    description:
      "Drag and drop to build forms, pages, and workflows without writing code.",
    image: "/assets/visual-app-builder.png",
  },
  {
    tier: "No code",
    title: "Custom Pages",
    description:
      "Assemble branded pages from reusable components in minutes.",
    image: "/assets/custom-pages-card.png",
  },
  {
    tier: "Low code",
    title: "Workflow Automation",
    description:
      "Automate approvals and multi-step processes with a visual workflow designer.",
    image: "/assets/workflow-automation-card.png",
  },
  {
    tier: "Low code",
    title: "Custom Data Sources",
    description:
      "Connect and model your data without hand-writing schema migrations.",
    image: "/assets/custom-data-sources-card.png",
  },
  {
    tier: "Some code",
    title: "Custom Plugins",
    description:
      "Extend Axpert with your own logic when the built-in blocks aren't enough.",
    image: "/assets/custom-plugins-card.png",
  },
  {
    tier: "API",
    title: "API Plugins",
    description:
      "Full programmatic access to build and integrate Axpert into your stack.",
    image: "/assets/api-plugins-card.png",
  },
];

const CARD_SCROLL_DISTANCE = 496;

export function GetStartedSection({ id }: { id?: string }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollRafRef = useRef<number | null>(null);
  const [activeTier, setActiveTier] = useState<Tier>("No code");

  function scrollByCard(direction: 1 | -1) {
    scrollerRef.current?.scrollBy({
      left: direction * CARD_SCROLL_DISTANCE,
      behavior: "smooth",
    });
  }

  function goToTier(tier: Tier) {
    setActiveTier(tier);
    const index = CARDS.findIndex((c) => c.tier === tier);
    cardRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
  }

  // Keeps the progress underline accurate as the carousel scrolls for any
  // reason (arrow buttons, tab clicks, or a manual drag) — finds whichever
  // card's left edge is closest to the current scroll position.
  function handleScroll() {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const scroller = scrollerRef.current;
      if (!scroller) return;
      let closestIndex = 0;
      let closestDistance = Infinity;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const distance = Math.abs(el.offsetLeft - scroller.scrollLeft);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = i;
        }
      });
      const tier = CARDS[closestIndex]?.tier;
      if (tier) setActiveTier(tier);
    });
  }

  const activeTierIndex = TIERS.findIndex((t) => t.tier === activeTier);

  return (
    <SectionFrame id={id} className="bg-white">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-[#0A0E27] sm:text-3xl">
            Get started with Axpert
          </h2>
          <p className="mt-2 max-w-lg text-base text-[#0A0E27]/60">
            Axpert offers a range of ways to build, from no-code to low-code
            to powerful APIs.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0A0E27]/15 text-[#0A0E27]/60 transition-all duration-200 hover:scale-110 hover:border-[#F47920]/60 hover:text-[#0A0E27]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M9.613 2.62 5.107 7.124h9.137v1.75H5.107l4.506 4.506-1.238 1.238-6-6L1.756 8l.619-.62 6-6 1.238 1.24Z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F47920] text-white transition-all duration-200 hover:scale-110 hover:bg-[#C85C0A]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="m6.387 2.62 4.506 4.505H1.756v1.75h9.137l-4.506 4.506 1.238 1.238 6-6L14.245 8l-.618-.62-6-6-1.239 1.24Z" />
            </svg>
          </button>
        </div>
      </div>

      <nav className="relative mt-10 border-t border-[#CBD6E0]">
        <div
          className="absolute top-0 h-1 rounded-full bg-[#F47920] transition-all duration-300"
          style={{
            width: `${100 / TIERS.length}%`,
            left: `${(activeTierIndex * 100) / TIERS.length}%`,
          }}
        />
        <div className="grid grid-cols-2 sm:grid-cols-4">
          {TIERS.map(({ tier, caption }) => (
            <button
              key={tier}
              type="button"
              onClick={() => goToTier(tier)}
              className="flex flex-col items-center gap-1 py-4 text-center"
            >
              <span
                className={cn(
                  "text-sm font-semibold",
                  tier === activeTier ? "text-[#0A0E27]" : "text-[#0A0E27]/40",
                )}
              >
                {tier}
              </span>
              <span className="text-xs text-[#0A0E27]/50">{caption}</span>
            </button>
          ))}
        </div>
      </nav>

      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="[&::-webkit-scrollbar]:hidden mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pt-3 pr-6 pb-3"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {CARDS.map((card, i) => {
          const tierMeta = TIERS.find((t) => t.tier === card.tier)!;
          return (
            <div
              key={card.title}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="flex w-[480px] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-[#E7ECF1] bg-white shadow-none transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_18px_36px_-18px_rgba(0,0,0,0.1),0px_30px_45px_-30px_rgba(50,50,93,0.25)]"
            >
              <div className="flex flex-col p-8">
                <span
                  className="w-fit rounded-full px-2.5 py-1 text-xs font-semibold"
                  style={{
                    color: tierMeta.color,
                    backgroundColor: `${tierMeta.color}1A`,
                  }}
                >
                  {card.tier}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-[#0A0E27]">
                  {card.title}
                </h3>
                <p className="mt-2 text-base leading-6 text-[#0A0E27]/70">
                  {card.description}
                </p>
                <div className="mt-3">
                  <CalloutLink href="#" hint={card.title}>Learn more</CalloutLink>
                </div>
              </div>
              <div className="aspect-[2238/1521] bg-[#F6F9FC]">
                {card.image && (
                  <img
                    src={card.image}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div
        onMouseMove={handleGradientBorderMouseMove}
        className="group relative mt-10 min-h-[22rem] overflow-hidden rounded-xl border border-[#E7ECF1] bg-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 80%) var(--my, 50%), rgba(244,121,32,0.22), rgba(124,92,224,0.22) 45%, transparent 70%)",
          }}
        />
        <div className="relative grid h-full gap-6 p-10 sm:grid-cols-[1fr_auto] sm:items-center sm:p-16">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#0A0E27]/5 px-3 py-1 text-xs font-semibold text-[#0A0E27]">
              Platform
            </span>
            <h3 className="mt-4 text-2xl font-bold text-[#0A0E27] sm:text-3xl">
              Ship faster with Axpert
            </h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-[#0A0E27]/70">
              Launch a production-ready application without a large
              engineering team, then expand it as your business grows.
            </p>
            <div className="mt-4">
              <CalloutLink href="#" hint="Launch a production-ready application without a large engineering team, deploy">Learn more</CalloutLink>
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
