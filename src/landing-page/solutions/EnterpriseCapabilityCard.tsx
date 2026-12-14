import { EnterpriseCardShadow } from "./EnterpriseCardShadow";
import type { EnterpriseCapability } from "./enterpriseContent";

// titleColor/textColor match Stripe's own tokens (#0A0E27 / #425466); accent
// uses the Axpert brand orange instead of Stripe's blurple, per request.
const ACCENT = "#F47920";

function ExploreLink() {
  return (
    <a
      href="#"
      className="group inline-flex items-center gap-2 text-sm font-semibold transition-opacity duration-300 hover:opacity-80"
      style={{ color: ACCENT }}
    >
      Explore
      <span
        className="flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-y-0.5"
        style={{ backgroundColor: `${ACCENT}1A` }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke={ACCENT}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </span>
    </a>
  );
}

/**
 * The image/mockup slot renders the real screenshot when one is supplied
 * (via CSS background so per-image position/zoom overrides are easy),
 * falling back to a plain white panel — matching Stripe's clean look —
 * when there's nothing to show yet.
 */
export function EnterpriseCapabilityCard({
  capability,
}: {
  capability: EnterpriseCapability;
}) {
  return (
    <div className="group relative h-full w-full">
      <EnterpriseCardShadow />
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[10px] border border-black/5">
        <div
          className="min-h-0 flex-[2.2] bg-white/85"
          style={
            capability.imageSrc
              ? {
                  backgroundImage: `url(${capability.imageSrc})`,
                  backgroundSize: capability.imageSize ?? "cover",
                  backgroundPosition: capability.imagePosition ?? "center top",
                  backgroundRepeat: "no-repeat",
                }
              : undefined
          }
        />
        <div className="shrink-0 border-t border-black/5 bg-white p-6">
          <h3 className="text-lg font-bold tracking-tight text-[#0A0E27] sm:text-xl">
            {capability.title}
          </h3>
          <p
            className="mt-3 text-sm leading-6 text-[#425466]"
            style={{ opacity: "var(--capability-desc-opacity, 0)" }}
          >
            {capability.description}
          </p>
          <div className="mt-5">
            <ExploreLink />
          </div>
        </div>
      </div>
    </div>
  );
}
