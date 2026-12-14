// Animated backdrop for the main hero — two concentric rings with a flowing
// dash pattern, a scattering of twinkling particles, and a soft center glow.
// Same concept as a common "product platform" hero background (orbiting
// rings + particles), rebuilt with our own orange/navy brand colors rather
// than copying anyone else's exact palette. Rings are SVG with an animated
// stroke-dashoffset (same "marching dash" technique used elsewhere in this
// codebase for connector lines) rather than a rotated CSS border, since a
// dashed CSS border doesn't space evenly around a circle and a slow rotation
// of it reads as static.

const PARTICLES: { top: string; left: string; size: number; color: string; delayMs: number; square?: boolean }[] = [
  { top: "8%", left: "18%", size: 6, color: "#F47920", delayMs: 0 },
  { top: "14%", left: "78%", size: 5, color: "#1A6FC4", delayMs: 600, square: true },
  { top: "28%", left: "6%", size: 4, color: "#0A0E27", delayMs: 1200 },
  { top: "22%", left: "92%", size: 6, color: "#F47920", delayMs: 300, square: true },
  { top: "48%", left: "3%", size: 5, color: "#1A6FC4", delayMs: 1800 },
  { top: "52%", left: "96%", size: 4, color: "#0A0E27", delayMs: 900 },
  { top: "72%", left: "10%", size: 6, color: "#F47920", delayMs: 1500, square: true },
  { top: "78%", left: "82%", size: 5, color: "#1A6FC4", delayMs: 2100 },
  { top: "88%", left: "30%", size: 4, color: "#0A0E27", delayMs: 450 },
  { top: "90%", left: "65%", size: 6, color: "#F47920", delayMs: 1050 },
  { top: "6%", left: "48%", size: 4, color: "#1A6FC4", delayMs: 2400, square: true },
  { top: "94%", left: "48%", size: 5, color: "#0A0E27", delayMs: 750 },
];

function OrbitRing({
  size,
  color,
  dasharray,
  className,
}: {
  size: number;
  color: string;
  dasharray: string;
  className: string;
}) {
  const r = size / 2 - 2;
  return (
    <svg
      className={`absolute ${className}`}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeDasharray={dasharray}
      />
    </svg>
  );
}

export function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {/* Soft center glow */}
      <div
        className="hero-orbit-glow absolute h-[26rem] w-[26rem] rounded-full opacity-60 blur-3xl sm:h-[34rem] sm:w-[34rem]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(244,121,32,0.25), rgba(26,111,196,0.12) 60%, transparent 100%)",
        }}
      />

      {/* Outer ring, dashes flowing one way */}
      <OrbitRing
        size={560}
        color="#F47920"
        dasharray="3 18"
        className="hero-orbit-ring hidden opacity-40 sm:block"
      />
      <OrbitRing
        size={420}
        color="#F47920"
        dasharray="2.5 16"
        className="hero-orbit-ring opacity-40 sm:hidden"
      />

      {/* Inner ring, dashes flowing the other way */}
      <OrbitRing
        size={390}
        color="#1A6FC4"
        dasharray="2 14"
        className="hero-orbit-ring-reverse hidden opacity-30 sm:block"
      />
      <OrbitRing
        size={290}
        color="#1A6FC4"
        dasharray="1.5 12"
        className="hero-orbit-ring-reverse opacity-30 sm:hidden"
      />

      {/* Scattered twinkling particles */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="hero-orbit-particle absolute"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.square ? "2px" : "9999px",
            transform: p.square ? "rotate(45deg)" : undefined,
            animationDelay: `${p.delayMs}ms`,
          }}
        />
      ))}
    </div>
  );
}
