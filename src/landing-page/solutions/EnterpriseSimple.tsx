import { ArrowRight, BookOpen } from "lucide-react";
import { motion } from "motion/react";
import { PillArrow, SmartAnchor, pillButtonClassName } from "../components/Buttons";
import { resolveLink, resolveResourceLink } from "../utils/linkTargets";
import { ContactSalesModal } from "../components/ContactSalesModal";
import { ScrollReveal } from "../components/ScrollReveal";
import { SectionFrame } from "../components/SectionFrame";
import type { BucketItemContent, BucketListingContent } from "./EnterpriseBucketSection";
import type { DetailItemContent } from "./EnterpriseDetailGridSection";
import { EnterpriseTicker } from "./EnterpriseTicker";
import { enterpriseCapabilities } from "./enterpriseContent";

const KICKER = "text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm";

/* ---------- Hero ---------- */
export function SimpleEnterpriseHero() {
  return (
    <section className="dark relative isolate w-full overflow-hidden bg-[#0A0E27] text-white">
      <video className="absolute inset-0 -z-20 h-full w-full origin-top-left scale-[1.2] object-cover opacity-40" src="/assets/header-video.mp4" autoPlay loop muted playsInline aria-hidden="true" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0A0E27]/70 via-[#0A0E27]/60 to-[#0A0E27]" />
      <div aria-hidden="true" className="absolute -top-24 left-1/2 -z-10 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-[#F47920]/15 blur-3xl" />

      <div className="mx-auto max-w-6xl px-6 pt-36 pb-16 text-center lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <p className={KICKER}>Enterprise</p>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Build the next era of your{" "}
            <span className="bg-gradient-to-r from-[#F47920] to-[#FFB070] bg-clip-text pb-1 text-transparent">enterprise</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
            Leading enterprises use Axpert to modernise operations — from
            government agencies scaling citizen services to hospital networks
            unifying patient care.
          </p>
          <div className="mt-9">
            <ContactSalesModal className={pillButtonClassName("primary", "px-8 py-3.5")}>
              Contact sales
              <PillArrow />
            </ContactSalesModal>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-5 text-left md:grid-cols-3">
          {enterpriseCapabilities.map((c, i) => (
            <motion.a
              key={c.title}
              href={`#${["enterprise-grade-security", "workflow-automation", "seamless-integration"][i]}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47920]/50"
            >
              <span className="text-sm font-bold text-[#F47920]">0{i + 1}</span>
              <h3 className="mt-2 text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/65">{c.description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#F47920]">
                Explore <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
      <EnterpriseTicker />
    </section>
  );
}

/* ---------- Capability section (security / workflow / integration) ---------- */
function ResourceCard({ r }: { r: BucketListingContent }) {
  const target = resolveResourceLink(r);
  const cls = "group border-border bg-card flex h-full flex-col justify-between rounded-2xl border p-6 shadow-sm transition-all duration-300 " + (target ? "hover:-translate-y-1.5 hover:border-[#F47920]/50 hover:shadow-lg" : "");
  const body = (
    <>
      <div>
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#F47920]/10 px-3 py-1 text-xs font-semibold text-[#C85C0A]">{r.type}</span>
          {r.logoSrc && <img src={r.logoSrc} alt="" className="h-8 max-w-[5rem] object-contain" />}
          {!r.logoSrc && !r.stat && <BookOpen className="h-5 w-5 text-[#F47920]" />}
        </div>
        {r.stat && (
          <p className="mt-5 bg-gradient-to-r from-[#F47920] to-[#FFB070] bg-clip-text pb-1 text-5xl leading-[1.15] font-bold text-transparent">{r.stat}</p>
        )}
        <p className="text-foreground mt-4 text-sm leading-6 font-semibold">{r.title}</p>
      </div>
      {target && (
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#F47920]">
          Learn more <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      )}
    </>
  );
  return target ? (
    <SmartAnchor href={target} className={cls}>{body}</SmartAnchor>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function SimpleCapabilitySection({
  id, tone, title, description, items, resources, renderArt,
}: {
  id: string;
  tone: "light" | "dark";
  title: string;
  description: string;
  items: BucketItemContent[];
  resources: BucketListingContent[];
  /** Replaces the screenshot with a custom explanatory visual. */
  renderArt?: (item: BucketItemContent, index: number) => React.ReactNode;
}) {
  return (
    <SectionFrame id={id} tone={tone} contentClassName="py-16 sm:py-24">
      <ScrollReveal>
        <div className="max-w-2xl">
          <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          <p className="text-muted-foreground mt-4 text-lg leading-7">{description}</p>
        </div>
      </ScrollReveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {items.map((item, i) => (
          <ScrollReveal key={item.title} delayMs={i * 110} className="h-full">
            <div className="group border-border bg-card flex h-full flex-col overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47920]/50 hover:shadow-[0_24px_50px_-24px_rgba(244,121,32,0.4)]">
              {renderArt ? (
                renderArt(item, i)
              ) : item.imageSrc && (
                <div className="bg-muted h-44 overflow-hidden">
                  <img src={item.imageSrc} alt="" loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-foreground border-l-2 border-[#F47920] pl-3 text-lg font-bold">{item.title}</h3>
                <p className="text-muted-foreground mt-3 flex-1 text-sm leading-6">{item.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.links.map((l) => {
                    const target = resolveLink(l.href, l.label);
                    return target ? (
                      <SmartAnchor key={l.label} href={target} className="rounded-full border border-[#F47920]/30 bg-[#F47920]/10 px-3 py-1 text-xs font-semibold text-[#C85C0A] transition-colors duration-300 hover:bg-[#F47920] hover:text-white">
                        {l.label}
                      </SmartAnchor>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {resources.map((r, i) => (
          <ScrollReveal key={r.title} delayMs={i * 110} className="h-full">
            <ResourceCard r={r} />
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}

/* ---------- Process optimisation ---------- */
export function SimpleDetailSection({ id, title, description, items }: { id: string; title: string; description: string; items: DetailItemContent[] }) {
  return (
    <SectionFrame id={id} className="bg-[#F6F9FC]" contentClassName="py-16 sm:py-24">
      <ScrollReveal>
        <div className="max-w-2xl">
          <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          <p className="text-muted-foreground mt-4 text-lg leading-7">{description}</p>
        </div>
      </ScrollReveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {items.map((item, i) => (
          <ScrollReveal key={item.title} delayMs={(i % 2) * 110} className="h-full">
            <SmartAnchor href={resolveLink(item.href, item.title, item.ctaLabel) ?? "/products"} className="group border-border flex h-full gap-5 rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47920]/50 hover:shadow-lg">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F47920] to-[#FF9A4D] text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <item.icon className="h-7 w-7" />
              </span>
              <span>
                <span className="text-foreground block text-lg font-bold">{item.title}</span>
                <span className="text-muted-foreground mt-2 block text-sm leading-6">
                  {item.description.map((s) => s.text).join("")}
                </span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#F47920]">
                  {item.ctaLabel} <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </span>
            </SmartAnchor>
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}

/* ---------- Working with Axpert ---------- */
const WORKING: { group?: string; cards: { title: string; description: string; to: string }[] }[] = [
  {
    cards: [
      { title: "Dedicated technical account management", description: "Reach your goals faster with proactive engagement from Axpert's implementation and platform experts.", to: "/partner-program" },
    ],
  },
  {
    group: "Integrate faster",
    cards: [
      { title: "Implementation services", description: "Launch faster and with fewer resources with help from Axpert's in-house delivery experts, who support compliance and data security requirements throughout rollout.", to: "/partner-program" },
      { title: "Certified partners", description: "Engage a certified Axpert partner for strategy, implementation, deployment, or managed services tailored to your organisation.", to: "/partner-program" },
    ],
  },
  {
    group: "Use Axpert with your systems",
    cards: [
      { title: "Data pipeline", description: "Connect Axpert to your data warehouse. Centralising Axpert data with other business data helps you unlock new operational insights.", to: "/developers/axpert-apis" },
      { title: "Connector marketplace", description: "Connect Axpert with the tools that run your business. Discover connectors for ERP, HRMS, CRM, and more, or build your own custom integrations.", to: "/developers/axpert-apis" },
      { title: "Deploy on infrastructure you control", description: "Run Axpert on your own cloud or on-premise infrastructure while keeping the same low-code experience and governance model.", to: "/products" },
    ],
  },
];

export function SimpleWorkingWith({ id }: { id: string }) {
  return (
    <SectionFrame id={id} tone="dark" contentClassName="py-16 sm:py-24">
      <ScrollReveal>
        <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">Working with Axpert</h2>
      </ScrollReveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        <ScrollReveal className="h-full lg:col-span-2">
          <SmartAnchor href={WORKING[0].cards[0].to} className="group relative flex h-full min-h-[16rem] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-8 backdrop-blur-md transition-all duration-300 hover:border-[#F47920]/50">
            <div aria-hidden="true" className="absolute -right-10 -bottom-10 h-56 w-56 rounded-full bg-[#F47920]/25 blur-3xl" />
            <div className="relative">
              <h3 className="max-w-sm text-2xl font-bold">{WORKING[0].cards[0].title}</h3>
              <p className="mt-3 max-w-sm text-white/70">{WORKING[0].cards[0].description}</p>
            </div>
            <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#F47920]">Learn more <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
          </SmartAnchor>
        </ScrollReveal>
        <ScrollReveal delayMs={120} className="h-full">
          <SmartAnchor href="/resources#customer-stories" className="group flex h-full flex-col justify-between rounded-3xl bg-gradient-to-br from-[#141B45] to-[#0A0E27] p-8 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1">
            <div>
              <p className="text-lg font-bold">Meridian Health Group</p>
              <p className="mt-5 text-lg leading-8 text-white/90">&ldquo;Working closely with Axpert&rsquo;s technical account team helped us cut deployment time in half and get straight answers, fast.&rdquo;</p>
              <p className="mt-4 text-sm text-white/60"><span className="font-semibold text-white">R. Sharma</span>, Head of IT Operations</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">Read story <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
          </SmartAnchor>
        </ScrollReveal>
      </div>

      {WORKING.slice(1).map((g) => (
        <div key={g.group} className="mt-14">
          <ScrollReveal><h3 className="text-foreground text-xl font-bold">{g.group}</h3></ScrollReveal>
          <div className={`mt-5 grid gap-5 ${g.cards.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            {g.cards.map((c, i) => (
              <ScrollReveal key={c.title} delayMs={i * 100} className="h-full">
                <SmartAnchor href={c.to} className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47920]/50">
                  <h4 className="border-l-2 border-[#F47920] pl-3 text-lg font-bold">{c.title}</h4>
                  <p className="mt-3 flex-1 text-sm leading-6 text-white/70">{c.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#F47920]">Learn more <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
                </SmartAnchor>
              </ScrollReveal>
            ))}
          </div>
        </div>
      ))}
    </SectionFrame>
  );
}
