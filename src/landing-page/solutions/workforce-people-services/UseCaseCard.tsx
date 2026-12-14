import { Image as ImageIcon } from "lucide-react";
import type { ReactNode } from "react";
import { PillArrow, SmartAnchor } from "../../components/Buttons";
import { resolveLink } from "../../utils/linkTargets";

/**
 * Simplified stand-in for the reference's ProductFeatureCard: Stripe's own
 * graphic there is an interactive checkout-form mockup (card fields, Visa/
 * Mastercard/Amex logos, Klarna, Revolut Pay) specific to Stripe's actual
 * products — not reproducible for Axpert without fabricating payment
 * functionality Axpert doesn't have, and without reusing other companies'
 * trademarks. The graphic slot stays an honest "Image pending" placeholder,
 * same convention as SplitDetailSection's image slot.
 *
 * The ambient two-blob gradient glow behind the placeholder *is* carried
 * over, reimplemented with our own keyframes (Main.css's card-glow-drift)
 * and Axpert's own colour pairs rather than Stripe's actual gradient
 * values — it's a generic decorative effect, not tied to Stripe's product
 * branding, so there's real value in keeping the page feel as lively.
 *
 * The hover interaction's exact numeric parameters are carried over from
 * ProductFeatureCard's real CSS (extracted from the mirror, not copied
 * verbatim): body content shifts translateY(-42px), the CTA reveals via
 * translateY(-32px)+opacity, the graphic parallaxes translateY(30px), all
 * at 300ms cubic-bezier(0.33,1,0.68,1) — reimplemented as our own
 * group-hover Tailwind classes, not Stripe's literal CSS text.
 */
export function UseCaseCard({
  icon,
  title,
  body,
  linkLabel,
  accentColors,
  imageSrc,
}: {
  icon: ReactNode;
  title: string;
  body: string;
  linkLabel: string;
  accentColors: [string, string];
  imageSrc?: string;
}) {
  const [primary, secondary] = accentColors;
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-[0px_18px_36px_-18px_rgba(0,0,0,0.1),0px_30px_45px_-30px_rgba(50,50,93,0.25)]">
      <div className="relative mx-1 mt-1 aspect-[3/2] overflow-hidden rounded">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#F6F9FC] transition-transform duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:translate-y-[30px]">
          {imageSrc ? (
            <img src={imageSrc} alt="" className="h-full w-full object-cover object-top" />
          ) : (
            <>
              <div
                aria-hidden="true"
                className="card-glow-drift absolute -top-1/4 -left-1/4 h-3/4 w-3/4 rounded-full opacity-50 blur-2xl"
                style={{ background: `radial-gradient(circle, ${primary}, transparent 70%)` }}
              />
              <div
                aria-hidden="true"
                className="card-glow-drift-reverse absolute -right-1/4 -bottom-1/4 h-3/4 w-3/4 rounded-full opacity-50 blur-2xl"
                style={{ background: `radial-gradient(circle, ${secondary}, transparent 70%)` }}
              />
              <div className="relative flex flex-col items-center gap-2">
                <ImageIcon size={28} strokeWidth={1.5} className="text-[#0A0E27]/30" />
                <p className="text-xs font-medium text-[#0A0E27]/40">Image pending</p>
              </div>
            </>
          )}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-[#BEC9DC]/40 opacity-30 transition-transform duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:-translate-y-[42px]" />
      </div>
      <div className="relative flex-1 overflow-hidden p-6 pb-12 sm:p-8 sm:pb-14">
        <div className="transition-transform duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:-translate-y-[42px]">
          {icon}
          <h3 className="mt-3 text-lg font-bold tracking-tight text-[#0A0E27]">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-[#425466]">{body}</p>
        </div>
        {resolveLink("#", title, linkLabel) && (
        <SmartAnchor
          href={resolveLink("#", title, linkLabel)!}
          className="absolute right-6 bottom-6 left-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#F47920] opacity-0 transition-all duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:-translate-y-8 group-hover:opacity-100 hover:text-[#C85C0A] sm:right-8 sm:bottom-8 sm:left-8"
        >
          {linkLabel}
          <PillArrow />
        </SmartAnchor>
        )}
      </div>
    </div>
  );
}
