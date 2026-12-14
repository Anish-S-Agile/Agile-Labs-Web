import { useEffect, useState } from "react";
import { cn } from "../../client/utils";
import { ContactSalesModal } from "../components/ContactSalesModal";

const ACCENT = "#F47920";
const NAV_HEIGHT_PX = 64;
const ACTIVE_LINE_PX = 96;

const ARROW = (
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
);

export type EnterpriseFixedNavItem = { id: string; label: string };

/**
 * Replaces the site's normal nav (visually — it sits above it via z-index,
 * the real nav is untouched underneath) once the tracked sections are being
 * scrolled through, giving quick jump links between them plus a scroll
 * progress indicator, the way Stripe's enterprise hub page does.
 */
export function EnterpriseFixedNav({
  items,
  requireLastVisible = true,
}: {
  items: EnterpriseFixedNavItem[];
  /** When true (default), the bar also hides once the last tracked section
   * has scrolled out of view (matches the Enterprise page). When false, the
   * bar stays visible for the rest of the page once shown — it only
   * disappears again by scrolling back above the first tracked section. */
  requireLastVisible?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sectionEls = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sectionEls.length === 0) return;

    const firstEl = sectionEls[0];
    const lastEl = sectionEls[sectionEls.length - 1];

    let ticking = false;
    const update = () => {
      ticking = false;
      const firstTop = firstEl.getBoundingClientRect().top;
      const lastBottom = lastEl.getBoundingClientRect().bottom;

      setVisible(
        requireLastVisible
          ? firstTop <= 0 && lastBottom > NAV_HEIGHT_PX
          : firstTop <= 0,
      );

      let current = sectionEls[0].id;
      for (const el of sectionEls) {
        if (el.getBoundingClientRect().top <= ACTIVE_LINE_PX) current = el.id;
      }
      setActiveId(current);

      const totalRange = lastBottom - firstTop;
      const scrolledIntoRange = -firstTop;
      setProgress(
        totalRange > 0 ? Math.min(1, Math.max(0, scrolledIntoRange / totalRange)) : 0,
      );
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items, requireLastVisible]);

  if (items.length === 0) return null;

  return (
    <nav
      className={cn(
        // pb-3: the real site nav becomes a floating rounded pill (offset
        // top-4 from the very top) once scrolled, which is slightly taller
        // than this bar's own content — the extra bottom padding gives a
        // safety margin so that pill never peeks out from underneath.
        "fixed inset-x-0 top-0 z-[60] border-b bg-white pb-3 shadow-[0_18px_36px_-18px_rgba(0,0,0,0.1),0_30px_45px_-30px_rgba(50,50,93,0.25)] transition-all duration-300",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0",
      )}
      style={{ borderColor: "#E3E8F0" }}
      aria-hidden={!visible}
    >
      <div
        className="mx-auto flex items-center gap-8 px-6 lg:px-8"
        style={{ height: NAV_HEIGHT_PX, maxWidth: "96rem" }}
      >
        <ul className="flex flex-1 items-center gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                className="text-sm font-medium whitespace-nowrap transition-colors duration-200"
                style={{ color: activeId === item.id ? ACCENT : "#0A0E27" }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <ContactSalesModal className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F47920] px-4 py-2 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#C85C0A]">
          Contact sales
          {ARROW}
        </ContactSalesModal>
      </div>
      <div
        className="h-[2px] transition-[width] duration-150 ease-out"
        style={{ backgroundColor: ACCENT, width: `${progress * 100}%` }}
      />
    </nav>
  );
}
