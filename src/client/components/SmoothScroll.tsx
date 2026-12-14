import { useEffect } from "react";
import Lenis from "lenis";

export let lenisInstance: Lenis | null = null;

/** Site-wide inertial smooth scrolling (disabled for reduced-motion users
 * and inside dialogs, which keep native scrolling). */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      anchors: false,
      prevent: (node) => !!node.closest("[role=dialog], [data-lenis-prevent]"),
    });
    lenisInstance = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);
  return null;
}
