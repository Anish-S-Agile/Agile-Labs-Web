import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../client/utils";

/**
 * Shared bordered container so the vertical rule lines line up and read as
 * one continuous pair running down the page, section after section, instead
 * of each section drawing its own (potentially misaligned) lines.
 */
export function SectionFrame({
  children,
  first = false,
  className,
  contentClassName,
  id,
  background,
  tone = "light",
  reveal = true,
}: {
  children: ReactNode;
  first?: boolean;
  className?: string;
  contentClassName?: string;
  id?: string;
  /** Optional full-bleed layer painted behind the content (e.g. a hero
   * background video) — sits at `-z-20`, below the dotted alignment grid's
   * `-z-10`, so the guides still read on top of it. */
  background?: ReactNode;
  /** "dark" flips the design tokens for everything inside (navy panel). */
  tone?: "light" | "dark";
  /** Fade/slide the section content in once as it scrolls into view. */
  reveal?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const animate = reveal && !first && !reduceMotion;
  return (
    <div
      id={id}
      className={cn(
        "relative isolate w-full overflow-hidden scroll-mt-20",
        tone === "dark" && "dark bg-[#0A0E27] bg-[radial-gradient(60%_50%_at_85%_0%,rgba(244,121,32,0.10),transparent_70%),radial-gradient(50%_40%_at_0%_100%,rgba(26,111,196,0.10),transparent_70%)] text-white",
        className,
      )}
    >
      <motion.div
        initial={animate ? { opacity: 0, y: 32 } : false}
        whileInView={animate ? { opacity: 1, y: 0 } : undefined}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "relative mx-auto max-w-[88rem] px-6 py-24 sm:py-32 lg:px-8",
          contentClassName,
        )}
      >
        {background && (
          <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
            {background}
          </div>
        )}
        {children}
      </motion.div>
    </div>
  );
}
