import { useEffect, useRef } from "react";
import * as THREE from "three-vanta";

type VantaEffect = {
  destroy: () => void;
  setOptions: (options: Record<string, unknown>) => void;
};
type VantaFactory = (options: Record<string, unknown>) => VantaEffect;

const SCROLL_STOP_DELAY_MS = 500;
const IDLE_SPEED = 0;
const SCROLL_SPEED = 1;

// vanta's UMD build ends up double-wrapped as { default: { default: fn } }
// after Vite's CJS interop, so unwrap defensively rather than assume a depth.
function unwrapVantaFactory(mod: unknown): VantaFactory {
  let candidate = mod;
  while (
    candidate &&
    typeof candidate === "object" &&
    "default" in candidate &&
    typeof (candidate as { default: unknown }).default !== "undefined"
  ) {
    candidate = (candidate as { default: unknown }).default;
  }
  return candidate as VantaFactory;
}

/**
 * Vanta's effects need three.js r124 or earlier (they still call the
 * THREE.Geometry API, removed in three r125+). This app's own three.js is
 * far newer, so we pin a second copy aliased as "three-vanta" in
 * package.json and hand it to Vanta explicitly via the `THREE` option,
 * instead of letting it fall back to a global — keeps this effect isolated
 * from the app's real three.js usage elsewhere.
 *
 * Dots — a plain grid of dots (no connecting lines) that drifts gently.
 * It sits still (speed 0) until the page is actually scrolled, then
 * animates for as long as scrolling continues and settles back to still
 * ~500ms after it stops — driven by Vanta's own `speed` option rather
 * than fighting its internal render loop.
 *
 * Unlike most other Vanta effects, `dots` doesn't read the `THREE` option
 * at all — it reads `window.THREE` once, at module-evaluation time (`let l
 * = window.THREE` at the top of the file), not lazily inside init. Because
 * we'd normally `import` it statically, that evaluation happens before any
 * of our own code runs, so setting `window.THREE` inside the effect is
 * always too late. Importing it dynamically instead lets us set the global
 * immediately beforehand, so it's actually in place when the module body
 * runs — then we restore whatever was there.
 */
export function EnterpriseVantaBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let cancelled = false;
    let effect: VantaEffect | undefined;
    let stopTimer: number | undefined;
    let isAnimating = false;
    let onScroll: (() => void) | undefined;

    (async () => {
      const globalWithThree = window as unknown as { THREE?: unknown };
      const previousGlobalThree = globalWithThree.THREE;
      globalWithThree.THREE = THREE;
      const mod = await import("vanta/dist/vanta.dots.min.js");
      globalWithThree.THREE = previousGlobalThree;

      if (cancelled || !containerRef.current) return;

      const DOTS = unwrapVantaFactory(mod);
      effect = DOTS({
        el: containerRef.current,
        THREE,
        minHeight: 200,
        minWidth: 200,
        scale: 1,
        scaleMobile: 1,
        color: 0xf47920,
        backgroundColor: 0x141b36,
        showLines: false,
        size: 3,
        spacing: 35,
        speed: IDLE_SPEED,
      });

      onScroll = () => {
        if (!isAnimating) {
          isAnimating = true;
          effect!.setOptions({ speed: SCROLL_SPEED });
        }
        window.clearTimeout(stopTimer);
        stopTimer = window.setTimeout(() => {
          isAnimating = false;
          effect!.setOptions({ speed: IDLE_SPEED });
        }, SCROLL_STOP_DELAY_MS);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
    })();

    return () => {
      cancelled = true;
      if (onScroll) window.removeEventListener("scroll", onScroll);
      window.clearTimeout(stopTimer);
      effect?.destroy();
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0" aria-hidden="true" />;
}
