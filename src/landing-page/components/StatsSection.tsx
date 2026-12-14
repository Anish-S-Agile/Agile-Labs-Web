import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { Globe2, Building2, Boxes, CalendarClock, type LucideIcon } from "lucide-react";
import { routes } from "wasp/client/router";
import { pillButtonClassName } from "./Buttons";
import { SectionFrame } from "./SectionFrame";

const STATS: {
  value: string;
  description: string;
  icon: LucideIcon;
}[] = [
  { value: "30+", description: "countries where Axpert applications are deployed", icon: Globe2 },
  { value: "250+", description: "enterprise clients running mission-critical apps on Axpert", icon: Building2 },
  { value: "1,000+", description: "applications built on the Axpert platform", icon: Boxes },
  { value: "27+", description: "years of Agile Labs engineering experience", icon: CalendarClock },
];

/** Counts a figure like "1,000+" up from zero the first time it is visible. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const reduce = useReducedMotion();
  const target = parseInt(value.replace(/[^\d]/g, ""), 10);
  const suffix = value.replace(/[\d,]/g, "");
  const [n, setN] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, target]);

  return (
    <span ref={ref}>
      {n.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/** Card that tilts toward the cursor in 3D and lifts its content forward. */
function TiltCard({ stat, index }: { stat: (typeof STATS)[number]; index: number }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(px, [0, 1], [-10, 10]), { stiffness: 200, damping: 20 });
  const rotateX = useSpring(useTransform(py, [0, 1], [10, -10]), { stiffness: 200, damping: 20 });
  const glowX = useTransform(px, (v) => `${v * 100}%`);
  const glowY = useTransform(py, (v) => `${v * 100}%`);
  const glow = useTransform(
    [glowX, glowY],
    ([x, y]) => `radial-gradient(260px circle at ${x} ${y}, rgba(244,121,32,0.28), transparent 65%)`,
  );
  const Icon = stat.icon;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        onMouseMove={(e) => {
          if (reduce) return;
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onMouseLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md"
      >
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: glow }} />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F47920] to-transparent opacity-60" />
        <div style={{ transform: "translateZ(40px)" }} className="relative">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#F47920] transition-transform duration-500 group-hover:scale-110">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-6 text-5xl font-bold tracking-tight text-white sm:text-6xl">
            <CountUp value={stat.value} />
          </p>
          <p className="mt-3 text-sm leading-6 text-gray-300">{stat.description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function StatsSection() {
  return (
    <SectionFrame tone="dark">
      <h2 className="mx-auto max-w-3xl bg-gradient-to-r from-[#F47920] to-[#FF5996] bg-clip-text pb-3 text-center leading-[1.2] text-4xl font-bold tracking-tight text-transparent [-webkit-text-fill-color:transparent] sm:text-5xl lg:text-6xl">
        27 years of trust
      </h2>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat, i) => (
          <TiltCard key={stat.value} stat={stat} index={i} />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href={routes.EnterpriseSolutionRoute.to}
          className={pillButtonClassName("primary")}
        >
          See how Axpert compares
        </a>
      </div>
    </SectionFrame>
  );
}
