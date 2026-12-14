import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PillArrow, pillButtonClassName } from "../components/Buttons";
import { ContactSalesModal } from "../components/ContactSalesModal";
import { SectionFrame } from "../components/SectionFrame";
import { EnterpriseCapabilityCard } from "./EnterpriseCapabilityCard";
import { EnterpriseVantaBackground } from "./EnterpriseVantaBackground";
import { EnterpriseTicker } from "./EnterpriseTicker";
import { enterpriseCapabilities } from "./enterpriseContent";

const CARD_COUNT = enterpriseCapabilities.length;
const ROTATE_INTERVAL_MS = 5000;
// Only `transform` is animated (never left/top/width/height), so this stays
// on the compositor instead of forcing layout every frame.
const MORPH_TRANSITION = "transform 900ms cubic-bezier(0.22,1,0.36,1)";

// Fanned "hand of cards" offsets, as a fraction of the stack target box's own
// size, so the fan scales with however big/narrow that box is.
const STACK_OFFSETS = [
  { dxFrac: 0, dyFrac: 0, rotate: 0, scale: 1, z: 30 },
  { dxFrac: 0.18, dyFrac: 0.12, rotate: 7, scale: 0.93, z: 20 },
  { dxFrac: -0.18, dyFrac: 0.12, rotate: -7, scale: 0.93, z: 10 },
];

const STACK_ELEVATION = [1, 0.55, 0.28];
const GRID_ELEVATION = 0.15;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function EnterpriseHeadline() {
  return (
    <div>
      <h1 className="text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        Build the next era of your{" "}
        <span className="bg-gradient-to-r from-[#F47920] via-[#FDBA74] to-[#93C5FD] bg-clip-text text-transparent">
          enterprise
        </span>
      </h1>
      <p className="mt-6 max-w-md text-base leading-7 text-white/70">
        Leading enterprises use Axpert to modernise operations — from
        government agencies scaling citizen services to hospital networks
        unifying patient care.
      </p>
      <div className="mt-8">
        <ContactSalesModal className={pillButtonClassName("primary")}>
          Contact sales
          <PillArrow />
        </ContactSalesModal>
      </div>
    </div>
  );
}

type CachedRect = { relLeft: number; relTop: number; width: number; height: number };
type CachedGeometry = { stack: CachedRect; grid: CachedRect[] };

/**
 * Desktop: the header is a normal (non-pinned) section holding an
 * auto-rotating fanned card stack. As the grid section below scrolls into
 * view, the same card elements glide out of the header and land in the
 * grid's column positions.
 *
 * Geometry (the stack box and each grid column's position/size relative to
 * the shared container) is measured once on mount/resize and cached — since
 * everything scrolls together in normal document flow, those relative
 * offsets don't change during a scroll, only the live progress does. Each
 * card is given a fixed base size/position matching its grid slot, and the
 * whole animation plays out as a single `transform: translate/scale/rotate`
 * computed from the cached numbers — no layout-triggering reads or writes
 * inside the scroll handler, so it stays on the compositor and tracks
 * scroll without jank.
 */
function DesktopHeroAndGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stackTargetRef = useRef<HTMLDivElement>(null);
  const gridSectionRef = useRef<HTMLDivElement>(null);
  const gridTargetRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frontIndexRef = useRef(0);
  const progressRef = useRef(0);
  const geometryRef = useRef<CachedGeometry | null>(null);

  useEffect(() => {
    const computeProgress = (gridSectionTop: number) => {
      const vh = window.innerHeight;
      const startAt = vh;
      const endAt = vh * 0.35;
      const t = (startAt - gridSectionTop) / (startAt - endAt);
      return Math.min(1, Math.max(0, t));
    };

    const measureGeometry = () => {
      const container = containerRef.current;
      const stackEl = stackTargetRef.current;
      if (!container || !stackEl) return;

      const containerRect = container.getBoundingClientRect();
      const stackRect = stackEl.getBoundingClientRect();
      const grid = gridTargetRefs.current.map((el): CachedRect => {
        if (!el) return { relLeft: 0, relTop: 0, width: 0, height: 0 };
        const r = el.getBoundingClientRect();
        return {
          relLeft: r.left - containerRect.left,
          relTop: r.top - containerRect.top,
          width: r.width,
          height: r.height,
        };
      });

      geometryRef.current = {
        stack: {
          relLeft: stackRect.left - containerRect.left,
          relTop: stackRect.top - containerRect.top,
          width: stackRect.width,
          height: stackRect.height,
        },
        grid,
      };

      // Fixed base size/position (matches the grid slot) — never animated,
      // only set here and on resize. The visible motion is 100% `transform`.
      for (let i = 0; i < CARD_COUNT; i++) {
        const el = cardRefs.current[i];
        const g = grid[i];
        if (!el) continue;
        el.style.left = `${g.relLeft}px`;
        el.style.top = `${g.relTop}px`;
        el.style.width = `${g.width}px`;
        el.style.height = `${g.height}px`;
        el.style.transformOrigin = "top left";
      }
    };

    const applyFrame = () => {
      const geo = geometryRef.current;
      const gridSection = gridSectionRef.current;
      if (!geo || !gridSection) return;

      const p = computeProgress(gridSection.getBoundingClientRect().top);
      progressRef.current = p;

      const eased = easeInOutCubic(p);
      const transition = p < 0.02 ? MORPH_TRANSITION : "none";
      const motionDuration = p < 0.02 ? "900ms" : "0ms";
      const frontIndex = frontIndexRef.current;
      const descOpacity = Math.min(1, Math.max(0, (p - 0.45) / 0.35));

      for (let i = 0; i < CARD_COUNT; i++) {
        const el = cardRefs.current[i];
        const g = geo.grid[i];
        if (!el || !g || g.width === 0) continue;

        const slot = (i - frontIndex + CARD_COUNT) % CARD_COUNT;
        const off = STACK_OFFSETS[slot];

        const stackLeft = geo.stack.relLeft + off.dxFrac * geo.stack.width;
        const stackTop = geo.stack.relTop + off.dyFrac * geo.stack.height;
        const stackWidth = geo.stack.width * off.scale;
        const stackHeight = geo.stack.height * off.scale;

        const left = lerp(stackLeft, g.relLeft, eased);
        const top = lerp(stackTop, g.relTop, eased);
        const width = lerp(stackWidth, g.width, eased);
        const height = lerp(stackHeight, g.height, eased);
        const rotate = lerp(off.rotate, 0, eased);

        const translateX = left - g.relLeft;
        const translateY = top - g.relTop;
        const scaleX = width / g.width;
        const scaleY = height / g.height;

        const elevation = lerp(STACK_ELEVATION[slot], GRID_ELEVATION, eased);

        el.style.transition = transition;
        el.style.transform =
          `translate(${translateX}px, ${translateY}px) ` +
          `scale(${scaleX}, ${scaleY}) rotate(${rotate}deg)`;
        el.style.zIndex = String(eased < 0.5 ? off.z : 10);
        el.style.setProperty("--capability-desc-opacity", String(descOpacity));
        el.style.setProperty("--card-elevation", String(elevation));
        el.style.setProperty("--card-settle", String(eased));
        el.style.setProperty("--card-motion-transition-duration", motionDuration);
      }
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          applyFrame();
        });
      }
    };
    const onResize = () => {
      measureGeometry();
      applyFrame();
    };

    measureGeometry();
    applyFrame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const rotateId = window.setInterval(() => {
      if (progressRef.current > 0.05) return;
      frontIndexRef.current = (frontIndexRef.current + 1) % CARD_COUNT;
      applyFrame();
    }, ROTATE_INTERVAL_MS);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.clearInterval(rotateId);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <SectionFrame first contentClassName="max-w-[96rem] px-0 py-0 sm:py-0 lg:px-0">
        <div className="relative overflow-hidden bg-[#141B36]">
          <EnterpriseVantaBackground />
          <div className="relative z-10 flex min-h-[85vh] flex-col">
            <EnterpriseTicker />
            <div className="flex flex-1 items-center px-6 lg:px-12">
              <div className="mx-auto grid w-full max-w-[84rem] grid-cols-[1fr_auto] items-center gap-8">
                <EnterpriseHeadline />
                <div
                  ref={stackTargetRef}
                  className="h-[31rem] w-80 justify-self-end xl:h-[35rem] xl:w-96"
                />
              </div>
            </div>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame contentClassName="max-w-[96rem]">
        <div ref={gridSectionRef} className="mx-auto grid max-w-6xl grid-cols-3 gap-6">
          {enterpriseCapabilities.map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                gridTargetRefs.current[i] = el;
              }}
              className="invisible h-[31rem] xl:h-[35rem]"
            />
          ))}
        </div>
      </SectionFrame>

      <div className="pointer-events-none absolute inset-0 z-10">
        {enterpriseCapabilities.map((capability, i) => (
          <div
            key={capability.title}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="pointer-events-auto absolute"
          >
            <EnterpriseCapabilityCard capability={capability} />
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileHeroCard() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % CARD_COUNT);
    }, ROTATE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto h-[29rem] w-full max-w-sm">
      {enterpriseCapabilities.map((capability, i) => (
        <div
          key={capability.title}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={
            {
              opacity: i === index ? 1 : 0,
              zIndex: i === index ? 10 : 0,
              "--card-elevation": i === index ? 1 : 0,
            } as CSSProperties
          }
        >
          <EnterpriseCapabilityCard capability={capability} />
        </div>
      ))}
    </div>
  );
}

function MobileHero() {
  return (
    <div className="relative overflow-hidden bg-[#141B36]">
      <EnterpriseVantaBackground />
      <div className="relative z-10">
        <EnterpriseTicker />
        <div className="px-6 py-16 sm:px-8">
          <EnterpriseHeadline />
          <div className="mt-12">
            <MobileHeroCard />
          </div>
        </div>
      </div>
    </div>
  );
}

const RESOLVED_CARD_STYLE = {
  "--capability-desc-opacity": 1,
  "--card-elevation": 0.15,
  "--card-settle": 1,
} as CSSProperties;

function EnterpriseCapabilitiesGrid() {
  return (
    <div className="mx-auto grid max-w-sm grid-cols-1 gap-6 px-6 py-16 sm:max-w-2xl sm:grid-cols-2 sm:px-8">
      {enterpriseCapabilities.map((capability) => (
        <div key={capability.title} className="h-[29rem]" style={RESOLVED_CARD_STYLE}>
          <EnterpriseCapabilityCard capability={capability} />
        </div>
      ))}
    </div>
  );
}

export function EnterpriseHero() {
  return (
    <>
      <div className="hidden lg:block">
        <DesktopHeroAndGrid />
      </div>
      <div className="lg:hidden">
        <SectionFrame first contentClassName="max-w-[96rem] px-0 py-0 sm:py-0 lg:px-0">
          <MobileHero />
        </SectionFrame>
        <SectionFrame contentClassName="max-w-[96rem] px-0 py-0 sm:px-0 sm:py-0">
          <EnterpriseCapabilitiesGrid />
        </SectionFrame>
      </div>
    </>
  );
}
