import { useEffect, useRef, useState } from "react";
import { SectionFrame } from "../components/SectionFrame";

const STATS = [
  { target: 30, suffix: "+", label: "countries running Axpert applications" },
  { target: 250, suffix: "+", label: "enterprise clients across every industry" },
  { target: 1000, suffix: "+", label: "applications built on the platform" },
  { target: 20, suffix: "+", label: "years of Agile Labs engineering" },
];

const DURATION_MS = 1400;

/** Counts a number up from 0 to `target` once it scrolls into view, easing out so it settles rather than snapping. */
function useCountUp(target: number) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        function tick(now: number) {
          const elapsed = now - start;
          const progress = Math.min(1, elapsed / DURATION_MS);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(target * eased));
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return { ref, value };
}

function StatItem({ target, suffix, label }: (typeof STATS)[number]) {
  const { ref, value } = useCountUp(target);
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-8 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47920]/50 sm:py-10">
      <p className="bg-gradient-to-r from-white to-[#FFB070] bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
        <span ref={ref}>{value.toLocaleString()}</span>
        {suffix}
      </p>
      <p className="text-muted-foreground mt-2 text-sm">{label}</p>
    </div>
  );
}

export function CareersStats() {
  return (
    <SectionFrame tone="dark" contentClassName="py-16 sm:py-24">
      <h2 className="text-foreground mx-auto max-w-2xl text-center text-2xl font-semibold sm:text-3xl">
        The scale you&rsquo;ll build for
      </h2>
      <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4">
        {STATS.map((stat) => (
          <StatItem key={stat.label} {...stat} />
        ))}
      </div>
    </SectionFrame>
  );
}
