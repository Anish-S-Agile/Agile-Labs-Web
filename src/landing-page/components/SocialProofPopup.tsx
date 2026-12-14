import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const MOUNT_DELAY_MS = 4000;
const CYCLE_MS = 6000;
const DISMISS_KEY = "axpert-social-proof-dismissed";

interface Testimonial {
  name: string;
  role: string;
  avatarSrc: string;
  quote: string;
}

/**
 * A small rotating "social proof" card, fixed to the bottom-left corner
 * (bottom-right is already taken by the toast notifications and the cookie
 * consent banner). Cycles through `testimonials` forever with a fade/slide
 * transition, pausing while hovered, and stays dismissed for the rest of the
 * browser session once closed.
 */
export function SocialProofPopup({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const hoveredRef = useRef(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === "1") {
        setDismissed(true);
        return;
      }
    } catch {
      // sessionStorage unavailable (private mode etc.) — just show the popup
    }
    const timer = window.setTimeout(() => setMounted(true), MOUNT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!mounted || testimonials.length <= 1) return;
    const interval = window.setInterval(() => {
      if (hoveredRef.current) return;
      setVisible(false);
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % testimonials.length);
        setVisible(true);
      }, 300);
    }, CYCLE_MS);
    return () => window.clearInterval(interval);
  }, [mounted, testimonials.length]);

  function handleDismiss() {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ignore — nothing to persist if storage is unavailable
    }
  }

  if (dismissed || !mounted || testimonials.length === 0) return null;

  const current = testimonials[index];

  return (
    <div
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className="fixed bottom-6 left-6 z-50 w-72 sm:w-80"
      role="status"
      aria-live="off"
    >
      <div
        className={`border-border bg-card relative rounded-lg border p-4 shadow-2xl transition-all duration-300 ease-out motion-reduce:transition-none ${
          visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss"
          className="text-muted-foreground hover:text-foreground absolute top-2 right-2 rounded-sm p-1 transition-colors duration-200"
        >
          <X className="h-3.5 w-3.5" />
        </button>
        <div className="flex items-start gap-3 pr-4">
          <img
            src={current.avatarSrc}
            alt=""
            className="border-border h-9 w-9 shrink-0 rounded-full border bg-white object-contain p-1"
          />
          <div className="min-w-0">
            <p className="text-foreground text-xs leading-5 italic">
              &ldquo;{current.quote}&rdquo;
            </p>
            <p className="text-muted-foreground mt-1.5 truncate text-[11px] font-semibold">
              {current.name} · {current.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
