import { LogoLoop, type LogoLoopItem } from "../components/LogoLoop";
import { enterpriseTickerItems, type TickerItem } from "./enterpriseContent";

function TickerEntry({ label, text }: TickerItem) {
  return (
    <span className="flex items-center gap-3 text-xs whitespace-nowrap sm:text-sm">
      <span className="font-semibold text-[#93C5FD]">{label}</span>
      <span className="font-medium text-white/70">{text}</span>
      <svg
        width="9"
        height="9"
        viewBox="0 0 10 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="shrink-0 text-white/35"
      >
        <path d="M0.5 5.5h7" />
        <path d="M1.5 1.5l4 4-4 4" />
      </svg>
    </span>
  );
}

const tickerLogos: LogoLoopItem[] = enterpriseTickerItems.map((item) => ({
  node: <TickerEntry {...item} />,
  ariaLabel: `${item.label}: ${item.text}`,
}));

export function EnterpriseTicker() {
  return (
    <div className="relative z-10 border-b border-white/10">
      <LogoLoop
        logos={tickerLogos}
        speed={34}
        direction="left"
        gap={40}
        logoHeight={14}
        pauseOnHover
        ariaLabel="Enterprise news and updates"
        className="py-4"
      />
    </div>
  );
}
