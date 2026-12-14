import { BookOpen } from "lucide-react";
import { Link as WaspRouterLink, routes } from "wasp/client/router";
import { PillArrow, pillButtonClassName } from "../../components/Buttons";
import { ContactSalesModal } from "../../components/ContactSalesModal";
import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";

/**
 * The reference's final section is a 3:1 ColumnLayout MediaCallout: the CTA
 * copy sits in the wide (3-unit) column, and a small pinned "GuideGraphic"
 * resource card sits in the narrow (1-unit) column, visible only at
 * >=900px (`MediaCallout__graphic{display:none}` below that). Stripe's own
 * GuideGraphic art (a specific illustrated book/document motif) isn't
 * reproduced — instead this is an original two-layer stacked-card graphic
 * in Axpert's own colours, linking to the real developer guide rather than
 * fabricated guide content.
 */
export function WorkforceCta() {
  return (
    <SectionFrame contentClassName="relative py-16 sm:py-20">
      <ScrollReveal className="max-w-2xl min-[900px]:max-w-[calc(100%-260px)]">
        <h2 className="text-2xl font-semibold text-[#0A0E27] sm:text-3xl">Ready to learn more?</h2>
        <p className="mt-3 text-base leading-7 text-[#0A0E27]/70">
          See how Axpert can help you accelerate workforce operations, reduce administrative
          overhead, and scale with confidence.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ContactSalesModal className={pillButtonClassName("primary")}>
            Contact sales
            <PillArrow />
          </ContactSalesModal>
          <WaspRouterLink
            to={routes.DeveloperGuideRoute.to}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0E27] transition-colors duration-300 hover:text-[#F47920]"
          >
            Learn more
            <PillArrow />
          </WaspRouterLink>
        </div>
      </ScrollReveal>

      <ScrollReveal
        delayMs={150}
        className="pointer-events-none absolute top-1/2 right-0 hidden -translate-y-1/2 min-[900px]:block"
      >
        <WaspRouterLink to={routes.DeveloperGuideRoute.to} className="group relative block">
          <div className="absolute -top-3 -left-3 h-[220px] w-[190px] rounded-md bg-white shadow-[0px_20px_40px_-16px_rgba(10,14,39,0.18)] transition-transform duration-300 ease-[cubic-bezier(0.7,0,0,1)] group-hover:-translate-x-2 group-hover:-translate-y-1" />
          <div className="pointer-events-auto relative flex h-[220px] w-[190px] flex-col justify-between rounded-md bg-[#0A0E27] p-5 text-white shadow-[0px_20px_40px_-16px_rgba(10,14,39,0.28)] transition-transform duration-300 ease-[cubic-bezier(0.7,0,0,1)] group-hover:-translate-y-2">
            <BookOpen size={22} className="text-[#F47920]" />
            <div>
              <p className="text-xs font-medium text-white/60">Guide</p>
              <p className="mt-1 text-base font-bold">Is your workforce data holding you back?</p>
            </div>
          </div>
        </WaspRouterLink>
      </ScrollReveal>
    </SectionFrame>
  );
}
