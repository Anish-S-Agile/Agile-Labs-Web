import type {
  BucketItemContent,
  BucketListingContent,
} from "./EnterpriseBucketSection";
import { EnterpriseBucketSection } from "./EnterpriseBucketSection";

/**
 * Same bucket-section design as the Enterprise page's integration section,
 * standard 3-item/2-resource ratio — but with its own copy (distinct from
 * the Enterprise page's wording) so the two pages don't read as
 * duplicates. The case study and stat are still real, already-published
 * figures.
 *
 * Each item's floating panel shows a small illustrative mock UI (not a real
 * screenshot) matching its own topic, in the same spirit as the mock chart/
 * activity cards already built for StartupHero — real screenshots can
 * replace these panelContent elements later via imageSrc.
 */

const CONNECTED_SYSTEMS = [
  { name: "ERP", detail: "Synced 2 min ago" },
  { name: "HRMS", detail: "Synced 5 min ago" },
  { name: "Finance tools", detail: "Synced 12 min ago" },
];

function ConnectedSystemsPanel() {
  return (
    <div className="flex h-full flex-col p-6">
      <p className="text-sm font-semibold text-[#0A0E27]">Connected systems</p>
      <div className="mt-3 flex-1 divide-y divide-dashed divide-[#CBD6E0]">
        {CONNECTED_SYSTEMS.map((system) => (
          <div
            key={system.name}
            className="flex items-center justify-between py-3"
          >
            <div>
              <p className="text-sm font-semibold text-[#0A0E27]">
                {system.name}
              </p>
              <p className="text-xs text-[#0A0E27]/50">{system.detail}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F5EA] px-2.5 py-1 text-[11px] font-medium text-[#1A7A4A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1A7A4A]" />
              Connected
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const API_CALL_BARS = [22, 30, 26, 38, 44, 40, 52, 60, 56, 68, 74, 82];

function ApiWebhooksPanel() {
  return (
    <div className="flex h-full flex-col justify-center p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-[#0A0E27]">API calls this week</p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3F5EA] px-2.5 py-1 text-[11px] font-medium text-[#1A7A4A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1A7A4A]" />
          All succeeding
        </span>
      </div>
      <div className="mt-4 flex h-14 items-end gap-1.5">
        {API_CALL_BARS.map((height, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-sm bg-[#F47920]"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </div>
  );
}

const DATA_SOURCES = [
  { name: "Legacy Oracle DB", location: "On-premise — Mumbai" },
  { name: "SQL Server", location: "On-premise — Bengaluru" },
  { name: "Postgres (cloud)", location: "Region: ap-south-1" },
];

function DataResidencyPanel() {
  return (
    <div className="flex h-full flex-col p-6">
      <p className="text-sm font-semibold text-[#0A0E27]">Data sources</p>
      <div className="mt-3 flex-1 space-y-2.5">
        {DATA_SOURCES.map((source) => (
          <div
            key={source.name}
            className="rounded-lg border border-[#E7ECF1] px-3 py-2.5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#0A0E27]">
                {source.name}
              </p>
              <span className="h-2 w-2 rounded-full bg-[#1A7A4A]" />
            </div>
            <p className="mt-1 text-xs text-[#0A0E27]/50">{source.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const items: BucketItemContent[] = [
  {
    title: "Connect without the busywork",
    description:
      "Pull data from the ERP, HRMS, and finance tools you already run — no custom middleware, no double entry.",
    links: [
      { label: "Data sync", href: "#" },
      { label: "Connectors", href: "#" },
    ],
    imageFloating: true,
    imageHover: true,
    imageRevealDirection: "right",
    panelContent: <ConnectedSystemsPanel />,
  },
  {
    title: "Build on top of Axpert",
    description:
      "A fully documented REST API and webhook events for every workflow, so your team can extend Axpert however you need.",
    links: [
      { label: "API reference", href: "#" },
      { label: "Webhooks", href: "#" },
    ],
    imageFloating: true,
    imageWidthClass: "sm:w-1/2",
    cardMinHeightClass: "",
    imageFlushRight: true,
    imageRevealDirection: "bottom",
    panelContent: <ApiWebhooksPanel />,
  },
  {
    title: "Keep your data where it lives",
    description:
      "Point Axpert at legacy or on-premise databases directly — nothing has to move, and residency requirements stay intact.",
    links: [
      { label: "Legacy databases", href: "#" },
      { label: "Data residency", href: "#" },
    ],
    imageFloating: true,
    imageHover: true,
    imageRevealDirection: "right",
    panelContent: <DataResidencyPanel />,
  },
];

const resources: BucketListingContent[] = [
  {
    type: "Case study",
    title:
      "Government of Goa unifies 12 legacy systems onto a single Axpert integration layer",
    href: "#",
    logoSrc: "/assets/enterprise/goa-logo.png",
  },
  {
    type: "Stat",
    title: "Ready-to-use connectors, out of the box",
    href: "#",
    stat: "50+",
  },
];

export function IntegrationsSection({ id }: { id?: string }) {
  return (
    <EnterpriseBucketSection
      id={id}
      title="Integrate with your stack"
      description="Connect Axpert to the systems you already run — no rip-and-replace required."
      items={items}
      resources={resources}
    />
  );
}
