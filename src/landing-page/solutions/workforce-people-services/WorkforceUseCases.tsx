import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { UseCaseCard } from "./UseCaseCard";
import { useCaseItems } from "./workforceContent";

export function WorkforceUseCases() {
  return (
    <SectionFrame className="bg-[#F6F9FC]" contentClassName="py-16 sm:py-20">
      <ScrollReveal className="max-w-2xl">
        <p className="text-sm font-semibold text-[#F47920]">Use cases</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0E27] sm:text-4xl">
          Everything you need to run workforce operations effortlessly
        </h2>
        <p className="mt-4 text-base leading-7 text-[#425466] sm:text-lg">
          Axpert's modular platform simplifies workforce operations for any team size — cutting
          admin delays, consolidating headcount data, and automating reporting.
        </p>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-1 gap-9 sm:grid-cols-2">
        {useCaseItems.map((item, i) => (
          <ScrollReveal key={item.title} delayMs={i * 90}>
            <UseCaseCard
              icon={item.icon}
              title={item.title}
              body={item.body}
              linkLabel={item.linkLabel}
              accentColors={item.accentColors}
              imageSrc={item.imageSrc}
            />
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
