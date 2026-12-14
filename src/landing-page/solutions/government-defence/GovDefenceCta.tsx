import { Link } from "react-router";
import { Link as WaspRouterLink, routes } from "wasp/client/router";
import { BrowserWithCodeIcon, GlobeWithBlockIcon } from "../../components/BlendIcons";
import { PillArrow, pillButtonClassName } from "../../components/Buttons";
import { ContactSalesModal } from "../../components/ContactSalesModal";
import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";

/**
 * Same 2,1,1-column final-CTA shape as the reference: main CTA, then two
 * side detail blocks. Extends HealthcareCta.tsx's pattern (main CTA + 1
 * side block) to a second side block for "Professional services", reusing
 * SupportEcosystemSection's real copy for that item rather than inventing
 * new claims.
 */
export function GovDefenceCta() {
  return (
    <SectionFrame contentClassName="py-16 sm:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-[2fr_1fr_1fr]">
        <ScrollReveal>
          <h2 className="text-2xl font-semibold text-[#0A0E27] sm:text-3xl">
            Ready to learn more?
          </h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-[#0A0E27]/70">
            Get a demo of Axpert's government and defence capabilities and explore tailored
            solutions and pricing for your organisation.
          </p>
          <div className="mt-6">
            <ContactSalesModal className={pillButtonClassName("primary")}>
              Contact sales
              <PillArrow />
            </ContactSalesModal>
          </div>
        </ScrollReveal>

        <ScrollReveal
          delayMs={100}
          className="border-t border-[#E3E8F0] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
        >
          <GlobeWithBlockIcon />
          <h3 className="mt-3 border-l-2 border-[#F47920] pl-3 text-base font-semibold text-[#0A0E27]">
            Professional services
          </h3>
          <p className="mt-1 pl-3 text-sm leading-6 text-[#425466]">
            Get started and grow quickly, with the help of our expert implementation and advisory
            teams.
          </p>
          <Link
            to="/partner-program"
            className="group mt-3 inline-flex items-center gap-1.5 pl-3 text-sm font-medium text-[#F47920] transition-colors duration-300 hover:text-[#C85C0A]"
          >
            Learn more
            <PillArrow />
          </Link>
        </ScrollReveal>

        <ScrollReveal
          delayMs={200}
          className="border-t border-[#E3E8F0] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
        >
          <BrowserWithCodeIcon />
          <h3 className="mt-3 border-l-2 border-[#F47920] pl-3 text-base font-semibold text-[#0A0E27]">
            Explore the developer guide
          </h3>
          <p className="mt-1 pl-3 text-sm leading-6 text-[#425466]">
            See how to build and customise Axpert applications.
          </p>
          <WaspRouterLink
            to={routes.DeveloperGuideRoute.to}
            className="group mt-3 inline-flex items-center gap-1.5 pl-3 text-sm font-medium text-[#F47920] transition-colors duration-300 hover:text-[#C85C0A]"
          >
            View the guide
            <PillArrow />
          </WaspRouterLink>
        </ScrollReveal>
      </div>
    </SectionFrame>
  );
}
