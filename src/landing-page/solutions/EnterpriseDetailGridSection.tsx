import type { LucideIcon } from "lucide-react";
import { SmartAnchor } from "../components/Buttons";
import { SectionFrame } from "../components/SectionFrame";
import { resolveLink } from "../utils/linkTargets";

const ACCENT = "#F47920";

const ARROW = (
  <svg
    width="10"
    height="10"
    viewBox="0 0 10 10"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
  >
    <path d="M0.5 5.5h7" />
    <path d="M1.5 1.5l4 4-4 4" />
  </svg>
);

export type DescriptionSegment = { text: string; href?: string };

export type DetailItemContent = {
  icon: LucideIcon;
  title: string;
  description: DescriptionSegment[];
  ctaLabel: string;
  href: string;
};

function DetailItem({ item }: { item: DetailItemContent }) {
  const Icon = item.icon;
  return (
    <div>
      <Icon size={36} strokeWidth={1.75} style={{ color: ACCENT }} />
      <h3 className="mt-4 text-lg font-bold tracking-tight text-[#0A0E27]">{item.title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-[#425466]">
        {item.description.map((segment, i) =>
          segment.href && resolveLink(segment.href, segment.text, item.title) ? (
            <SmartAnchor
              key={i}
              href={resolveLink(segment.href, segment.text, item.title)!}
              className="font-medium transition-opacity duration-300 hover:opacity-80"
            >
              <span style={{ color: ACCENT }}>{segment.text}</span>
            </SmartAnchor>
          ) : (
            <span key={i}>{segment.text}</span>
          ),
        )}
      </p>
      {resolveLink(item.href, item.title, item.ctaLabel) && (
        <SmartAnchor
          href={resolveLink(item.href, item.title, item.ctaLabel)!}
          className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium"
        >
          <span style={{ color: ACCENT }} className="inline-flex items-center gap-1.5">
            {item.ctaLabel}
            {ARROW}
          </span>
        </SmartAnchor>
      )}
    </div>
  );
}

/**
 * A plain 2x2 icon-grid detail section on a light section-level background
 * (no card boxes) — mirrors Stripe's "Copy variant--Detail" ColumnLayout
 * pattern used for its authorisation-optimisation section.
 */
export function EnterpriseDetailGridSection({
  id,
  title,
  description,
  items,
}: {
  id?: string;
  title: string;
  description: string;
  items: DetailItemContent[];
}) {
  return (
    <SectionFrame id={id} className="bg-[#F6F9FC]" contentClassName="max-w-[96rem]">
      <div className="max-w-2xl">
        <h2 className="text-4xl font-bold tracking-tight text-[#0A0E27] sm:text-5xl">
          {title}
        </h2>
        <p className="mt-4 text-lg text-[#425466] sm:text-xl">{description}</p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-14 sm:grid-cols-2">
        {items.map((item) => (
          <DetailItem key={item.title} item={item} />
        ))}
      </div>
    </SectionFrame>
  );
}
