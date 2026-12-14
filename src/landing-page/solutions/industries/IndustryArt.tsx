import {
  ArrowRight, BadgeCheck, CalendarClock, Cloud, Database, FileInput, Globe, Inbox, Layers,
  PackageCheck, Server, Store, UserCheck, Webhook, Zap, type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";

/** Plain-English wording for each industry, used by the diagrams. */
export type SectorWords = {
  /** 3 steps of one typical automated process */
  flow: [string, string, string];
  /** what one "outlet" / unit is called */
  unit: string;
  /** the existing systems Axpert connects to */
  systems: [string, string, string, string];
  /** where one process can start from */
  triggers: [string, string, string];
};

const GENERIC: SectorWords = {
  flow: ["Request raised", "Manager approves", "Work completed"],
  unit: "Site",
  systems: ["ERP", "Billing", "Records", "CRM"],
  triggers: ["A form", "An API call", "A schedule"],
};

export const SECTOR_WORDS: Record<string, SectorWords> = {
  "retail-distribution": {
    flow: ["Stock runs low", "Manager approves", "Reorder sent"],
    unit: "Outlet",
    systems: ["Inventory", "Point of sale", "Accounting", "Warehouse"],
    triggers: ["A stock form", "A billing system", "A daily schedule"],
  },
  "banking-financial-services": {
    flow: ["Loan applied", "Credit check", "Approved"],
    unit: "Branch",
    systems: ["Core banking", "Credit bureau", "KYC", "Accounting"],
    triggers: ["An application form", "A credit API", "A daily schedule"],
  },
  pharmaceuticals: {
    flow: ["Batch received", "Compliance check", "Dispatched"],
    unit: "Depot",
    systems: ["Inventory", "Compliance", "Accounting", "Logistics"],
    triggers: ["A batch form", "A supplier API", "A daily schedule"],
  },
  saas: {
    flow: ["Customer signs up", "Account set up", "Live and billed"],
    unit: "Customer",
    systems: ["Billing", "CRM", "Support desk", "Analytics"],
    triggers: ["A sign-up form", "A payment event", "A monthly schedule"],
  },
  "e-commerce": {
    flow: ["Order placed", "Packed and checked", "Shipped"],
    unit: "Store",
    systems: ["Storefront", "Payments", "Warehouse", "Courier"],
    triggers: ["A new order", "A payment event", "A daily schedule"],
  },
};

export const sectorWords = (slug: string): SectorWords => SECTOR_WORDS[slug] ?? GENERIC;

function Stage({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="relative flex h-52 flex-col overflow-hidden bg-gradient-to-br from-[#F6F9FC] to-[#EAF0F8] dark:from-white/[0.05] dark:to-white/[0.02]">
      <div aria-hidden="true" className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(10,14,39,0.12)_1px,transparent_1px)] [background-size:16px_16px] dark:opacity-30 dark:[background-image:radial-gradient(rgba(255,255,255,0.2)_1px,transparent_1px)]" />
      <div className="relative flex flex-1 items-center justify-center px-4">{children}</div>
      <p className="relative pb-3 text-center text-[11px] font-semibold tracking-wide text-[#C85C0A] uppercase">{label}</p>
    </div>
  );
}

function Node({ icon: Icon, text, delay = 0, accent = false }: { icon: LucideIcon; text: string; delay?: number; accent?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="flex w-[4.4rem] flex-col sm:w-[5.6rem] items-center gap-2 text-center"
    >
      <span className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg ${accent ? "bg-gradient-to-br from-[#F47920] to-[#FF9A4D] text-white" : "bg-white text-[#0A0E27]"}`}>
        <Icon className="h-6 w-6" />
      </span>
      <span className="text-foreground text-[11px] leading-4 font-semibold">{text}</span>
    </motion.div>
  );
}

function Link() {
  return (
    <div className="relative mb-6 h-0.5 w-3 shrink-0 bg-[#F47920]/30 sm:w-8">
      <motion.span
        className="absolute -top-[3px] h-2 w-2 rounded-full bg-[#F47920]"
        animate={{ left: ["0%", "100%"] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

export function FlowArt({ w }: { w: SectorWords }) {
  return (
    <Stage label="One process, step by step">
      <div className="flex items-center">
        <Node icon={Inbox} text={w.flow[0]} />
        <Link />
        <Node icon={UserCheck} text={w.flow[1]} delay={0.15} accent />
        <Link />
        <Node icon={PackageCheck} text={w.flow[2]} delay={0.3} />
      </div>
    </Stage>
  );
}

export function ScaleArt({ w }: { w: SectorWords }) {
  return (
    <Stage label={`Same process in every ${w.unit.toLowerCase()}`}>
      <div className="grid grid-cols-4 gap-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.span
            key={i}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0A0E27] shadow"
            animate={{ backgroundColor: ["#ffffff", "#F47920", "#ffffff"], color: ["#0A0E27", "#ffffff", "#0A0E27"] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
          >
            <Store className="h-5 w-5" />
          </motion.span>
        ))}
      </div>
    </Stage>
  );
}

export function TriggerArt({ w }: { w: SectorWords }) {
  const icons = [FileInput, Webhook, CalendarClock];
  return (
    <Stage label="A process can start from anywhere">
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="flex flex-col gap-2.5">
          {w.triggers.map((t, i) => {
            const Icon = icons[i];
            return (
              <motion.span key={t} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} className="flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-[11px] font-semibold text-[#0A0E27] shadow">
                <Icon className="h-3.5 w-3.5 text-[#F47920]" /> {t}
              </motion.span>
            );
          })}
        </div>
        <ArrowRight className="h-5 w-5 text-[#F47920]" />
        <motion.span animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 1.8, repeat: Infinity }} className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F47920] to-[#FF9A4D] text-white shadow-lg">
          <Zap className="h-7 w-7" />
        </motion.span>
        <span className="text-foreground w-16 text-[11px] leading-4 font-semibold">Process starts by itself</span>
      </div>
    </Stage>
  );
}

export function ConnectArt({ w }: { w: SectorWords }) {
  const pos = ["left-3 top-3", "right-3 top-3", "left-3 bottom-8", "right-3 bottom-8"];
  const icons = [Layers, Database, Server, Globe];
  return (
    <Stage label="Axpert sits between your systems">
      <div className="relative h-full w-full max-w-[17rem]">
        {w.systems.map((s, i) => {
          const Icon = icons[i];
          return (
            <motion.span key={s} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`absolute ${pos[i]} flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0A0E27] shadow`}>
              <Icon className="h-3.5 w-3.5 text-[#1A6FC4]" /> {s}
            </motion.span>
          );
        })}
        <motion.span animate={{ boxShadow: ["0 0 0 0 rgba(244,121,32,0.5)", "0 0 0 16px rgba(244,121,32,0)"] }} transition={{ duration: 1.8, repeat: Infinity }} className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-[60%] items-center justify-center rounded-full bg-gradient-to-br from-[#F47920] to-[#FF9A4D] text-lg font-bold text-white">
          A
        </motion.span>
      </div>
    </Stage>
  );
}

export function ApiArt() {
  return (
    <Stage label="Developers can plug in with a simple request">
      <div className="w-full max-w-[17rem] rounded-xl bg-[#0A0E27] p-3 font-mono text-[11px] leading-5 text-white/80 shadow-lg">
        <p><span className="text-[#F47920]">GET</span> /api/records/42</p>
        <p className="text-emerald-400">200 OK <span className="text-white/50">— sent back instantly</span></p>
        <p className="text-white/50">{"{ status: \"approved\" }"}</p>
      </div>
    </Stage>
  );
}

export function DataArt() {
  return (
    <Stage label="Your data stays where it is">
      <div className="flex items-center gap-4">
        <Node icon={Database} text="Your existing database" />
        <div className="flex flex-col gap-1.5">
          <Link />
          <Link />
        </div>
        <Node icon={BadgeCheck} text="Axpert reads it safely" accent delay={0.2} />
      </div>
    </Stage>
  );
}

export function SecureArt() {
  return (
    <Stage label="Everyone sees only what they should">
      <div className="flex items-center gap-4">
        <Node icon={UserCheck} text="Right person" />
        <Link />
        <Node icon={BadgeCheck} text="Right access" accent delay={0.15} />
        <Link />
        <Node icon={Cloud} text="Right data" delay={0.3} />
      </div>
    </Stage>
  );
}

/** Choose the diagram that matches an item's wording (falls back by position). */
export function ItemArt({ title, index, offset, w }: { title: string; index: number; offset: number; w: SectorWords }) {
  const t = title.toLowerCase();
  if (/workflow|builder|approval/.test(t)) return <FlowArt w={w} />;
  if (/scale|network|rollout/.test(t)) return <ScaleArt w={w} />;
  if (/trigger|anywhere/.test(t)) return <TriggerArt w={w} />;
  if (/connector|pre-built/.test(t)) return <ConnectArt w={w} />;
  if (/api/.test(t)) return <ApiArt />;
  if (/own data|legacy|database/.test(t)) return <DataArt />;
  if (/secur|access|compliance/.test(t)) return <SecureArt />;
  const all = [<FlowArt w={w} />, <ScaleArt w={w} />, <TriggerArt w={w} />, <ConnectArt w={w} />, <ApiArt />, <DataArt />];
  return all[(index + offset) % all.length];
}
