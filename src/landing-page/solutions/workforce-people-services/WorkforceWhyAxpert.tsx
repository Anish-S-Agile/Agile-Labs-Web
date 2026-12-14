import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { whyAxpertItems } from "./workforceContent";

/**
 * Unlike Healthcare/GovDefence's "Why Axpert" (a 4-number stat grid), this
 * reference page's "Why Stripe" is 4 icon+title+body detail blocks in a
 * 2x2 grid — a genuinely different structure, reproduced as such rather
 * than reusing the stat-grid pattern.
 */
export function WorkforceWhyAxpert() {
  return (
    <SectionFrame className="bg-[#F6F9FC]" contentClassName="py-16 sm:py-20">
      <ScrollReveal className="max-w-2xl">
        <p className="text-sm font-semibold text-[#F47920]">Why Axpert</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0E27] sm:text-4xl">
          Reliable infrastructure for workforce operations at scale
        </h2>
        <p className="mt-4 text-base leading-7 text-[#425466] sm:text-lg">
          Axpert has been running mission-critical workforce and payroll workflows for
          enterprises across 30+ countries for over two decades.
        </p>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2">
        {whyAxpertItems.map((item, i) => (
          <ScrollReveal key={item.title} delayMs={i * 90} className="flex flex-col gap-3">
            {item.icon}
            <h3 className="border-l-2 border-[#F47920] pl-3 text-lg font-bold tracking-tight text-[#0A0E27]">
              {item.title}
            </h3>
            <p className="pl-3 text-sm leading-6 text-[#425466]">{item.body}</p>
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
