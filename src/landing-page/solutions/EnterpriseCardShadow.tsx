const SHADOW_RGB = "10, 20, 45";
const TOP_MASK = "linear-gradient(#000, #000 50%, transparent 50%)";
const BOTTOM_MASK = "linear-gradient(transparent, transparent 50%, #000 50%)";

const MOTION_TRANSITION =
  "filter var(--card-motion-transition-duration, 700ms) cubic-bezier(0.22,1,0.36,1), " +
  "background-color var(--card-motion-transition-duration, 700ms) cubic-bezier(0.22,1,0.36,1), " +
  "transform var(--card-motion-transition-duration, 700ms) cubic-bezier(0.22,1,0.36,1)";

/**
 * The bottom half is masked to only the lower 50% of the shadow shape and
 * translates further away as --card-elevation rises, so the shadow appears
 * to trail out behind a card as it lifts off the stack — the top half stays
 * tucked close, matching how a real cast shadow behaves under a tilted card.
 */
function ShadowFill({ half }: { half: "top" | "bottom" }) {
  const isBottom = half === "bottom";
  return (
    <div
      className="absolute inset-0 rounded-2xl"
      style={{
        WebkitMaskImage: isBottom ? BOTTOM_MASK : TOP_MASK,
        maskImage: isBottom ? BOTTOM_MASK : TOP_MASK,
      }}
    >
      <div
        className="absolute -inset-x-[6%] -inset-y-[8%] rounded-[1.75rem]"
        style={{
          backgroundColor: `rgba(${SHADOW_RGB}, calc(0.22 + var(--card-elevation, 0) * 0.2))`,
          filter: "blur(calc(16px + var(--card-elevation, 0) * 26px))",
          transform: isBottom
            ? "translateY(calc(var(--card-elevation, 0) * 26px))"
            : undefined,
          transition: MOTION_TRANSITION,
        }}
      />
    </div>
  );
}

/** The settled, grounded shadow that fades in once a card has landed in the grid. */
function ShadowSolid() {
  return (
    <div
      className="absolute inset-[6%] rounded-[10px]"
      style={{
        backgroundColor: `rgba(${SHADOW_RGB}, 0.16)`,
        filter: "blur(10px)",
        opacity: "var(--card-settle, 0)",
        transition: `opacity var(--card-motion-transition-duration, 700ms) ease`,
      }}
    />
  );
}

/** Extra glow shown on hover, independent of scroll/rotation state. */
function ShadowHoverGlow() {
  return (
    <div
      className="absolute -inset-[4%] rounded-[1.75rem] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
      style={{
        backgroundColor: `rgba(${SHADOW_RGB}, 0.38)`,
        filter: "blur(34px)",
      }}
    />
  );
}

/**
 * Three-layer shadow system behind the card: an ambient top/bottom-split
 * shadow that reacts to --card-elevation, a solid grounded shadow that fades
 * in via --card-settle once the card reaches the grid, and a hover glow.
 * Mirrors the idle/solid/hover shadow split used on Stripe's own enterprise
 * hero cards, driven here by CSS custom properties instead of a JS rig.
 */
export function EnterpriseCardShadow() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <ShadowFill half="top" />
      <ShadowFill half="bottom" />
      <ShadowSolid />
      <ShadowHoverGlow />
    </div>
  );
}
