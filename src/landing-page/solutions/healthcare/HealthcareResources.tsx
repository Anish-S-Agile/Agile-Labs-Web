import { Link as WaspRouterLink, routes } from "wasp/client/router";
import { ContactSalesModal } from "../../components/ContactSalesModal";
import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";

// Padding/gaps/type sizes match Stripe's own ContentRecommendationCard rule
// exactly (32px/24px/24px padding, 16px outer gap, 8px title-body gap, 18px
// bold title, 15px/1.6 body).
const CARD_CLASS =
  "group border-border bg-card flex h-full w-full flex-col items-start gap-4 rounded-2xl border pt-8 px-6 pb-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47920]/50 hover:shadow-[0_24px_50px_-24px_rgba(244,121,32,0.4)]";

const TITLE_CLASS =
  "text-foreground text-lg font-bold tracking-[0.2px] transition-colors duration-300 group-hover:text-[#F47920]";

function Badge({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[#F47920]/10 px-2.5 py-1 text-xs font-semibold text-[#C85C0A]">
      {children}
    </span>
  );
}

export function HealthcareResources() {
  return (
    <SectionFrame contentClassName="py-16 sm:py-20">
      <h2 className="text-foreground text-2xl font-semibold sm:text-3xl">More resources</h2>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <ScrollReveal className="h-full"><WaspRouterLink to={routes.DeveloperGuideRoute.to} className={CARD_CLASS}>
          <Badge>Guide</Badge>
          <div className="flex flex-col gap-2">
            <h3 className={TITLE_CLASS}>Explore the Axpert developer guide</h3>
            <p className="text-muted-foreground text-[15px] leading-[1.6] tracking-[0.2px]">
              Learn how to build and customise Axpert applications.
            </p>
          </div>
        </WaspRouterLink></ScrollReveal>

        <ScrollReveal delayMs={110} className="h-full"><WaspRouterLink to={routes.FaqRoute.to} className={CARD_CLASS}>
          <Badge>FAQ</Badge>
          <div className="flex flex-col gap-2">
            <h3 className={TITLE_CLASS}>Frequently asked questions</h3>
            <p className="text-muted-foreground text-[15px] leading-[1.6] tracking-[0.2px]">
              Get answers on deployment, security, and integrations.
            </p>
          </div>
        </WaspRouterLink></ScrollReveal>

        <ScrollReveal delayMs={220} className="h-full"><ContactSalesModal className={CARD_CLASS}>
          <Badge>Contact</Badge>
          <div className="flex flex-col gap-2">
            <h3 className={TITLE_CLASS}>Talk to sales</h3>
            <p className="text-muted-foreground text-[15px] leading-[1.6] tracking-[0.2px]">
              Get a walkthrough tailored to your hospital network.
            </p>
          </div>
        </ContactSalesModal></ScrollReveal>
      </div>
    </SectionFrame>
  );
}
