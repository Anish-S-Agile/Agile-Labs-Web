import { Check, Zap } from "lucide-react";
import { CalloutLink } from "../components/Buttons";
import { handleGradientBorderMouseMove } from "../components/GradientBorderCard";
import { SectionFrame } from "../components/SectionFrame";

/**
 * Same promo-card pattern as "Ship faster with Axpert" (same dimensions,
 * same mouse-follow gradient interaction) — but with a distinct dual-tone
 * (blue → green) gradient so the two cards read as different moments
 * rather than duplicates, and content about Axpert's real Quickstart
 * offering (reusing copy in the same spirit as the former
 * BusinessSizesSection.tsx PROGRAM_CARDS) instead of Stripe's Atlas
 * company-incorporation product, which Axpert has no equivalent of.
 */

const TEMPLATES = [
  { name: "CRM", detail: "Best for sales and support teams" },
  { name: "Inventory Tracker", detail: "Best for retail and distribution" },
  { name: "Approval Portal", detail: "Best for internal operations" },
];

export function QuickstartSection() {
  return (
    <SectionFrame className="bg-[#F6F9FC]">
      <div
        onMouseMove={handleGradientBorderMouseMove}
        className="group relative overflow-hidden rounded-xl border border-[#E7ECF1] bg-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 80%) var(--my, 50%), rgba(26,111,196,0.22), rgba(26,122,74,0.22) 45%, transparent 70%)",
          }}
        />
        <div className="relative grid h-full sm:min-h-[22rem] sm:grid-cols-2">
          <div className="flex flex-col justify-center p-8 sm:p-10">
            <span className="inline-flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#FDBA74] via-[#F47920] to-[#C2410C] text-white shadow-[0_2px_6px_rgba(244,121,32,0.45)]">
                <Zap className="h-3.5 w-3.5" fill="currentColor" strokeWidth={1.5} />
              </span>
              <span className="text-sm font-semibold text-[#0A0E27]">
                Axpert Quickstart
              </span>
            </span>
            <h3 className="mt-5 text-2xl font-bold text-[#0A0E27] sm:text-3xl">
              Just getting started?
            </h3>
            <p className="mt-3 max-w-md text-base leading-6 text-[#0A0E27]/70">
              Get a production-ready application scaffold and go live in
              days, not months.
            </p>
            <div className="mt-4">
              <CalloutLink href="#">Start your project</CalloutLink>
            </div>
          </div>

          <div className="relative flex items-end p-8 pb-0 sm:p-10 sm:pb-0">
            <div className="relative w-full max-w-sm origin-bottom rounded-none border border-[#E7ECF1] bg-white p-5 shadow-[0px_8px_16px_-8px_rgba(0,0,0,0.1),0px_13px_27px_-12px_rgba(50,50,93,0.25)] transition-all duration-300 hover:scale-[1.03] hover:shadow-none">
              <p className="text-sm font-semibold text-[#0A0E27]">
                Choose a starter template
              </p>
              <p className="mt-1 text-xs text-[#0A0E27]/60">
                Your app will be scaffolded and ready to customise.
              </p>
              <div className="mt-4 space-y-2.5">
                {TEMPLATES.map((template) => (
                  <div
                    key={template.name}
                    className="flex items-center gap-3 rounded-lg border border-[#E7ECF1] px-4 py-2.5"
                  >
                    <span className="h-4 w-4 shrink-0 rounded-full border-2 border-[#CBD6E0]" />
                    <div>
                      <p className="text-sm font-semibold text-[#0A0E27]">
                        {template.name}
                      </p>
                      <p className="text-xs text-[#0A0E27]/50">
                        {template.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="absolute -top-5 -right-6 flex w-44 -translate-y-1/2 flex-col items-center gap-2 rounded-xl border border-[#E7ECF1] bg-white p-4 text-center shadow-lg transition-all duration-300 hover:-translate-y-[calc(50%+6px)] hover:shadow-xl sm:-right-8 sm:w-48">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1A6FC4] text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <p className="text-xs font-semibold text-[#0A0E27] sm:text-sm">
                  Your app has been created
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
