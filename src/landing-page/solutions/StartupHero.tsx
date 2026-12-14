import { Check, ChevronDown, Rocket } from "lucide-react";
import { cn } from "../../client/utils";
import { PillArrow, pillButtonClassName } from "../components/Buttons";
import { SectionFrame } from "../components/SectionFrame";
import { SignupModal } from "../components/SignupModal";

/**
 * Layout is modeled on a common SaaS "startups" hero pattern (badge + short
 * punchy headline + copy + CTA, paired with a secondary programme card and
 * a cluster of floating "live product" panels — a chart+summary card, a
 * list+action card, and a couple of small status cards) — reimplemented
 * with Axpert's own copy, palette, and product surface (workflow
 * automation, app publishing) rather than any specific reference site's
 * content, data, or brand colors. Numbers throughout are illustrative
 * placeholders, same convention as enterpriseContent.ts.
 */

// Semi-transparent white + a soft, wide-blurred shadow reads as a "frosted
// glass" panel floating over the gradient blob, rather than a flat opaque
// card sitting on top of it — low enough opacity that the blob visibly
// tints through the card.
const FLOATING_CARD_STYLE =
  "border border-white/50 bg-white/45 backdrop-blur-md shadow-[0_34px_69px_-57px_rgba(0,0,0,0.1),0_34px_69px_-11px_rgba(50,50,93,0.25)]";

// Ascending run of "automated approvals per week" bar heights (%), with the
// final couple of weeks called out as still "in review" via a second color
// — mirrors a common chart pattern without reusing any reference site's
// actual figures.
const WORKFLOW_CHART_BARS = [
  { height: 18, inReview: false },
  { height: 24, inReview: false },
  { height: 22, inReview: false },
  { height: 30, inReview: false },
  { height: 34, inReview: false },
  { height: 32, inReview: false },
  { height: 42, inReview: false },
  { height: 48, inReview: false },
  { height: 54, inReview: false },
  { height: 62, inReview: false },
  { height: 70, inReview: false },
  { height: 78, inReview: true },
  { height: 88, inReview: true },
];

const WORKFLOW_SUMMARY_ROWS = [
  { label: "Approvals auto-resolved", value: "1,842" },
  { label: "Manual steps removed", value: "6 per workflow" },
  { label: "Average approval time", value: "-64%" },
  { label: "Errors caught early", value: "312" },
];

function WorkflowChartCard({
  className,
  delayMs = 0,
}: {
  className?: string;
  delayMs?: number;
}) {
  return (
    <div
      className={cn(
        `card-reveal absolute w-80 rounded-lg p-5 ${FLOATING_CARD_STYLE}`,
        className,
      )}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <div
        className="card-reveal flex items-start justify-between"
        style={{ animationDelay: `${delayMs + 120}ms` }}
      >
        <div>
          <p className="text-xs text-[#0A0E27]/60">Workflow runs</p>
          <p className="mt-1 text-xl font-semibold text-[#0A0E27]">
            1,842 this month
          </p>
        </div>
        <div className="mt-1 flex items-center gap-3 text-[11px] whitespace-nowrap text-[#0A0E27]/60">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#F47920]" />
            Automated
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#0A0E27]" />
            In review
          </span>
        </div>
      </div>

      <div className="mt-4 flex h-24 items-end gap-1.5">
        {WORKFLOW_CHART_BARS.map((bar, i) => (
          <div
            key={i}
            className={cn(
              "bar-grow flex-1 rounded-t-sm",
              bar.inReview ? "bg-[#0A0E27]" : "bg-[#F47920]",
            )}
            style={{
              height: `${bar.height}%`,
              animationDelay: `${delayMs + 280 + i * 35}ms`,
            }}
          />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-[11px] text-[#0A0E27]/50">
        <span>Jan 2026</span>
        <span>Aug 2026</span>
      </div>

      <div className="border-border mt-4 border-t pt-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-[#0A0E27]">
            August summary
          </p>
          <span className="border-border inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] text-[#0A0E27]/70">
            Aug 2026
            <ChevronDown className="h-3 w-3" />
          </span>
        </div>
        <dl className="mt-3 space-y-2">
          {WORKFLOW_SUMMARY_ROWS.map((row, i) => (
            <div
              key={row.label}
              className="card-reveal flex items-center justify-between text-xs"
              style={{ animationDelay: `${delayMs + 650 + i * 70}ms` }}
            >
              <dt className="text-[#0A0E27]/60">{row.label}</dt>
              <dd className="font-medium text-[#0A0E27]">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

const RECENT_DEPLOYS = [
  { name: "Expense Tracker", detail: "Published 2 days ago" },
  { name: "Leave Portal", detail: "Published 5 days ago" },
  { name: "Vendor Onboarding", detail: "Published 1 week ago" },
];

function DeploymentActivityCard({
  className,
  delayMs = 0,
}: {
  className?: string;
  delayMs?: number;
}) {
  return (
    <div
      className={cn(
        `card-reveal absolute w-64 rounded-lg p-5 ${FLOATING_CARD_STYLE}`,
        className,
      )}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <p className="text-xl font-semibold text-[#0A0E27]">12 apps</p>
      <p className="text-xs text-[#0A0E27]/60">Live in production</p>
      <button
        type="button"
        className="mt-4 w-full rounded-lg bg-[#0A0E27] py-2 text-sm font-semibold text-white"
      >
        Publish new app
      </button>

      <p className="mt-5 text-[11px] font-medium tracking-wide text-[#0A0E27]/50 uppercase">
        Recent activity
      </p>
      <div className="border-border mt-2 divide-y divide-dashed">
        {RECENT_DEPLOYS.map((item, i) => (
          <div
            key={item.name}
            className="card-reveal flex items-center gap-2.5 py-2.5"
            style={{ animationDelay: `${delayMs + 300 + i * 90}ms` }}
          >
            <span
              className="check-pop flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F47920]/10 text-[#F47920]"
              style={{ animationDelay: `${delayMs + 300 + i * 90 + 150}ms` }}
            >
              <Check className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#0A0E27]">
                {item.name}
              </p>
              <p className="truncate text-[11px] text-[#0A0E27]/50">
                {item.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PublishedConfirmationCard({
  className,
  delayMs = 0,
}: {
  className?: string;
  delayMs?: number;
}) {
  return (
    <div
      className={cn(
        `card-reveal absolute w-52 rounded-lg p-5 text-center ${FLOATING_CARD_STYLE}`,
        className,
      )}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#F47920] text-white">
        <Check className="h-4 w-4" />
      </span>
      <p className="mt-3 text-sm font-semibold text-[#0A0E27]">
        App published!
      </p>
      <p className="mt-1 text-xs text-[#0A0E27]/60">
        Expense Tracker is now live
      </p>
    </div>
  );
}

function WorkflowStatusCard({
  className,
  delayMs = 0,
}: {
  className?: string;
  delayMs?: number;
}) {
  return (
    <div
      className={cn(
        `card-reveal absolute w-64 rounded-lg p-4 ${FLOATING_CARD_STYLE}`,
        className,
      )}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <p className="text-sm font-semibold text-[#0A0E27]">
        Workflow is <span className="text-[#F47920]">live</span>
      </p>
      <p className="text-muted-foreground mt-1 text-xs leading-5">
        Approvals now route automatically.
      </p>
      <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#F47920]">
        <Rocket className="h-3 w-3" />
        axpert.app/expense-tracker
      </p>
    </div>
  );
}

function PartnerProgrammeCard() {
  return (
    <div className="relative w-full max-w-[350px] overflow-hidden rounded-md bg-white pt-[30px] pr-5 pb-4 pl-5 shadow-[0px_8px_16px_-8px_rgba(0,0,0,0.1),0px_13px_27px_-12px_rgba(50,50,93,0.25)]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-2"
        style={{
          background: "linear-gradient(91.53deg, #F47920 0%, #FF5996 100%)",
        }}
      />
      <p className="text-lg font-semibold text-[#0A0E27]">
        Agile Labs Partner Programme
      </p>
      <p className="mt-2 text-sm leading-6 text-[#0A0E27]/70">
        Designed to support growing businesses building their first products
        on Axpert — technical resources, a partner community, and
        co-marketing support.
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#F47920]">
        Explore
        <PillArrow />
      </span>
    </div>
  );
}

function StartupGraphic() {
  return (
    <div className="relative h-[34rem] w-full sm:h-[38rem] lg:h-[44rem]">
      {/* Soft brand-gradient blob standing in for a decorative backdrop, in
          place of a bespoke illustration/animation. */}
      <div
        aria-hidden="true"
        className="absolute -inset-16 -z-10 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, #F47920, #FDBA74 45%, #93C5FD 75%, transparent 100%)",
        }}
      />
      <DeploymentActivityCard
        className="top-4 left-0 sm:top-10"
        delayMs={650}
      />
      <WorkflowChartCard
        className="top-44 right-0 sm:top-52 lg:right-2"
        delayMs={780}
      />
      <PublishedConfirmationCard
        className="top-[27rem] left-0 sm:top-[30rem] sm:left-2"
        delayMs={910}
      />
      <WorkflowStatusCard
        className="-bottom-14 right-0 sm:-bottom-16 sm:right-6"
        delayMs={1040}
      />
    </div>
  );
}

export function StartupHero() {
  return (
    <SectionFrame first className="hero-bg-shift">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <div>
          <span
            className="card-reveal border-border bg-muted text-muted-foreground inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold"
            style={{ animationDelay: "0ms" }}
          >
            For growing teams
          </span>

          <h1
            className="startup-headline-reveal startup-headline-shimmer mt-5 bg-gradient-to-r from-[#F47920] via-[#F97316] to-[#2563EB] bg-clip-text text-3xl leading-tight font-bold tracking-tight text-transparent sm:text-4xl lg:text-5xl"
            style={{ animationDelay: "130ms, 0ms" }}
          >
            Build fast. Scale faster.
          </h1>

          <p
            className="card-reveal text-muted-foreground mt-6 max-w-md text-base leading-7"
            style={{ animationDelay: "260ms" }}
          >
            From healthtech pioneers to govtech innovators, growing
            businesses use Axpert to build production-ready applications
            without a large engineering team.
          </p>

          <div
            className="card-reveal mt-8"
            style={{ animationDelay: "390ms" }}
          >
            <SignupModal className={pillButtonClassName("primary")}>
              Get started free
              <PillArrow />
            </SignupModal>
          </div>

          <div
            className="card-reveal mt-10 max-w-md"
            style={{ animationDelay: "520ms" }}
          >
            <PartnerProgrammeCard />
          </div>
        </div>

        <StartupGraphic />
      </div>
    </SectionFrame>
  );
}
