import {
  Bell,
  Database,
  GitBranch,
  Link2,
  Recycle,
  ShieldCheck,
  Wallet,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { MouseEvent } from "react";
import { SectionFrame } from "./SectionFrame";

// Condensed from the full Axpert technical capability write-up — the
// original Security section in particular ran to several paragraphs on
// authentication/authorization/administration, which belongs on a dedicated
// technical page rather than a homepage card. Each entry here is a
// short-form summary of the real underlying capability, not new content.
const CAPABILITIES: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Workflow,
    title: "Workflow-driven BPM",
    description:
      "Enforce standard business processes with built-in checks and balances — managers act on exceptions only, while routine work runs itself.",
  },
  {
    icon: Bell,
    title: "Event triggers & alerts",
    description:
      "Built-in notifications flag completed tasks and exceptional events, balancing delegation of authority with oversight.",
  },
  {
    icon: Recycle,
    title: "Built to stay current",
    description:
      "Add or enhance modules as your business changes, without the cost of a rebuild — solutions that don't calcify.",
  },
  {
    icon: GitBranch,
    title: "Process fitment",
    description:
      "No forced \"best practices.\" An Axpert solution is shaped to fit your actual process, not the other way around.",
  },
  {
    icon: Wallet,
    title: "Lower lifecycle costs",
    description:
      "Skip the \"get it in, get it working, get alignment\" cycle most conventional builds demand — lower cost over the system's full lifetime.",
  },
  {
    icon: Link2,
    title: "Deep integration",
    description:
      "Connect to SAP via API/BAPI, medical devices via HL7, and third-party systems via CSV/Excel through Axpert Data Exchange (ADX).",
  },
  {
    icon: Database,
    title: "Built to scale",
    description:
      "In-memory caching of frequently used and metadata keeps response times fast under concurrent, multi-user load.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-grade security",
    description:
      "Role-based access control down to the field level, salted password encryption, and CERT-IN aligned controls.",
  },
];

const HIGHLIGHT_TAGS = ["Microservices architecture", "Blockchain-ready", "Metadata-driven core"];

function CapabilityCard({ capability, index }: { capability: (typeof CAPABILITIES)[number]; index: number }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(260px circle at ${useTransform(mx, (v) => v * 100)}% ${useTransform(my, (v) => v * 100)}%, rgba(244,121,32,0.18), transparent 70%)`;

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="group border-border relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-6 shadow-[0_10px_30px_-18px_rgba(10,14,39,0.35)] transition-shadow duration-500 hover:border-[#F47920]/40 hover:shadow-[0_30px_60px_-28px_rgba(244,121,32,0.5)]"
      >
        <motion.div aria-hidden="true" style={{ background: glow }} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#F47920] to-[#FFB070] transition-transform duration-500 group-hover:scale-x-100" />
        <span className="absolute top-4 right-5 text-4xl leading-none font-bold text-[#0A0E27]/[0.06] transition-colors duration-300 group-hover:text-[#F47920]/20">
          {String(index + 1).padStart(2, "0")}
        </span>

        <motion.div
          animate={reduce ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 3.5 + (index % 3) * 0.4, repeat: Infinity, ease: "easeInOut", delay: index * 0.15 }}
          style={{ transform: "translateZ(30px)" }}
          className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F47920] to-[#FF9A4D] text-white shadow-lg shadow-[#F47920]/30"
        >
          <capability.icon className="h-7 w-7 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" aria-hidden="true" />
          <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-2xl bg-[#F47920]/40 blur-xl transition-opacity duration-500 group-hover:opacity-100 opacity-40" />
        </motion.div>

        <h3 className="text-foreground relative mt-5 text-base font-bold">{capability.title}</h3>
        <p className="text-muted-foreground relative mt-2 text-sm leading-6">{capability.description}</p>
      </motion.div>
    </motion.div>
  );
}

export function TechCapabilitiesSection() {
  return (
    <SectionFrame className="bg-[#F6F9FC]">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,30rem)_minmax(0,1fr)]">
        <div>
          <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
            Enterprise technology, without the{" "}
            <span className="bg-gradient-to-r from-[#F47920] to-[#FFB070] bg-clip-text pb-1 text-transparent">enterprise tax.</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-lg leading-7">
            The engineering underneath every Axpert deployment — built for
            scale, security, and change from day one.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {HIGHLIGHT_TAGS.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 200, damping: 15 }}
                className="rounded-full border border-[#F47920]/30 bg-[#F47920]/10 px-3.5 py-1.5 text-xs font-semibold text-[#C85C0A]"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="tech-marquee-mask -my-6 min-w-0 overflow-hidden py-6">
          <div className="tech-marquee-track flex w-max gap-6">
            {[...CAPABILITIES, ...CAPABILITIES].map((capability, i) => (
              <div key={i} className="w-72 shrink-0" aria-hidden={i >= CAPABILITIES.length || undefined}>
                <CapabilityCard capability={capability} index={i % CAPABILITIES.length} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
