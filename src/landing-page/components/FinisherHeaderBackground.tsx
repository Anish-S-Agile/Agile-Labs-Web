import { useEffect, useRef } from "react";

declare global {
  interface Window {
    FinisherHeader: new (config: Record<string, unknown>) => unknown;
  }
}

const SCRIPT_SRC = "/vendor/finisher-header.js";

function loadFinisherScript(): Promise<void> {
  const existing = document.querySelector<HTMLScriptElement>(
    `script[src="${SCRIPT_SRC}"]`,
  );
  if (existing) {
    if (window.FinisherHeader) return Promise.resolve();
    return new Promise((resolve) => {
      existing.addEventListener("load", () => resolve(), { once: true });
    });
  }

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.addEventListener("load", () => resolve(), { once: true });
    document.body.appendChild(script);
  });
}

export function FinisherHeaderBackground({
  instanceClassName = "finisher-header",
  colors = { background: "#1A6FC4", particles: ["#F47920"] },
}: {
  instanceClassName?: string;
  colors?: { background: string; particles: string[] };
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    loadFinisherScript().then(() => {
      if (cancelled || !containerRef.current) return;

      new window.FinisherHeader({
        count: 12,
        size: { min: 1300, max: 1500, pulse: 0 },
        speed: { x: { min: 0.6, max: 3 }, y: { min: 0.6, max: 3 } },
        colors,
        blending: "lighten",
        opacity: { center: 0.6, edge: 0 },
        skew: 0,
        shapes: ["c"],
        className: instanceClassName,
      });
    });

    return () => {
      cancelled = true;
      if (containerRef.current) containerRef.current.innerHTML = "";
    };
  }, [instanceClassName, colors]);

  return (
    <div
      ref={containerRef}
      className={`${instanceClassName} absolute inset-0 -z-10 h-full w-full`}
      aria-hidden="true"
    />
  );
}
