import { SectionFrame } from "./SectionFrame";

/**
 * Bridge element before the industry-recognition section — a leadership
 * photo + short intro quote, matching the "CEO photo + intro" bridge that
 * precedes OutSystems' analyst-recognition grid.
 */
export function LeadershipIntroSection() {
  return (
    <SectionFrame tone="dark" contentClassName="py-16 sm:py-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
        <img
          src="/assets/Sabarish-sir image.png"
          alt="Sabarish, CTO, Agile Labs"
          className="border-border h-28 w-28 shrink-0 rounded-full border object-cover"
        />
        <div>
          <p className="text-foreground text-lg leading-7 italic sm:text-xl">
            &ldquo;Twenty-seven years in, our standard hasn&rsquo;t changed:
            build for the institutions that can&rsquo;t afford to get it
            wrong, and never let convenience compromise reliability.&rdquo;
          </p>
          <p className="text-muted-foreground mt-3 text-sm font-semibold">
            Sabarish, CTO, Agile Labs
          </p>
        </div>
      </div>
    </SectionFrame>
  );
}
