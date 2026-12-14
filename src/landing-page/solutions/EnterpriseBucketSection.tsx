import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { EnterpriseGuideArt } from "./EnterpriseGuideArt";
import { SectionFrame } from "../components/SectionFrame";
import { cn } from "../../client/utils";
import { SmartAnchor } from "../components/Buttons";
import { resolveLink, resolveResourceLink } from "../utils/linkTargets";

const ACCENT = "#F47920";
const CARD_BG = "#F6F9FC";
const BORDER = "#CBD6E0";

const ARROW = (
  <svg
    width="10"
    height="10"
    viewBox="0 0 10 10"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
  >
    <path d="M0.5 5.5h7" />
    <path d="M1.5 1.5l4 4-4 4" />
  </svg>
);

export type BucketItemContent = {
  title: string;
  description: string;
  links: { label: string; href: string }[];
  imageSrc?: string;
  /** CSS background-position for the image (defaults to "center top"). */
  imagePosition?: string;
  /** CSS background-size (e.g. "auto 200%" to zoom into a slice of a tall image). Defaults to "cover". */
  imageSize?: string;
  /** "row" (default): text left, image right. "stacked": text on top, image fills the full width below it.
   * "overlay": image is a full-width background layer behind the text (occupying the card's bottom half),
   * with the text/pills rendered on top of it instead of below it. */
  layout?: "row" | "stacked" | "overlay";
  /** Tailwind width class for the "row" layout's image column. Defaults to "sm:w-2/5". */
  imageWidthClass?: string;
  /** "row" layout only: render the image as an inset, bordered, shadowed
   * floating panel instead of bleeding flush to the card's edges. */
  imageFloating?: boolean;
  /** Custom content rendered inside the floating panel (imageFloating)
   * instead of an image — e.g. a small mock UI illustrating the feature.
   * Takes priority over imageSrc when both are set. */
  panelContent?: ReactNode;
  /** imageFloating only: lift the panel up slightly on hover (bottom-anchored
   * scale, shadow removed on hover), matching the Quickstart card's effect. */
  imageHover?: boolean;
  /** "row" layout only: override the card's default sm:min-h-[26rem]. Pass ""
   * to let the card size itself to its content instead of a fixed floor —
   * pairs with a floating panel short enough to end where the text does. */
  cardMinHeightClass?: string;
  /** imageFloating only: drop the right-side inset too (not just the
   * bottom), so the panel sits flush against the card's right edge as well
   * — reads as emerging from the card's bottom-right corner. */
  imageFlushRight?: boolean;
  /** "row" layout only (both the flush-background and imageFloating
   * variants): slide the image in on scroll, from this direction, once it
   * enters the viewport. Unset (default) means no animation — opt-in per
   * item rather than a blanket effect on every bucket section. */
  imageRevealDirection?: "right" | "bottom";
};

export type BucketListingContent = {
  type: string;
  title: string;
  href: string;
  stat?: string;
  /** Which EnterpriseGuideArt color/pattern variant to use for "Guide" resources. */
  guideVariant?: 1 | 2 | 3;
  /** Company/organisation logo shown centered in "Case study" thumbnails. */
  logoSrc?: string;
};

/**
 * One-shot slide-in-on-scroll for a bucket item's image — starts offset
 * (right or bottom) and fully transparent, animates to its resting position
 * the first time it crosses into the viewport, then stays put. Returns a
 * no-op ref/className when direction is unset so callers can always attach
 * it without an extra conditional.
 */
function useScrollReveal(direction: "right" | "bottom" | undefined) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!direction) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [direction]);

  if (!direction) return { ref, className: "" };

  return {
    ref,
    className: cn(
      "transition-all duration-700 ease-out",
      visible
        ? "translate-x-0 translate-y-0 opacity-100"
        : direction === "right"
          ? "translate-x-16 opacity-0"
          : "translate-y-16 opacity-0",
    ),
  };
}

function BucketItemLinks({ links }: { links: { label: string; href: string }[] }) {
  if (links.length === 0) return null;
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {links.map((link) => {
        const target = resolveLink(link.href, link.label);
        if (!target) return null;
        return (
          <SmartAnchor
            key={link.label}
            href={target}
            className="inline-flex items-center rounded-[8px] border px-3 py-2.5 text-[11px] font-medium transition-opacity duration-300 hover:opacity-80"
          >
            <span style={{ color: ACCENT }}>{link.label}</span>
          </SmartAnchor>
        );
      })}
    </div>
  );
}

function BucketItemCard({ item }: { item: BucketItemContent }) {
  const reveal = useScrollReveal(item.imageRevealDirection);
  const imageStyle = item.imageSrc
    ? {
        backgroundImage: `url(${item.imageSrc})`,
        backgroundSize: item.imageSize ?? "cover",
        backgroundPosition: item.imagePosition ?? "center top",
        backgroundRepeat: "no-repeat",
        // Matches the card's own background so an uncropped ("contain")
        // image's letterbox gaps blend in instead of showing stark white.
        backgroundColor: CARD_BG,
      }
    : undefined;

  if (item.layout === "stacked") {
    return (
      <div
        className="flex flex-col overflow-hidden rounded-[6px] border sm:min-h-[26rem]"
        style={{ backgroundColor: CARD_BG, borderColor: BORDER }}
      >
        <div className="shrink-0 p-10 pb-0">
          <h3 className="text-lg font-bold tracking-tight text-[#0A0E27]">{item.title}</h3>
          <p className="mt-3 max-w-md text-sm leading-6 text-[#425466]">
            {item.description}
          </p>
          <BucketItemLinks links={item.links} />
        </div>
        {/* Full width, cropped and bottom/center-anchored on purpose. */}
        <div className="mt-8 h-64 w-full flex-1" style={imageStyle} />
      </div>
    );
  }

  if (item.layout === "overlay") {
    return (
      <div
        className="relative overflow-hidden rounded-[6px] border sm:h-[26rem]"
        style={{ backgroundColor: CARD_BG, borderColor: BORDER }}
      >
        {/* Image sits behind the text as a bottom-anchored background layer
            (exactly half the card's height) instead of a separate block
            below it — the pills/text render on top (z-10) so the image
            reads as bleeding up from behind them. */}
        <div
          ref={reveal.ref}
          className={`absolute inset-x-0 bottom-0 z-0 h-1/2 ${reveal.className}`}
          style={imageStyle}
        />
        <div className="relative z-10 p-10">
          <h3 className="text-lg font-bold tracking-tight text-[#0A0E27]">{item.title}</h3>
          <p className="mt-3 max-w-md text-sm leading-6 text-[#425466]">
            {item.description}
          </p>
          <BucketItemLinks links={item.links} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-[6px] border sm:flex-row sm:items-stretch ${item.cardMinHeightClass ?? "sm:min-h-[26rem]"}`}
      style={{ backgroundColor: CARD_BG, borderColor: BORDER }}
    >
      <div className="min-w-0 flex-1 p-10">
        <h3 className="text-lg font-bold tracking-tight text-[#0A0E27]">{item.title}</h3>
        <p className="mt-3 max-w-md text-sm leading-6 text-[#425466]">
          {item.description}
        </p>
        <BucketItemLinks links={item.links} />
      </div>
      {item.imageFloating ? (
        <div
          ref={reveal.ref}
          className={`mt-8 flex shrink-0 items-end justify-center p-6 pb-0 sm:mt-0 sm:self-stretch sm:p-8 sm:pb-0 ${item.imageFlushRight ? "pr-0 sm:pr-0" : ""} ${item.imageWidthClass ?? "sm:w-2/5"} ${reveal.className}`}
        >
          <div
            className={`h-full w-full origin-bottom overflow-hidden border bg-white shadow-[0px_10px_24px_-10px_rgba(0,0,0,0.12),0px_20px_36px_-14px_rgba(50,50,93,0.28)] ${item.imageHover ? "transition-all duration-300 hover:scale-[1.03] hover:shadow-none" : ""}`}
            style={{ borderColor: BORDER }}
          >
            {item.panelContent ??
              (item.imageSrc && (
                <img
                  src={item.imageSrc}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: item.imagePosition ?? "center top" }}
                />
              ))}
          </div>
        </div>
      ) : (
        /* Graphic placeholder — becomes the real screenshot when imageSrc is set.
           Deliberately unpadded (unlike the text column) so it bleeds flush
           to the card's own right/top/bottom edges instead of sitting inset. */
        <div
          ref={reveal.ref}
          className={`mt-8 h-56 w-full shrink-0 sm:mt-0 sm:h-auto sm:self-stretch ${item.imageWidthClass ?? "sm:w-2/5"} ${reveal.className}`}
          style={imageStyle}
        />
      )}
    </div>
  );
}

/**
 * Parses a stat like "1.2M+", "99.9%", or "50+" into its leading numeric
 * value and trailing suffix, counts up from 0 to that value once the card
 * scrolls into view, and re-appends the original suffix/decimal precision
 * at every frame — so "1.2M+" counts 0.0M+ → 1.2M+, "99.9%" counts
 * 0.0% → 99.9%, etc. Falls back to the raw string if it doesn't parse.
 */
function AnimatedStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);
  const match = value.match(/^([\d.]+)(.*)$/);
  const [display, setDisplay] = useState(match ? `0${match[2]}` : value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    const [, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        const duration = 1500;
        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay((target * eased).toFixed(decimals) + suffix);
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{display}</span>;
}

function BucketListingCard({ resource }: { resource: BucketListingContent }) {
  const target = resolveResourceLink(resource);
  const Wrapper = ({ children }: { children: ReactNode }) =>
    target ? (
      <SmartAnchor href={target} className="group block">
        {children}
      </SmartAnchor>
    ) : (
      <div className="block">{children}</div>
    );
  return (
    <Wrapper>
      {/* Thumbnail placeholder — real guide/case-study art dropped in later */}
      <div
        className="flex h-36 w-full items-center justify-center overflow-hidden rounded-[6px] border"
        style={{ backgroundColor: CARD_BG, borderColor: BORDER }}
      >
        {resource.stat && (
          <span
            className="stat-gradient-shimmer bg-gradient-to-r from-[#FDBA74] via-[#F47920] to-[#C2410C] bg-clip-text text-5xl font-bold text-transparent sm:text-6xl"
            style={{ WebkitTextFillColor: "transparent" }}
          >
            <AnimatedStat value={resource.stat} />
          </span>
        )}
        {!resource.stat && resource.type === "Guide" && (
          <EnterpriseGuideArt variant={resource.guideVariant ?? 1} />
        )}
        {!resource.stat && resource.type === "Case study" && resource.logoSrc && (
          <img
            src={resource.logoSrc}
            alt=""
            className="max-h-16 max-w-[65%] object-contain"
          />
        )}
      </div>
      <div className="mt-2">
        <p className="text-[11px] text-[#425466]">{resource.type}</p>
        <h4 className="mt-1 text-xs leading-4 font-bold text-[#0A0E27]">
          {resource.title}
        </h4>
        {target && (
          <span
            className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium"
            style={{ color: ACCENT }}
          >
            Learn more
            {ARROW}
          </span>
        )}
      </div>
    </Wrapper>
  );
}

/**
 * A per-capability deep-dive section: a bordered feature card list on the
 * left and a sticky column of resource cards (guide/case study/stat) on the
 * right — mirrors the bento layout Stripe uses to expand on each of its
 * enterprise hub hero cards further down the page.
 */
export function EnterpriseBucketSection({
  id,
  title,
  description,
  items,
  resources,
}: {
  id?: string;
  title: string;
  description: string;
  items: BucketItemContent[];
  resources: BucketListingContent[];
}) {
  return (
    <SectionFrame id={id} className="overflow-visible" contentClassName="max-w-[96rem]">
      <div className="max-w-2xl">
        <h2 className="text-4xl font-bold tracking-tight text-[#0A0E27] sm:text-5xl">
          {title}
        </h2>
        <p className="mt-4 text-lg text-[#425466] sm:text-xl">{description}</p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:items-start lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-2">
          {items.map((item) => (
            <BucketItemCard key={item.title} item={item} />
          ))}
        </div>
        <aside className="flex flex-col gap-5 lg:sticky lg:top-24">
          {resources.map((resource) => (
            <BucketListingCard key={resource.title} resource={resource} />
          ))}
        </aside>
      </div>
    </SectionFrame>
  );
}
