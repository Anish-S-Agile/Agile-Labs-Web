import { Image as ImageIcon } from "lucide-react";
import { ScrollImageReveal } from "../../../client/components/ui/scroll-image-reveal";
import type { ReactNode } from "react";
import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";

export type SplitDetailItem = {
  icon: ReactNode;
  title: string;
  body: string;
};

/**
 * The reference page's "For businesses" / "For developers" pattern: intro
 * copy, then a 2-col row where the left column stacks 2-3 icon+title+body
 * items (no per-item CTA — the reference has none here, unlike
 * EnterpriseDetailGridSection's side-by-side grid) and the right column is
 * one large illustration. `imageSrc` left unset renders an honest "pending"
 * placeholder instead of a fabricated image.
 */
export function SplitDetailSection({
  id,
  eyebrow,
  title,
  description,
  items,
  imageSrc,
  imageAlt,
  imageSlot,
  imageAspectClass = "aspect-[4/5]",
  theme = "light",
  variant = "split",
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  items: SplitDetailItem[];
  imageSrc?: string;
  imageAlt?: string;
  /** Custom content for the image slot (e.g. a mock UI), takes priority over imageSrc. */
  imageSlot?: ReactNode;
  /** Tailwind aspect-ratio class for the image/placeholder slot. Defaults to
   * a tall 4:5 box; pass something shorter (e.g. "aspect-[4/3]") for content
   * that doesn't need as much height. */
  imageAspectClass?: string;
  theme?: "light" | "dark";
  /** "split" (default): items stacked left, image/placeholder right — matches
   * "For businesses"/"For developers". "grid": items side-by-side, no image
   * column at all — matches "For agents", which has no illustration. */
  variant?: "split" | "grid";
}) {
  const isDark = theme === "dark";

  const itemsBlock = (
    <div
      className={
        variant === "grid"
          ? "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          : "flex flex-col gap-5"
      }
    >
      {items.map((item, i) => (
        <ScrollReveal key={item.title} delayMs={i * 110} className="h-full">
          <div className="group border-border bg-card/60 dark:bg-white/[0.05] relative h-full overflow-hidden rounded-2xl border p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47920]/50 hover:shadow-[0_24px_50px_-24px_rgba(244,121,32,0.45)]">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F47920] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white shadow-md ring-1 ring-black/5 transition-transform duration-500 group-hover:scale-110 [&_svg]:h-9 [&_svg]:w-9">
              {item.icon}
            </div>
            <h3 className="text-foreground mt-5 border-l-2 border-[#F47920] pl-3 text-lg font-bold tracking-tight">
              {item.title}
            </h3>
            <p className="text-muted-foreground mt-2 pl-3 text-sm leading-6">{item.body}</p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );

  return (
    <SectionFrame id={id} tone={isDark ? "dark" : "light"} contentClassName="py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">{eyebrow}</p>
        <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <p className="text-muted-foreground mt-4 text-base leading-7 sm:text-lg">{description}</p>
      </div>

      {variant === "grid" ? (
        <div className="mt-14">{itemsBlock}</div>
      ) : (
      <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:items-center">
        {itemsBlock}

        {imageSlot ? (
          <div
            className={`${imageAspectClass} overflow-hidden rounded-lg ${isDark ? "bg-black/20" : "bg-[#F6F9FC]"}`}
          >
            {imageSlot}
          </div>
        ) : imageSrc ? (
          <ScrollImageReveal
            src={imageSrc}
            alt={imageAlt ?? ""}
            direction="left"
            className={`${imageAspectClass} rounded-2xl shadow-2xl ring-1 ring-white/10`}
          />
        ) : (
          <div
            className={`flex ${imageAspectClass} flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed ${
              isDark ? "border-white/20 text-white/40" : "border-[#0A0E27]/20 text-[#0A0E27]/40"
            }`}
          >
            <ImageIcon size={32} strokeWidth={1.5} />
            <p className="text-sm font-medium">Image pending</p>
          </div>
        )}
      </div>
      )}
    </SectionFrame>
  );
}
