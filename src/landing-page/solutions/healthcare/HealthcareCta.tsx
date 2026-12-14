import { Link as WaspRouterLink, routes } from "wasp/client/router";
import { BrowserWithCodeIcon } from "../../components/BlendIcons";
import { PillArrow, pillButtonClassName } from "../../components/Buttons";
import { ContactSalesModal } from "../../components/ContactSalesModal";
import { SectionFrame } from "../../components/SectionFrame";

export function HealthcareCta() {
  return (
    <SectionFrame tone="dark" contentClassName="py-16 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[3fr_1fr]">
        <div>
          <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to get started?
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl text-base leading-7 sm:text-lg">
            Get in touch to see how Axpert can run hospital operations across your network.
          </p>
          <div className="mt-6">
            <ContactSalesModal className={pillButtonClassName("primary")}>
              Contact sales
              <PillArrow />
            </ContactSalesModal>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-md">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white [&_svg]:h-8 [&_svg]:w-8"><BrowserWithCodeIcon /></span>
          <h3 className="mt-3 border-l-2 border-[#F47920] pl-3 text-foreground text-base font-semibold">
            Explore the developer guide
          </h3>
          <p className="text-muted-foreground mt-1 pl-3 text-sm leading-6">
            See how to build and customise Axpert applications.
          </p>
          <WaspRouterLink
            to={routes.DeveloperGuideRoute.to}
            className="group mt-3 inline-flex items-center gap-1.5 pl-3 text-sm font-medium text-[#F47920] transition-colors duration-300 hover:text-[#C85C0A]"
          >
            View the guide
            <PillArrow />
          </WaspRouterLink>
        </div>
      </div>
    </SectionFrame>
  );
}
