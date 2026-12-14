import { geoEquirectangular, geoPath } from "d3-geo";
import { ExternalLink, Globe, Terminal } from "lucide-react";
import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import * as THREE from "three";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import { DocsUrl } from "../../shared/common";
import { InteractiveDotGrid } from "./InteractiveDotGrid";

const SYSTEM_TYPES = [
  "ERP",
  "CRM",
  "Subscriptions",
  "Legacy billing",
  "Booking system",
  "Data Artisan",
];

/** Simplified, accurate-enough brand marks for Axpert's real tech stack — not decorative stand-ins. */
function ReactLogo() {
  return (
    <svg viewBox="0 0 40 40" width="18" height="18" aria-hidden="true">
      <circle cx="20" cy="20" r="2.6" fill="#61DAFB" />
      <g fill="none" stroke="#61DAFB" strokeWidth="1.6">
        <ellipse cx="20" cy="20" rx="11" ry="4.4" />
        <ellipse cx="20" cy="20" rx="11" ry="4.4" transform="rotate(60 20 20)" />
        <ellipse cx="20" cy="20" rx="11" ry="4.4" transform="rotate(120 20 20)" />
      </g>
    </svg>
  );
}

function BrandBadge({ label, color, dark }: { label: string; color: string; dark?: boolean }) {
  return (
    <span
      className="flex h-[18px] w-[18px] items-center justify-center rounded-[3px] text-[6.5px] font-bold tracking-tight"
      style={{ backgroundColor: color, color: dark ? "#1a1a1a" : "#fff" }}
    >
      {label}
    </span>
  );
}

type NodeVariant = "pop" | "rotate" | "slide" | "flip";

type DiagramNode = {
  id: string;
  label: string;
  render?: () => ReactNode;
  href?: string;
  variant: NodeVariant;
};

const TOP_NODES: DiagramNode[] = [
  ...SYSTEM_TYPES.map(
    (label): DiagramNode => ({ id: `top-${label}`, label, variant: "pop" }),
  ),
  { id: "top-React", label: "React", render: () => <ReactLogo />, variant: "rotate" },
  {
    id: "top-PostgreSQL",
    label: "PostgreSQL",
    render: () => <BrandBadge label="PG" color="#336791" />,
    variant: "rotate",
  },
  {
    id: "top-HTML5",
    label: "HTML5",
    render: () => <BrandBadge label="HTML" color="#E34F26" />,
    variant: "rotate",
  },
  {
    id: "top-CSS3",
    label: "CSS3",
    render: () => <BrandBadge label="CSS" color="#1572B6" />,
    variant: "rotate",
  },
  {
    id: "top-JavaScript",
    label: "JavaScript",
    render: () => <BrandBadge label="JS" color="#F7DF1E" dark />,
    variant: "rotate",
  },
];

const BOTTOM_NODES: DiagramNode[] = [
  {
    id: "bottom-SDK",
    label: "SDK",
    href: DocsUrl,
    variant: "slide",
  },
  { id: "bottom-Webhooks", label: "Webhooks", variant: "slide" },
  {
    id: "bottom-App Marketplace",
    label: "App Marketplace",
    href: DocsUrl,
    variant: "slide",
  },
  { id: "bottom-Data Pipeline", label: "Data Pipeline", variant: "slide" },
  { id: "bottom-Orchestration", label: "Orchestration", variant: "slide" },
  {
    id: "bottom-CLI",
    label: "CLI / SDK",
    render: () => <Terminal size={16} aria-hidden="true" />,
    variant: "flip",
  },
  {
    id: "bottom-API",
    label: "External APIs",
    render: () => <Globe size={16} aria-hidden="true" />,
    variant: "flip",
  },
];

const ALL_NODES: DiagramNode[] = [...TOP_NODES, ...BOTTOM_NODES];
const TOTAL_STEPS = ALL_NODES.length + 1; // +1 for the hub itself

const STEP_MS = 170;
const HOLD_MS = 6000; // long pause once fully revealed, so there's real time to interact
const RESTART_GAP_MS = 500;

/** Tracks whether the diagram is currently on-screen, so the story only plays while visible. */
function useContinuousInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

/**
 * Advances through the diagram one element at a time, then loops — but the
 * hold at the end keeps extending for as long as the user is hovering
 * something, so the loop never yanks the diagram away mid-interaction.
 */
function useStorySequence(playing: boolean, suspendRestart: boolean) {
  const [step, setStep] = useState(0);
  const suspendRef = useRef(suspendRestart);

  useEffect(() => {
    suspendRef.current = suspendRestart;
  }, [suspendRestart]);

  useEffect(() => {
    if (!playing) {
      setStep(0);
      return;
    }
    let cancelled = false;
    let timeoutId: number;

    function waitThenRestart() {
      if (cancelled) return;
      timeoutId = window.setTimeout(() => {
        if (cancelled) return;
        if (suspendRef.current) {
          waitThenRestart();
          return;
        }
        setStep(0);
        timeoutId = window.setTimeout(() => tick(1), RESTART_GAP_MS);
      }, HOLD_MS);
    }

    function tick(current: number) {
      if (cancelled) return;
      setStep(current);
      if (current <= TOTAL_STEPS) {
        timeoutId = window.setTimeout(() => tick(current + 1), STEP_MS);
      } else {
        waitThenRestart();
      }
    }
    timeoutId = window.setTimeout(() => tick(1), 200);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [playing]);

  return step;
}

type ConnectorPath = { id: string; d: string };

/** A vertical-horizontal-vertical trace with rounded corners at a given bend height — circuit-board style, in place of a soft bezier curve. */
function roundedElbow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  bendY: number,
  radius: number,
) {
  const d1 = Math.abs(bendY - y1);
  const d2 = Math.abs(x2 - x1);
  const d3 = Math.abs(y2 - bendY);
  const r = Math.max(0, Math.min(radius, d1, d2 / 2, d3));
  const vSign1 = bendY >= y1 ? 1 : -1;
  const hSign = x2 >= x1 ? 1 : -1;
  const vSign2 = y2 >= bendY ? 1 : -1;
  const a = `${x1},${bendY - vSign1 * r}`;
  const b = `${x1 + hSign * r},${bendY}`;
  const c = `${x2 - hSign * r},${bendY}`;
  const e = `${x2},${bendY + vSign2 * r}`;
  return `M${x1},${y1} L${a} Q${x1},${bendY} ${b} L${c} Q${x2},${bendY} ${e} L${x2},${y2}`;
}

/** A single right-angle turn with a rounded corner, for a trace that passes through one bend point. */
function roundedCorner(
  x1: number,
  y1: number,
  cx: number,
  cy: number,
  x2: number,
  y2: number,
  radius: number,
) {
  const d1 = Math.hypot(cx - x1, cy - y1);
  const d2 = Math.hypot(x2 - cx, y2 - cy);
  const r = Math.max(0, Math.min(radius, d1, d2));
  const t1 = d1 ? r / d1 : 0;
  const t2 = d2 ? r / d2 : 0;
  const preX = cx + (x1 - cx) * t1;
  const preY = cy + (y1 - cy) * t1;
  const postX = cx + (x2 - cx) * t2;
  const postY = cy + (y2 - cy) * t2;
  return `M${x1},${y1} L${preX},${preY} Q${cx},${cy} ${postX},${postY} L${x2},${y2}`;
}

/**
 * Measures the real, rendered position of every node and the hub, then draws
 * a right-angle trace with a rounded bend from each node to its own point
 * along the hub's edge — the arrival points, and the height each trace turns
 * at, are both staggered (ranked by horizontal position) so lines fan out in
 * a staircase instead of every line meeting at one exact spot.
 */
function useConnectorPaths(
  containerRef: React.RefObject<HTMLDivElement | null>,
  hubRef: React.RefObject<HTMLButtonElement | null>,
  nodeRefs: React.RefObject<Map<string, HTMLElement>>,
) {
  const [paths, setPaths] = useState<ConnectorPath[]>([]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const hub = hubRef.current;
    if (!container || !hub) return;

    // Layout-box position relative to `container`, walking the offsetParent
    // chain — unlike getBoundingClientRect, this ignores each node's own
    // reveal transform (scale/rotate/translate), so a line always lands on
    // the button's real resting edge instead of its shrunken hidden pose.
    function offsetRelativeTo(el: HTMLElement, ancestor: HTMLElement) {
      let x = 0;
      let y = 0;
      let node: HTMLElement | null = el;
      while (node && node !== ancestor) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      return { x, y };
    }

    function measure(nodes: DiagramNode[], side: "top" | "bottom") {
      return nodes
        .map((node) => {
          const el = nodeRefs.current?.get(node.id);
          if (!el) return null;
          const { x: left, y: top } = offsetRelativeTo(el, container!);
          return {
            id: node.id,
            x: left + el.offsetWidth / 2,
            y: side === "top" ? top + el.offsetHeight : top,
          };
        })
        .filter((v): v is { id: string; x: number; y: number } => v !== null);
    }

    function buildSide(nodes: DiagramNode[], side: "top" | "bottom") {
      const hubOffset = offsetRelativeTo(hub!, container!);
      const hubCenterX = hubOffset.x + hub!.offsetWidth / 2;
      const hubY = side === "top" ? hubOffset.y : hubOffset.y + hub!.offsetHeight;

      const tagNodes = nodes.filter((n) => !n.render);
      const iconNodes = nodes.filter((n) => n.render);

      // Tags: each gets its own curve to a distinct point along the hub's edge.
      const tagMeasured = measure(tagNodes, side);
      const tagRanked = [...tagMeasured].sort((a, b) => a.x - b.x);
      const tagBandWidth = hub!.offsetWidth * 0.55;
      const tagBandLeft = hubCenterX - tagBandWidth / 2;
      const tagArrivalX = new Map<string, number>();
      const tagBendY = new Map<string, number>();
      const rowY = tagMeasured[0]?.y ?? hubY;
      tagRanked.forEach((n, i) => {
        const t = tagRanked.length === 1 ? 0.5 : i / (tagRanked.length - 1);
        tagArrivalX.set(n.id, tagBandLeft + tagBandWidth * t);
        // Stagger the turn height per rank (30%–70% of the way to the hub) so the traces step down like a staircase instead of bending in unison.
        tagBendY.set(n.id, rowY + (hubY - rowY) * (0.3 + 0.4 * t));
      });
      const tagPaths = tagMeasured.map(({ id, x, y }) => {
        const hx = tagArrivalX.get(id) ?? hubCenterX;
        const bendY = tagBendY.get(id) ?? (y + hubY) / 2;
        const [x1, y1, x2, y2] = side === "top" ? [x, y, hx, hubY] : [hx, hubY, x, y];
        const d = roundedElbow(x1, y1, x2, y2, bendY, 10);
        return { id, d };
      });

      // Icons: one shared trunk line reaches the hub, a bus spans the icon
      // row, and each icon drops a short straight branch to the bus — this
      // keeps only a single line converging on the hub instead of one per
      // icon, avoiding the cluster that many separate elbow lines caused.
      const iconMeasured = measure(iconNodes, side);
      const iconPaths: ConnectorPath[] = [];
      if (iconMeasured.length > 0) {
        const minX = Math.min(...iconMeasured.map((m) => m.x));
        const maxX = Math.max(...iconMeasured.map((m) => m.x));
        const busCenterX = (minX + maxX) / 2;
        const iconEdgeY = iconMeasured[0].y;
        const busY = (hubY + iconEdgeY) / 2;
        const trunkX = hubOffset.x + hub!.offsetWidth - 8;

        const trunkD = roundedCorner(
          trunkX,
          hubY,
          trunkX,
          busY,
          busCenterX,
          busY,
          10,
        );
        iconPaths.push({ id: `${side}-icons-trunk`, d: trunkD });
        iconPaths.push({
          id: `${side}-icons-bus`,
          d: `M${minX},${busY} L${maxX},${busY}`,
        });
        iconMeasured.forEach(({ id, x, y }) => {
          iconPaths.push({ id, d: `M${x},${busY} L${x},${y}` });
        });
      }

      return [...tagPaths, ...iconPaths];
    }

    function recompute() {
      setPaths([...buildSide(TOP_NODES, "top"), ...buildSide(BOTTOM_NODES, "bottom")]);
    }

    recompute();
    const observer = new ResizeObserver(recompute);
    observer.observe(container);
    window.addEventListener("resize", recompute);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", recompute);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return paths;
}

/** The "hidden" (pre-reveal) transform for each variant — all converge to the same neutral resting state once revealed. */
const HIDDEN_TRANSFORMS: Record<NodeVariant, string> = {
  pop: "translateY(8px) scale(0.85)",
  rotate: "rotate(-24deg) scale(0.4)",
  slide: "translateX(18px) scale(0.9)",
  flip: "scaleY(0.15) scale(0.9)",
};

function nodeClassName(isIcon: boolean, isLink: boolean, hovered: boolean) {
  const shape = isIcon
    ? "flex h-9 w-9 items-center justify-center rounded-md border text-white/70"
    : isLink
      ? "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
      : "rounded-md border px-3 py-1.5 text-xs font-medium";

  const colors = isLink
    ? hovered
      ? "-translate-y-0.5 border-[#1A6FC4] bg-[#1A6FC4]/20 text-white"
      : "border-[#1A6FC4]/50 bg-[#1A6FC4]/10 text-[#8FC2F2] hover:-translate-y-0.5 hover:border-[#1A6FC4] hover:bg-[#1A6FC4]/20 hover:text-white"
    : hovered
      ? "-translate-y-0.5 border-[#F47920] bg-[#F47920]/15 text-white"
      : "border-white/10 bg-white/5 text-white/80 hover:-translate-y-0.5 hover:border-[#F47920]/60 hover:bg-[#F47920]/10 hover:text-white";

  return `cursor-pointer transition-all duration-500 ease-out active:scale-90 ${shape} ${colors}`;
}

function DiagramNodeButton({
  node,
  revealed,
  hovered,
  onHover,
  registerRef,
}: {
  node: DiagramNode;
  revealed: boolean;
  hovered: boolean;
  onHover: (id: string | null) => void;
  registerRef: (id: string, el: HTMLElement | null) => void;
}) {
  const isIcon = Boolean(node.render);
  const isLink = Boolean(node.href);
  const style = {
    opacity: revealed ? 1 : 0,
    transform: revealed
      ? hovered
        ? "translateY(-2px) scale(1) rotate(0deg)"
        : "translateY(0) scale(1) rotate(0deg)"
      : HIDDEN_TRANSFORMS[node.variant],
  };
  const className = nodeClassName(isIcon, isLink, hovered);
  const content = (
    <>
      {node.render ? node.render() : node.label}
      {isLink && <ExternalLink size={12} aria-hidden="true" />}
    </>
  );

  if (isLink) {
    return (
      <a
        ref={(el) => registerRef(node.id, el)}
        href={node.href}
        target="_blank"
        rel="noopener noreferrer"
        title={node.label}
        onMouseEnter={() => onHover(node.id)}
        onMouseLeave={() => onHover(null)}
        className={className}
        style={style}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={(el) => registerRef(node.id, el)}
      type="button"
      title={node.label}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
      className={className}
      style={style}
    >
      {content}
    </button>
  );
}


const GLOBE_RADIUS = 2.3;
const GLOBE_CANDIDATE_COUNT: number = 16000; // sampled across the whole sphere; only the ones landing on real coastline geometry become nodes. Rendered as a single InstancedMesh, so this is cheap regardless of count.
const GLOBE_ARC_COUNT = 7;
const GLOBE_COLORS = [0xf47920, 0x1a6fc4, 0x1a7a4a];
const GLOBE_GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const GLOBE_IDLE_SPIN = 0.08; // rad/sec
const GLOBE_HOVER_PIXEL_RADIUS = 16;

// Real coastlines (Natural Earth, 50m simplification via the `world-atlas`
// package, fetched as a static asset) instead of a hand-tuned ellipse
// approximation, so the dot continents actually match how Earth looks from
// space.
//
// The land test is a rasterize-once, sample-many approach rather than
// per-point polygon testing: at 16,000 candidates, calling d3-geo's
// `geoContains` (a real point-in-polygon test against every ring in the
// coastline data) once per candidate was slow enough to noticeably stall
// the page — thousands of point-in-polygon tests against real coastline
// complexity on the main thread. Instead, the coastline geometry is painted
// onto an offscreen canvas exactly once (native, hardware-accelerated fill),
// and every candidate point after that is just an O(1) pixel lookup.
// Higher resolution than the minimum needed for a fast lookup — narrow
// straits (English Channel, Red Sea, Strait of Malacca) need enough
// resolution that they don't get anti-aliased into a solid land bridge,
// which is what kept separate landmasses looking fused together.
const GLOBE_RASTER_WIDTH = 1440;
const GLOBE_RASTER_HEIGHT = 720;

let globeLandPointsPromise: Promise<{ lat: number; lon: number }[]> | null = null;

function getGlobeLandPoints(): Promise<{ lat: number; lon: number }[]> {
  if (!globeLandPointsPromise) {
    globeLandPointsPromise = fetch("/assets/land-50m.json")
      .then((res) => res.json())
      .then((topology: Topology) => {
        const land = topology.objects.land as GeometryCollection;
        const landFeature = feature(topology, land);

        const canvas = document.createElement("canvas");
        canvas.width = GLOBE_RASTER_WIDTH;
        canvas.height = GLOBE_RASTER_HEIGHT;
        const ctx = canvas.getContext("2d")!;
        const projection = geoEquirectangular()
          .scale(GLOBE_RASTER_WIDTH / (2 * Math.PI))
          .translate([GLOBE_RASTER_WIDTH / 2, GLOBE_RASTER_HEIGHT / 2]);
        const path = geoPath(projection, ctx);
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        path(landFeature);
        ctx.fill();
        const raster = ctx.getImageData(
          0,
          0,
          GLOBE_RASTER_WIDTH,
          GLOBE_RASTER_HEIGHT,
        ).data;

        function isLandPixel(lat: number, lon: number): boolean {
          const x = Math.min(
            GLOBE_RASTER_WIDTH - 1,
            Math.max(0, Math.floor(((lon + 180) / 360) * GLOBE_RASTER_WIDTH)),
          );
          const y = Math.min(
            GLOBE_RASTER_HEIGHT - 1,
            Math.max(0, Math.floor(((90 - lat) / 180) * GLOBE_RASTER_HEIGHT)),
          );
          // A stricter-than-midpoint threshold so anti-aliased coastline
          // edge pixels (partial coverage, e.g. across a narrow strait)
          // don't get counted as land and bridge two separate landmasses.
          return raster[(y * GLOBE_RASTER_WIDTH + x) * 4] > 200;
        }

        const points: { lat: number; lon: number }[] = [];
        for (let i = 0; i < GLOBE_CANDIDATE_COUNT; i++) {
          const yFrac =
            GLOBE_CANDIDATE_COUNT === 1
              ? 0
              : 1 - (i / (GLOBE_CANDIDATE_COUNT - 1)) * 2;
          const theta = i * GLOBE_GOLDEN_ANGLE;
          const lat = Math.asin(yFrac) * (180 / Math.PI);
          let lon = (theta * (180 / Math.PI)) % 360;
          if (lon > 180) lon -= 360;
          if (isLandPixel(lat, lon)) points.push({ lat, lon });
        }
        return points;
      });
  }
  return globeLandPointsPromise;
}

// Same lat/lon -> sphere-surface convention used above for the graticule and
// node placement (x = cos(lat)cos(lon)R, y = sin(lat)R, z = cos(lat)sin(lon)R),
// factored out so the DOM pin overlay below lines up with the dot continents.
function latLonToVector3(lat: number, lon: number, radius: number) {
  const latRad = (lat * Math.PI) / 180;
  const lonRad = (lon * Math.PI) / 180;
  return new THREE.Vector3(
    Math.cos(latRad) * Math.cos(lonRad) * radius,
    Math.sin(latRad) * radius,
    Math.cos(latRad) * Math.sin(lonRad) * radius,
  );
}

// A handful of real Axpert deployment markets, rendered as flag chips that
// track the globe's rotation via camera projection — the same technique
// Stripe's marketing globe uses for its DOM-overlaid pins/labels. Each also
// carries a project-data snapshot for the floating card, which switches to
// whichever pin is most face-on as the globe turns.
// NOTE: deployments/users below are placeholder round numbers for the demo —
// swap in real per-country figures before this ships.
const GLOBE_PINS = [
  {
    code: "IN",
    flagSrc: "/assets/flags/in.svg",
    country: "India",
    lat: 12.97,
    lon: 77.59, // Bengaluru (HQ)
    deployments: "420+",
    users: "18,000+",
  },
  {
    code: "US",
    flagSrc: "/assets/flags/us.svg",
    country: "United States",
    lat: 37.77,
    lon: -122.42,
    deployments: "60+",
    users: "3,200+",
  },
  {
    code: "UK",
    flagSrc: "/assets/flags/gb.svg",
    country: "United Kingdom",
    lat: 51.51,
    lon: -0.13,
    deployments: "45+",
    users: "2,100+",
  },
  {
    code: "AE",
    flagSrc: "/assets/flags/ae.svg",
    country: "United Arab Emirates",
    lat: 25.2,
    lon: 55.27,
    deployments: "50+",
    users: "2,600+",
  },
  {
    code: "SG",
    flagSrc: "/assets/flags/sg.svg",
    country: "Singapore",
    lat: 1.35,
    lon: 103.82,
    deployments: "35+",
    users: "1,800+",
  },
  {
    code: "AU",
    flagSrc: "/assets/flags/au.svg",
    country: "Australia",
    lat: -33.87,
    lon: 151.21,
    deployments: "25+",
    users: "1,200+",
  },
  {
    code: "CA",
    flagSrc: "/assets/flags/ca.svg",
    country: "Canada",
    lat: 43.65,
    lon: -79.38,
    deployments: "20+",
    users: "950+",
  },
];

/**
 * A draggable, auto-spinning globe built entirely from small nodes arranged
 * into a dotted world map (continents sampled procedurally, no external map
 * asset), with animated great-circle arcs standing in for live transactions.
 * Nodes lift and brighten on hover.
 */
export function TransactionGlobe({
  nodeColor = 0xffffff,
  globeColor = 0x0c1230,
  showDataCard = true,
  edgeAccentColor,
  edgeAccentLon = 0,
}: {
  nodeColor?: number;
  globeColor?: number;
  showDataCard?: boolean;
  /** Draws one extra, fully-opaque meridian line in this color when set. */
  edgeAccentColor?: number;
  /** Longitude (degrees) of that meridian — tune so it falls where you want it to trace the visible silhouette. */
  edgeAccentLon?: number;
} = {}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activePinCode, setActivePinCode] = useState(GLOBE_PINS[0].code);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let cancelled = false;
    let currentActivePinCode = GLOBE_PINS[0].code;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 7.7);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Camera never moves, so its direction from the globe's center (origin)
    // can be computed once — used to skip hover checks against nodes
    // currently rotated onto the far side of the globe.
    const cameraDirNorm = camera.position.clone().normalize();

    const group = new THREE.Group();
    group.rotation.x = 0.34;
    // Centers the view on an Atlantic-ish longitude so the Americas, Europe,
    // and Africa are all in frame at once instead of mostly empty ocean.
    group.rotation.y = -2.27;
    scene.add(group);

    const disposables: Array<{ dispose: () => void }> = [];

    const coreGeometry = new THREE.SphereGeometry(GLOBE_RADIUS * 0.982, 48, 48);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: globeColor,
      transparent: true,
      opacity: 0.88,
    });
    group.add(new THREE.Mesh(coreGeometry, coreMaterial));
    disposables.push(coreGeometry, coreMaterial);

    // A faint lat/lon graticule so the node cloud reads as a globe rather
    // than particles floating in space.
    const graticuleMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.06,
    });
    disposables.push(graticuleMaterial);
    const GRATICULE_SEGMENTS = 64;
    for (const latDeg of [-60, -30, 0, 30, 60]) {
      const latRad = (latDeg * Math.PI) / 180;
      const ringRadius = Math.cos(latRad) * GLOBE_RADIUS;
      const y = Math.sin(latRad) * GLOBE_RADIUS;
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= GRATICULE_SEGMENTS; s++) {
        const a = (s / GRATICULE_SEGMENTS) * Math.PI * 2;
        pts.push(
          new THREE.Vector3(Math.cos(a) * ringRadius, y, Math.sin(a) * ringRadius),
        );
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      disposables.push(geo);
      group.add(new THREE.LineLoop(geo, graticuleMaterial));
    }
    for (let lonDeg = -150; lonDeg <= 180; lonDeg += 30) {
      const lonRad = (lonDeg * Math.PI) / 180;
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= GRATICULE_SEGMENTS; s++) {
        const a = (s / GRATICULE_SEGMENTS) * Math.PI * 2;
        pts.push(
          new THREE.Vector3(
            Math.cos(a) * Math.cos(lonRad) * GLOBE_RADIUS,
            Math.sin(a) * GLOBE_RADIUS,
            Math.cos(a) * Math.sin(lonRad) * GLOBE_RADIUS,
          ),
        );
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      disposables.push(geo);
      group.add(new THREE.LineLoop(geo, graticuleMaterial));
    }

    // One extra, fully-opaque meridian in an accent color — reads as a
    // highlighted line tracing the globe's visible edge, on top of the
    // faint graticule above.
    if (edgeAccentColor !== undefined) {
      const edgeMaterial = new THREE.LineBasicMaterial({
        color: edgeAccentColor,
        transparent: true,
        opacity: 0.9,
      });
      disposables.push(edgeMaterial);
      const lonRad = (edgeAccentLon * Math.PI) / 180;
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= GRATICULE_SEGMENTS; s++) {
        const a = (s / GRATICULE_SEGMENTS) * Math.PI * 2;
        pts.push(
          new THREE.Vector3(
            Math.cos(a) * Math.cos(lonRad) * GLOBE_RADIUS,
            Math.sin(a) * GLOBE_RADIUS,
            Math.cos(a) * Math.sin(lonRad) * GLOBE_RADIUS,
          ),
        );
      }
      const edgeGeo = new THREE.BufferGeometry().setFromPoints(pts);
      disposables.push(edgeGeo);
      group.add(new THREE.LineLoop(edgeGeo, edgeMaterial));
    }

    // Node/arc/pin state — declared empty here and populated below once the
    // real coastline data resolves (async: fetched + point-in-polygon tested
    // off the React render path). `tick()` reads these arrays by reference,
    // so the globe is already spinning and draggable before they fill in,
    // and dots/arcs/pins simply appear the moment the data is ready.
    //
    // Rendered as a single InstancedMesh rather than one Mesh per dot: at
    // real-continent density (tens of thousands of candidates) individual
    // meshes would mean one draw call per dot. Instancing keeps it to one
    // draw call total regardless of count, so density scales for free.
    const nodePositions: THREE.Vector3[] = [];
    const nodeNormals: THREE.Vector3[] = [];
    const nodeScale: number[] = []; // eased 1 (resting) -> 2.6 (hovered)
    const nodeBrightness: number[] = []; // eased dim (resting) -> 1 (hovered)
    const nodeLift: number[] = []; // eased 0 (resting) -> 1 (lifted) progress
    const nodeLiftMag: number[] = []; // how far this node floats outward when lifted
    const nodeLiftPhase: number[] = []; // per-node bob-wobble phase offset
    let nodeInstancedMesh: THREE.InstancedMesh | null = null;

    // DOM-overlaid location chips (flag + code) — positioned every frame by
    // projecting their fixed 3D point through the (rotating) group's world
    // matrix and the camera, same technique as the per-node hover projection
    // below. Plain elements, not React state, so updates stay off the React
    // render path at 60fps.
    const pinMarkers: {
      el: HTMLDivElement;
      localPosition: THREE.Vector3;
      code: string;
    }[] = [];

    type Arc = {
      curve: THREE.QuadraticBezierCurve3;
      line: THREE.Line;
      pulse: THREE.Mesh;
      progress: number;
      speed: number;
    };
    const arcs: Arc[] = [];

    function spawnArc(): Arc {
      const a = nodePositions[Math.floor(Math.random() * nodePositions.length)];
      let b = nodePositions[Math.floor(Math.random() * nodePositions.length)];
      for (
        let guard = 0;
        guard < 8 && b.distanceTo(a) < GLOBE_RADIUS * 0.9;
        guard++
      ) {
        b = nodePositions[Math.floor(Math.random() * nodePositions.length)];
      }
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const lift = 1 + 0.4 * (a.distanceTo(b) / (GLOBE_RADIUS * 2));
      mid.normalize().multiplyScalar(GLOBE_RADIUS * lift);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);

      const geometry = new THREE.BufferGeometry().setFromPoints(
        curve.getPoints(40),
      );
      const color = GLOBE_COLORS[Math.floor(Math.random() * GLOBE_COLORS.length)];
      const material = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.14,
      });
      const line = new THREE.Line(geometry, material);
      group.add(line);
      disposables.push(geometry, material);

      const pulseGeometry = new THREE.SphereGeometry(0.028, 8, 8);
      const pulseMaterial = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 1,
      });
      const pulse = new THREE.Mesh(pulseGeometry, pulseMaterial);
      group.add(pulse);
      disposables.push(pulseGeometry, pulseMaterial);

      return {
        curve,
        line,
        pulse,
        progress: Math.random(),
        speed: 0.18 + Math.random() * 0.22,
      };
    }

    // Drag-to-rotate; releasing carries the last swipe as momentum that
    // eases back down into a slow constant idle spin.
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let spinVelocity = GLOBE_IDLE_SPIN;
    let pitchVelocity = 0;

    // Hover: tracked in pixel space (relative to the mount) and matched
    // against each node's projected screen position every frame.
    const pointerPixel = { x: -9999, y: -9999 };
    let widthPx = 0;
    let heightPx = 0;

    function handlePointerDown(e: PointerEvent) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      mount!.setPointerCapture(e.pointerId);
      mount!.style.cursor = "grabbing";
    }
    function handlePointerMove(e: PointerEvent) {
      const rect = mount!.getBoundingClientRect();
      pointerPixel.x = e.clientX - rect.left;
      pointerPixel.y = e.clientY - rect.top;
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const rotY = dx * 0.008;
      const rotX = dy * 0.008;
      group.rotation.y += rotY;
      group.rotation.x = Math.max(-1.1, Math.min(1.1, group.rotation.x + rotX));
      spinVelocity = rotY * 50;
      pitchVelocity = rotX * 50;
    }
    function handlePointerUp(e: PointerEvent) {
      dragging = false;
      mount!.style.cursor = "grab";
      try {
        mount!.releasePointerCapture(e.pointerId);
      } catch {
        // pointer capture may already be released
      }
    }
    function handlePointerLeave() {
      pointerPixel.x = -9999;
      pointerPixel.y = -9999;
    }
    mount.addEventListener("pointerdown", handlePointerDown);
    mount.addEventListener("pointermove", handlePointerMove);
    mount.addEventListener("pointerup", handlePointerUp);
    mount.addEventListener("pointercancel", handlePointerUp);
    mount.addEventListener("pointerleave", handlePointerLeave);

    function resize() {
      if (!mount) return;
      const { clientWidth, clientHeight } = mount;
      if (clientWidth === 0 || clientHeight === 0) return;
      widthPx = clientWidth;
      heightPx = clientHeight;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
    }
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    let raf = 0;
    let prevTime = performance.now();
    const idleSpin = prefersReducedMotion ? 0 : GLOBE_IDLE_SPIN;
    // Reused every frame instead of allocated fresh — with thousands of
    // instances updated per tick, a new Object3D/Color per node per frame
    // would otherwise be constant, avoidable GC pressure.
    const tickDummy = new THREE.Object3D();
    const tickColor = new THREE.Color();
    const tickWorldPos = new THREE.Vector3();
    const tickProjected = new THREE.Vector3();

    function tick(now: number) {
      const dt = Math.min((now - prevTime) / 1000, 0.1);
      prevTime = now;

      if (!dragging) {
        group.rotation.y += spinVelocity * dt;
        group.rotation.x = Math.max(
          -1.1,
          Math.min(1.1, group.rotation.x + pitchVelocity * dt),
        );
        spinVelocity += (idleSpin - spinVelocity) * Math.min(1, dt * 1.2);
        pitchVelocity += (0 - pitchVelocity) * Math.min(1, dt * 2.5);
      }

      // Hover: project every node into screen space and pick whichever one
      // sits closest to the pointer, within a small pixel radius. Uses each
      // node's resting position (not its currently-lifted position) — close
      // enough for hit-testing and avoids needing a per-instance readback.
      group.updateMatrixWorld(true);
      let nearestNodeIndex = -1;
      let nearestDist = GLOBE_HOVER_PIXEL_RADIUS;
      for (let i = 0; i < nodePositions.length; i++) {
        tickWorldPos.copy(nodePositions[i]).applyMatrix4(group.matrixWorld);
        if (tickWorldPos.dot(cameraDirNorm) < 0.05) continue; // rotated onto the far side, not visible
        tickProjected.copy(tickWorldPos).project(camera);
        const screenX = (tickProjected.x * 0.5 + 0.5) * widthPx;
        const screenY = (-tickProjected.y * 0.5 + 0.5) * heightPx;
        const dx = screenX - pointerPixel.x;
        const dy = screenY - pointerPixel.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < nearestDist) {
          nearestDist = dist;
          nearestNodeIndex = i;
        }
      }

      // Slide the flag chips to wherever their pin has rotated to, and hide
      // them once they swing onto the far side of the globe. Also track
      // whichever pin is most face-on (highest dot product with the camera
      // direction) to drive the floating project-data card — it swaps to
      // whatever country is currently front-and-center as the globe turns.
      let mostFacingPin: string | null = null;
      let mostFacingDot = 0.5; // require reasonably centered, not just barely visible
      for (const pin of pinMarkers) {
        tickWorldPos.copy(pin.localPosition).applyMatrix4(group.matrixWorld);
        const facing = tickWorldPos.dot(cameraDirNorm);
        if (facing < 0.15) {
          pin.el.style.opacity = "0";
          continue;
        }
        tickProjected.copy(tickWorldPos).project(camera);
        const screenX = (tickProjected.x * 0.5 + 0.5) * widthPx;
        const screenY = (-tickProjected.y * 0.5 + 0.5) * heightPx;
        pin.el.style.opacity = "1";
        pin.el.style.transform = `translate(${screenX}px, ${screenY}px) translate(-50%, -50%)`;

        if (facing > mostFacingDot) {
          mostFacingDot = facing;
          mostFacingPin = pin.code;
        }
      }
      if (mostFacingPin && mostFacingPin !== currentActivePinCode) {
        currentActivePinCode = mostFacingPin;
        setActivePinCode(mostFacingPin);
      }

      const lerpAmount = Math.min(1, dt * 10);
      // Press-and-hold: every node drifts outward off the sphere surface
      // like loose particles, each at its own distance and with a gentle
      // bob while held, then eases back down to the globe on release.
      const liftTarget = dragging ? 1 : 0;
      const liftLerp = Math.min(1, dt * (dragging ? 3.5 : 2.2));
      if (nodeInstancedMesh) {
        for (let i = 0; i < nodePositions.length; i++) {
          const isHovered = i === nearestNodeIndex;
          const targetScale = isHovered ? 2.6 : 1;
          nodeScale[i] += (targetScale - nodeScale[i]) * lerpAmount;
          const targetBrightness = isHovered ? 1 : 0.55;
          nodeBrightness[i] += (targetBrightness - nodeBrightness[i]) * lerpAmount;

          nodeLift[i] += (liftTarget - nodeLift[i]) * liftLerp;
          const lift = nodeLift[i];
          const base = nodePositions[i];
          if (lift > 0.001) {
            const bob = Math.sin(now * 0.0022 + nodeLiftPhase[i]) * 0.05 * lift;
            const dist = (nodeLiftMag[i] + bob) * lift;
            const normal = nodeNormals[i];
            tickDummy.position.set(
              base.x + normal.x * dist,
              base.y + normal.y * dist,
              base.z + normal.z * dist,
            );
          } else {
            tickDummy.position.copy(base);
          }
          tickDummy.scale.setScalar(nodeScale[i]);
          tickDummy.updateMatrix();
          nodeInstancedMesh.setMatrixAt(i, tickDummy.matrix);
          tickColor.setScalar(nodeBrightness[i]);
          nodeInstancedMesh.setColorAt(i, tickColor);
        }
        nodeInstancedMesh.instanceMatrix.needsUpdate = true;
        if (nodeInstancedMesh.instanceColor) {
          nodeInstancedMesh.instanceColor.needsUpdate = true;
        }
      }

      if (!prefersReducedMotion) {
        for (const arc of arcs) {
          arc.progress += arc.speed * dt;
          if (arc.progress >= 1) {
            const next = spawnArc();
            group.remove(arc.line, arc.pulse);
            arc.line.geometry.dispose();
            (arc.line.material as THREE.Material).dispose();
            arc.pulse.geometry.dispose();
            (arc.pulse.material as THREE.Material).dispose();
            arc.curve = next.curve;
            arc.line = next.line;
            arc.pulse = next.pulse;
            arc.speed = next.speed;
            arc.progress = 0;
          }
          const point = arc.curve.getPoint(Math.min(arc.progress, 1));
          arc.pulse.position.copy(point);
          const fade = Math.sin(Math.min(arc.progress, 1) * Math.PI);
          (arc.pulse.material as THREE.MeshBasicMaterial).opacity = fade;
          (arc.line.material as THREE.LineBasicMaterial).opacity =
            0.08 + fade * 0.22;
        }
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    // Populate the dot continents, arcs, and location pins once the real
    // coastline data has loaded and been point-in-polygon tested (cached
    // module-wide after the first call, so later mounts resolve instantly).
    getGlobeLandPoints().then((landPoints) => {
      if (cancelled) return;

      for (const { lat, lon } of landPoints) {
        const p = latLonToVector3(lat, lon, GLOBE_RADIUS);
        nodePositions.push(p);
        nodeNormals.push(p.clone().divideScalar(GLOBE_RADIUS));
        nodeScale.push(1);
        nodeBrightness.push(0.55);
        nodeLift.push(0);
        nodeLiftMag.push(0.16 + Math.random() * 0.36);
        nodeLiftPhase.push(Math.random() * Math.PI * 2);
      }

      const nodeGeometry = new THREE.SphereGeometry(0.011, 6, 6);
      const nodeMaterial = new THREE.MeshBasicMaterial({
        color: nodeColor,
        transparent: true,
        opacity: 0.85,
      });
      const instancedMesh = new THREE.InstancedMesh(
        nodeGeometry,
        nodeMaterial,
        nodePositions.length,
      );
      instancedMesh.instanceColor = new THREE.InstancedBufferAttribute(
        new Float32Array(nodePositions.length * 3),
        3,
      );
      const dummy = new THREE.Object3D();
      const restColor = new THREE.Color().setScalar(0.55);
      for (let i = 0; i < nodePositions.length; i++) {
        dummy.position.copy(nodePositions[i]);
        dummy.updateMatrix();
        instancedMesh.setMatrixAt(i, dummy.matrix);
        instancedMesh.setColorAt(i, restColor);
      }
      instancedMesh.instanceMatrix.needsUpdate = true;
      group.add(instancedMesh);
      disposables.push(nodeGeometry, nodeMaterial);
      nodeInstancedMesh = instancedMesh;

      for (const pin of GLOBE_PINS) {
        const localPosition = latLonToVector3(pin.lat, pin.lon, GLOBE_RADIUS);
        const el = document.createElement("div");
        el.className =
          "pointer-events-none absolute left-0 top-0 flex items-center gap-1 rounded-full border border-black/10 bg-white px-2 py-0.5 text-[10px] font-semibold text-[#0A0E27] shadow-[0_2px_6px_rgba(0,0,0,0.35)]";
        el.style.transform = "translate(-9999px, -9999px)";
        el.style.opacity = "0";
        el.innerHTML = `<img src="${pin.flagSrc}" alt="" class="h-3 w-4 rounded-[2px] object-cover" /><span>${pin.code}</span>`;
        mount.appendChild(el);
        pinMarkers.push({ el, localPosition, code: pin.code });
      }

      for (let i = 0; i < GLOBE_ARC_COUNT; i++) arcs.push(spawnArc());
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      mount.removeEventListener("pointerdown", handlePointerDown);
      mount.removeEventListener("pointermove", handlePointerMove);
      mount.removeEventListener("pointerup", handlePointerUp);
      mount.removeEventListener("pointercancel", handlePointerUp);
      mount.removeEventListener("pointerleave", handlePointerLeave);
      arcs.forEach((arc) => {
        arc.line.geometry.dispose();
        (arc.line.material as THREE.Material).dispose();
        arc.pulse.geometry.dispose();
        (arc.pulse.material as THREE.Material).dispose();
      });
      disposables.forEach((d) => d.dispose());
      pinMarkers.forEach((pin) => pin.el.remove());
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [nodeColor, globeColor, edgeAccentColor, edgeAccentLon]);

  return (
    <div className="relative min-h-[420px] lg:-mr-8 lg:min-h-[720px]">
      <div
        ref={mountRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        style={{ touchAction: "none", cursor: "grab" }}
      />
      {showDataCard && <GlobeDataCard code={activePinCode} />}
    </div>
  );
}

function GlobeDataCard({ code }: { code: string }) {
  const pin = GLOBE_PINS.find((p) => p.code === code) ?? GLOBE_PINS[0];

  return (
    <div className="pointer-events-none absolute top-6 right-4 w-60 sm:top-10 sm:right-8 lg:top-14 lg:right-10">
      <div
        key={pin.code}
        className="animate-in fade-in rounded-lg bg-white p-5 text-[#0A0E27] shadow-2xl duration-500"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F47920]/10">
            <img
              src={pin.flagSrc}
              alt=""
              className="h-4 w-5 rounded-[2px] object-cover"
            />
          </span>
          <div>
            <p className="text-sm font-semibold">{pin.country}</p>
            <p className="text-xs text-[#0A0E27]/50">Deployment snapshot</p>
          </div>
        </div>
        <div className="mt-4 space-y-2.5 border-t border-[#0A0E27]/10 pt-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-[#0A0E27]/50">Deployments</span>
            <span className="font-semibold">{pin.deployments}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#0A0E27]/50">Active users</span>
            <span className="font-semibold">{pin.users}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const SCALE_STATS = [
  { value: "500m+", label: "API requests per day", color: "#F47920" },
  { value: "10k+", label: "API requests per second", color: "#1A6FC4" },
  { value: "150k+", label: "transactions per minute", color: "#1A7A4A" },
];

export function DevelopersSection() {
  return (
    <div className="w-full bg-[#0A0E27] text-white">
      <div className="mx-auto max-w-[88rem]  px-6 py-24 sm:py-32 lg:px-8">
        {/* Scale with confidence */}
        <section>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
            <div>
              <p className="max-w-lg text-xl sm:text-2xl">
                <span className="font-semibold text-white">
                  Scale with confidence.{" "}
                </span>
                <span className="text-white/60">
                  Handle thousands of transactions per second with consistent
                  speed and reliability, even during peak traffic periods.
                </span>
              </p>

              <div className="mt-10 grid grid-cols-3 gap-6 lg:grid-cols-1 lg:gap-8">
                {SCALE_STATS.map((stat) => (
                  <div key={stat.label}>
                    <p
                      className="text-4xl font-semibold sm:text-5xl"
                      style={{ color: stat.color }}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-white/60">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <TransactionGlobe />
          </div>
        </section>
      </div>
    </div>
  );
}
