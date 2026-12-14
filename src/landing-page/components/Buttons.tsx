import type { ReactNode } from "react";
import { Link } from "react-router";
import { resolveLink, textOf } from "../utils/linkTargets";

/** Internal paths use client-side routing; everything else is a plain anchor. */
export function SmartAnchor({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

const ARROW = (
  <svg
    width="10"
    height="10"
    viewBox="0 0 10 10"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="transition-transform duration-200 group-hover:translate-x-1"
  >
    <path d="M0.5 5.5h7" />
    <path d="M1.5 1.5l4 4-4 4" />
  </svg>
);

/** The shared pill-button visual style, for callers that must render their own element (e.g. to avoid nesting anchors). */
export function pillButtonClassName(
  variant: "primary" | "secondary" | "dark" = "primary",
  className = "",
) {
  const base =
    "group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border px-6 py-2.5 text-sm font-semibold tracking-tight transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F47920]/30 before:pointer-events-none before:absolute before:inset-y-0 before:-left-full before:-z-10 before:w-1/2 before:-skew-x-12 before:bg-white/30 before:transition-transform before:duration-700 hover:before:translate-x-[400%]";
  const styles =
    variant === "primary"
      ? "border-[#F47920] bg-gradient-to-br from-[#F47920] to-[#FF9A4D] text-white shadow-[0_10px_24px_-10px_rgba(244,121,32,0.9)] hover:shadow-[0_16px_32px_-10px_rgba(244,121,32,0.95)]"
      : variant === "dark"
        ? "border-[#0A0E27] bg-gradient-to-br from-[#0A0E27] to-[#141B45] text-white shadow-[0_10px_24px_-12px_rgba(10,14,39,0.9)] hover:shadow-[0_16px_32px_-12px_rgba(10,14,39,0.95)]"
        : "border-current/25 bg-white/5 text-foreground backdrop-blur-sm hover:border-[#F47920] hover:bg-[#F47920]/10 hover:text-[#F47920]";
  return `${base} ${styles} ${className}`;
}

export function PillArrow() {
  return ARROW;
}

export function PillButton({
  href,
  children,
  onClick,
  variant = "primary",
  className = "",
}: {
  href?: string;
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "dark";
  className?: string;
}) {
  const combined = pillButtonClassName(variant, className);

  if (href) {
    const target = resolveLink(href, textOf(children));
    if (!target) return null;
    return (
      <SmartAnchor href={target} className={combined}>
        {children}
        {ARROW}
      </SmartAnchor>
    );
  }
  return (
    <button type="button" onClick={onClick} className={combined}>
      {children}
      {ARROW}
    </button>
  );
}

export function CalloutLink({
  href,
  children,
  hint,
}: {
  href: string;
  children: ReactNode;
  /** Extra wording (e.g. the card title) used to pick the right page when href is "#". */
  hint?: string;
}) {
  const target = resolveLink(href, hint, textOf(children));
  if (!target) return null;
  return (
    <SmartAnchor
      href={target}
      className="group inline-flex items-center gap-1 text-sm font-medium text-[#F47920] transition-colors duration-300 hover:text-[#C85C0A]"
    >
      {children}
      {ARROW}
    </SmartAnchor>
  );
}
