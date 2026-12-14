const VIEW_W = 344;
const VIEW_H = 160;
const COL_W = VIEW_W / 4;
const ROW_H = VIEW_H / 2;
const LINE = "rgba(255,255,255,0.6)";
const GRID_LINE = "rgba(255,255,255,0.22)";

type Palette = { from: string; to: string };

const PALETTES: Record<1 | 2 | 3, Palette> = {
  1: { from: "#FB923C", to: "#B4460A" }, // orange
  2: { from: "#38BDF8", to: "#0C4A6E" }, // blue
  3: { from: "#34D399", to: "#065F46" }, // teal/green
};

function GridLines() {
  return (
    <g stroke={GRID_LINE} strokeWidth={1}>
      <line x1={COL_W} y1={0} x2={COL_W} y2={VIEW_H} />
      <line x1={COL_W * 2} y1={0} x2={COL_W * 2} y2={VIEW_H} />
      <line x1={COL_W * 3} y1={0} x2={COL_W * 3} y2={VIEW_H} />
      <line x1={0} y1={ROW_H} x2={VIEW_W} y2={ROW_H} />
    </g>
  );
}

/** Circle / triangle / — / dome, then a bottom-left sunburst + square. */
function PatternOne() {
  return (
    <>
      <circle cx={43} cy={40} r={22} fill="none" stroke={LINE} strokeWidth={1.5} />
      <path
        d={`M${COL_W + COL_W / 2},20 L${COL_W + COL_W - 20},58 L${COL_W + 20},58 Z`}
        fill="none"
        stroke={LINE}
        strokeWidth={1.5}
      />
      <path
        d={`M${COL_W * 3 + 5},${ROW_H} A38,38 0 0 1 ${COL_W * 4 - 5},${ROW_H}`}
        fill="none"
        stroke={LINE}
        strokeWidth={1.5}
      />
      <g fill="none" stroke={LINE} strokeWidth={1.5}>
        <path d={`M0,${VIEW_H} L${COL_W * 2},${ROW_H}`} />
        <path d={`M0,${VIEW_H} L${COL_W * 2},${ROW_H + 20}`} />
        <path d={`M0,${VIEW_H} L${COL_W * 2},${ROW_H + 40}`} />
        <path d={`M0,${VIEW_H} L${COL_W * 2},${VIEW_H}`} />
        <path d={`M0,${VIEW_H} L${COL_W},${VIEW_H}`} />
      </g>
      <rect
        x={COL_W * 2 + 23}
        y={ROW_H + 20}
        width={40}
        height={40}
        fill="none"
        stroke={LINE}
        strokeWidth={1.5}
      />
    </>
  );
}

/** Square / — / criss-cross / dot-ringed circle, then diagonal stripes + triangle. */
function PatternTwo() {
  return (
    <>
      <rect x={23} y={20} width={40} height={40} fill="none" stroke={LINE} strokeWidth={1.5} />
      <g fill="none" stroke={LINE} strokeWidth={1.5}>
        <line x1={COL_W * 2} y1={10} x2={COL_W * 3} y2={70} />
        <line x1={COL_W * 3} y1={10} x2={COL_W * 2} y2={70} />
      </g>
      <circle cx={COL_W * 3 + COL_W / 2} cy={40} r={20} fill="none" stroke={LINE} strokeWidth={1.5} />
      <circle cx={COL_W * 3 + COL_W / 2} cy={40} r={30} fill="none" stroke={LINE} strokeWidth={1} />
      <g fill="none" stroke={LINE} strokeWidth={1.5}>
        <line x1={0} y1={VIEW_H} x2={COL_W} y2={ROW_H} />
        <line x1={0} y1={VIEW_H - 15} x2={COL_W} y2={ROW_H + 15} />
        <line x1={0} y1={VIEW_H - 30} x2={COL_W} y2={ROW_H + 30} />
      </g>
      <path
        d={`M${COL_W * 2 + COL_W / 2},${ROW_H + 18} L${COL_W * 3 - 15},${VIEW_H - 15} L${COL_W * 2 + 15},${VIEW_H - 15} Z`}
        fill="none"
        stroke={LINE}
        strokeWidth={1.5}
      />
    </>
  );
}

/** Dome / — / square / circle, then a top-right sunburst + triangle. */
function PatternThree() {
  return (
    <>
      <path
        d={`M5,${ROW_H} A38,38 0 0 1 ${COL_W - 5},${ROW_H}`}
        fill="none"
        stroke={LINE}
        strokeWidth={1.5}
      />
      <rect
        x={COL_W * 2 + 23}
        y={20}
        width={40}
        height={40}
        fill="none"
        stroke={LINE}
        strokeWidth={1.5}
      />
      <circle cx={COL_W * 3 + COL_W / 2} cy={40} r={22} fill="none" stroke={LINE} strokeWidth={1.5} />
      <g fill="none" stroke={LINE} strokeWidth={1.5}>
        <path d={`M${VIEW_W},${ROW_H} L${COL_W * 2},${VIEW_H}`} />
        <path d={`M${VIEW_W},${ROW_H + 20} L${COL_W * 2},${VIEW_H}`} />
        <path d={`M${VIEW_W},${ROW_H + 40} L${COL_W * 2},${VIEW_H}`} />
        <path d={`M${VIEW_W},${VIEW_H} L${COL_W * 2},${VIEW_H}`} />
        <path d={`M${COL_W * 3},${VIEW_H} L${COL_W * 2},${VIEW_H}`} />
      </g>
      <path
        d={`M${COL_W + COL_W / 2},${ROW_H + 18} L${COL_W * 2 - 15},${VIEW_H - 15} L${COL_W + 15},${VIEW_H - 15} Z`}
        fill="none"
        stroke={LINE}
        strokeWidth={1.5}
      />
    </>
  );
}

const PATTERNS: Record<1 | 2 | 3, () => React.ReactElement> = {
  1: PatternOne,
  2: PatternTwo,
  3: PatternThree,
};

/**
 * Gradient card divided into a grid with simple outlined shapes per cell —
 * the "Guide" resource thumbnail's abstract art. Each of the three bucket
 * sections gets its own color + pattern variant so they don't look identical.
 */
export function EnterpriseGuideArt({ variant = 1 }: { variant?: 1 | 2 | 3 }) {
  const palette = PALETTES[variant];
  const Pattern = PATTERNS[variant];
  const gradientId = `guideArtBg-${variant}`;

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.from} />
          <stop offset="100%" stopColor={palette.to} />
        </linearGradient>
      </defs>
      <rect width={VIEW_W} height={VIEW_H} fill={`url(#${gradientId})`} />
      <GridLines />
      <Pattern />
    </svg>
  );
}
