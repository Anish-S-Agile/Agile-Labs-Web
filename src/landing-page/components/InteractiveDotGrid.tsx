import { useEffect, useRef } from "react";

/**
 * A live, hoverable dot field: dots are individually pushed away from the
 * cursor (with spring-back), the same interaction language as the three.js
 * hover-lift used elsewhere on this page, done here with a lightweight 2D
 * canvas instead of a second WebGL scene.
 */
export function InteractiveDotGrid({
  containerRef,
  dotColor = "rgba(255,255,255,0.22)",
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  dotColor?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const SPACING = 20;
    const DOT_RADIUS = 1.1;
    const REPEL_RADIUS = 75;
    const MAX_PUSH = 15;
    const SPRING = 0.16;

    let dots: { ox: number; oy: number; x: number; y: number }[] = [];
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    let raf = 0;

    function buildGrid() {
      const rect = container!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = SPACING / 2; y < height; y += SPACING) {
        for (let x = SPACING / 2; x < width; x += SPACING) {
          dots.push({ ox: x, oy: y, x, y });
        }
      }
    }
    buildGrid();

    function handleMove(e: PointerEvent) {
      const rect = container!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }
    function handleLeave() {
      mouse.x = -9999;
      mouse.y = -9999;
    }
    container.addEventListener("pointermove", handleMove);
    container.addEventListener("pointerleave", handleLeave);

    function tick() {
      ctx!.clearRect(0, 0, width, height);
      ctx!.fillStyle = dotColor;
      for (const d of dots) {
        const dx = d.ox - mouse.x;
        const dy = d.oy - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        let targetX = d.ox;
        let targetY = d.oy;
        if (dist < REPEL_RADIUS) {
          const falloff = 1 - dist / REPEL_RADIUS;
          const push = falloff * falloff * MAX_PUSH;
          const angle = Math.atan2(dy, dx);
          targetX = d.ox + Math.cos(angle) * push;
          targetY = d.oy + Math.sin(angle) * push;
        }
        d.x += (targetX - d.x) * SPRING;
        d.y += (targetY - d.y) * SPRING;
        ctx!.beginPath();
        ctx!.arc(d.x, d.y, DOT_RADIUS, 0, Math.PI * 2);
        ctx!.fill();
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    const resizeObserver = new ResizeObserver(buildGrid);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(raf);
      container.removeEventListener("pointermove", handleMove);
      container.removeEventListener("pointerleave", handleLeave);
      resizeObserver.disconnect();
    };
  }, [containerRef, dotColor]);

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 z-0" />
  );
}
