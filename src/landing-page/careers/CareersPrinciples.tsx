import { ScrollReveal } from "../components/ScrollReveal";
import { SectionFrame } from "../components/SectionFrame";

const PRINCIPLES = [
  {
    number: "01",
    title: "Craft over shortcuts",
    description:
      "We'd rather rebuild a workflow engine from scratch than ship something that breaks under enterprise scale. Speed matters, but not at the cost of what a hospital or a government department is trusting us with.",
  },
  {
    number: "02",
    title: "Question the defaults",
    description:
      "Enterprise software has run on the same assumptions for decades. We rethink data modeling, access control, and deployment from first principles instead of inheriting them.",
  },
  {
    number: "03",
    title: "Obsessed with outcomes",
    description:
      "A hospital network digitising patient records, a government going paperless — our job is their success, not just uptime. Every role here sits close to that outcome.",
  },
];

export function CareersPrinciples({ id }: { id: string }) {
  return (
    <SectionFrame id={id}>
      <div className="max-w-2xl">
        <h2 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          How we work
        </h2>
        <p className="text-muted-foreground mt-4 text-lg leading-8">
          Three things that stay true no matter which team you join.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-3">
        {PRINCIPLES.map((principle, i) => (
          <ScrollReveal key={principle.number} delayMs={i * 120} className="h-full"><div className="group border-border bg-card relative h-full overflow-hidden rounded-2xl border p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47920]/50 hover:shadow-[0_24px_50px_-24px_rgba(244,121,32,0.4)]">
            <span className="bg-gradient-to-br from-[#F47920] to-[#FFB070] bg-clip-text text-5xl font-bold text-transparent">
              {principle.number}
            </span>
            <h3 className="text-foreground mt-3 text-xl font-semibold">
              {principle.title}
            </h3>
            <p className="text-muted-foreground mt-3 text-sm leading-6">
              {principle.description}
            </p>
          </div></ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
