import { ScrollReveal } from "./ScrollReveal";
import { SectionFrame } from "./SectionFrame";

/** Animated SVG illustrations (navy panel + white/orange line-art), each
 * acting out its claim: growth under load, open connections, live
 * configuration, and data moving between systems. */
function ScalabilityIllustration() {
  const bars = [
    { x: 20, h: 40, o: 0.18, c: "#FFFFFF" },
    { x: 44, h: 60, o: 0.28, c: "#FFFFFF" },
    { x: 68, h: 80, o: 1, c: "#F47920" },
  ];
  return (
    <svg viewBox="0 0 200 150" className="h-full w-full" aria-hidden="true">
      {bars.map((b, i) => (
        <rect key={b.x} x={b.x} y={130 - b.h} width="18" height={b.h} rx="3" fill={b.c} fillOpacity={b.o}>
          <animate attributeName="height" values={`0;${b.h};${b.h};0`} keyTimes="0;0.3;0.9;1" dur="5s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
          <animate attributeName="y" values={`130;${130 - b.h};${130 - b.h};130`} keyTimes="0;0.3;0.9;1" dur="5s" begin={`${i * 0.2}s`} repeatCount="indefinite" />
        </rect>
      ))}
      <path d="M20 60 L52 42 L90 30 L150 14" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="160">
        <animate attributeName="stroke-dashoffset" values="160;0;0;160" keyTimes="0;0.4;0.9;1" dur="5s" repeatCount="indefinite" />
      </path>
      <path d="M132 14h18v18" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.38;0.45;0.9;1" dur="5s" repeatCount="indefinite" />
      </path>
      <circle cx="150" cy="90" r="26" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="8" />
      <circle cx="150" cy="90" r="26" fill="none" stroke="#F47920" strokeWidth="8" strokeLinecap="round" strokeDasharray="164" transform="rotate(-90 150 90)">
        <animate attributeName="stroke-dashoffset" values="164;54;54;164" keyTimes="0;0.4;0.9;1" dur="5s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

function OpenArchitectureIllustration() {
  const spokes = [
    { x: 40, y: 30 },
    { x: 160, y: 30 },
    { x: 30, y: 120 },
    { x: 160, y: 120 },
  ];
  return (
    <svg viewBox="0 0 200 150" className="h-full w-full" aria-hidden="true">
      {spokes.map((p, i) => (
        <line key={`l${i}`} x1="100" y1="75" x2={p.x} y2={p.y} stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="4 4">
          <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1.4s" repeatCount="indefinite" />
        </line>
      ))}
      {spokes.map((p, i) => (
        <g key={`n${i}`}>
          <circle cx={p.x} cy={p.y} r="12" fill="#FFFFFF" fillOpacity="0.16">
            <animate attributeName="r" values="12;15;12" dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
          </circle>
          <circle r="3.5" fill="#FFFFFF">
            <animateMotion dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite" path={`M100 75 L${p.x} ${p.y}`} />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}
      <circle cx="100" cy="75" r="22" fill="#F47920">
        <animate attributeName="r" values="22;24;22" dur="2s" repeatCount="indefinite" />
      </circle>
      <path d="M91 75h18M100 66v18" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round">
        <animateTransform attributeName="transform" type="rotate" values="0 100 75;90 100 75" dur="6s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1" keyTimes="0;1" />
      </path>
    </svg>
  );
}

function ConfigConsoleIllustration() {
  const rows = [
    { y: 32, on: true },
    { y: 62, on: false },
    { y: 92, on: true },
    { y: 122, on: false },
  ];
  return (
    <svg viewBox="0 0 200 150" className="h-full w-full" aria-hidden="true">
      {rows.map((row, i) => {
        const fromX = row.on ? 175 : 159;
        const toX = row.on ? 159 : 175;
        const dur = "4s";
        const begin = `${i * 0.7}s`;
        return (
          <g key={i}>
            <rect x="16" y={row.y - 8} width="90" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.22">
              <animate attributeName="width" values="90;90;60;90" keyTimes="0;0.4;0.6;1" dur={dur} begin={begin} repeatCount="indefinite" />
            </rect>
            <rect x="150" y={row.y - 10} width="34" height="18" rx="9" fill={row.on ? "#F47920" : "#FFFFFF"} fillOpacity={row.on ? 1 : 0.18}>
              <animate attributeName="fill" values={row.on ? "#F47920;#F47920;#FFFFFF;#FFFFFF;#F47920" : "#FFFFFF;#FFFFFF;#F47920;#F47920;#FFFFFF"} keyTimes="0;0.35;0.5;0.85;1" dur={dur} begin={begin} repeatCount="indefinite" />
              <animate attributeName="fill-opacity" values={row.on ? "1;1;0.18;0.18;1" : "0.18;0.18;1;1;0.18"} keyTimes="0;0.35;0.5;0.85;1" dur={dur} begin={begin} repeatCount="indefinite" />
            </rect>
            <circle cx={fromX} cy={row.y - 1} r="7" fill="#FFFFFF">
              <animate attributeName="cx" values={`${fromX};${fromX};${toX};${toX};${fromX}`} keyTimes="0;0.35;0.5;0.85;1" dur={dur} begin={begin} repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}
    </svg>
  );
}

function IntegrationIllustration() {
  const tiles = [0, 1, 2, 3];
  return (
    <svg viewBox="0 0 200 150" className="h-full w-full" aria-hidden="true">
      <rect x="10" y="45" width="34" height="60" rx="6" fill="#FFFFFF" fillOpacity="0.18" />
      <rect x="156" y="45" width="34" height="60" rx="6" fill="#FFFFFF" fillOpacity="0.18">
        <animate attributeName="fill-opacity" values="0.18;0.18;0.4;0.18" keyTimes="0;0.6;0.8;1" dur="3.2s" repeatCount="indefinite" />
      </rect>
      <line x1="44" y1="75" x2="156" y2="75" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="4 4">
        <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1.2s" repeatCount="indefinite" />
      </line>
      {tiles.map((i) => (
        <rect key={i} x="44" y={i === 1 ? 69 : i === 2 ? 67 : 71} width="16" height="16" rx="4" fill={i === 1 ? "#F47920" : "#FFFFFF"} fillOpacity={i === 1 ? 1 : 0.4}>
          <animate attributeName="x" values="44;140" dur="3.2s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur="3.2s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
        </rect>
      ))}
    </svg>
  );
}

const REASONS = [
  {
    illustration: ScalabilityIllustration,
    title: "Guaranteed scalability",
    description: "State-of-the-art in-memory storage capability.",
  },
  {
    illustration: OpenArchitectureIllustration,
    title: "Open architecture",
    description: "Makes you vendor independent.",
  },
  {
    illustration: ConfigConsoleIllustration,
    title: "Rapid configuration console",
    description:
      "Create reports, change workflows, customise forms, and control access — on the fly.",
  },
  {
    illustration: IntegrationIllustration,
    title: "Configurable integration",
    description: "Connect other apps and integrate your silos.",
  },
];

export function WhyDigitalPlatformSection() {
  return (
    <SectionFrame tone="dark">
      <div className="max-w-xl">
        <h2 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          Why a digital platform.
        </h2>
        <p className="text-muted-foreground mt-4 text-lg leading-7">
          The reasons enterprises choose Axpert over a custom build.
        </p>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {REASONS.map((reason, i) => (
          <ScrollReveal key={reason.title} delayMs={i * 100}>
            <div className="group relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#0A0E27] to-[#1A6FC4] p-6 shadow-lg ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-20px_rgba(26,111,196,0.6)]">
              <div aria-hidden="true" className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
              <div aria-hidden="true" className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[#F47920]/25 blur-3xl" />
              <div className="relative h-full w-full transition-transform duration-500 group-hover:scale-105">
                <reason.illustration />
              </div>
            </div>
            <h3 className="text-foreground mt-4 text-base font-semibold">{reason.title}</h3>
            <p className="text-muted-foreground mt-2 text-sm leading-6">
              {reason.description}
            </p>
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
