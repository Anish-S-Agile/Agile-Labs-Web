import * as CookieConsent from "vanilla-cookieconsent";
import { Link as ReactRouterLink } from "react-router";
import { Link as WaspRouterLink, routes } from "wasp/client/router";
import { BlogUrl } from "../../shared/common";
import { ContactSalesModal } from "./ContactSalesModal";
import { LoginModal } from "./LoginModal";

/** A footer link is either a plain (not-yet-wired) label, or an object
 * naming a real internal route (`to`) or external URL (`to` + `external`). */
type FooterLink = string | { label: string; to: string; external?: boolean };

const PRODUCTS_LINKS = ["Axpert", "Axi", "Connectum"];

const SOLUTIONS_LINKS = [
  "Enterprises",
  "Startups",
  "Healthcare",
  "Government & Defence",
  "Banking & Finance",
  "Manufacturing",
  "Logistics",
  "E-Courts",
  "Supply Chain",
  "Pharmaceuticals",
  "Workforce & People Services",
  "Retail",
];

const INTEGRATIONS_LINKS: FooterLink[] = [
  { label: "Axpert Partner Ecosystem", to: routes.PartnerProgramRoute.to },
  { label: "Professional services", to: routes.PartnerProgramRoute.to },
  { label: "OEM Partnership", to: routes.PartnerProgramRoute.to },
  { label: "Reseller Programme", to: routes.PartnerProgramRoute.to },
];

const RESOURCES_LINKS: FooterLink[] = [
  { label: "Customer stories", to: `${routes.ResourcesRoute.to}#customer-stories` },
  { label: "Blog", to: BlogUrl, external: true },
  { label: "Developer guide", to: routes.DeveloperGuideRoute.to },
  { label: "Community", to: `${routes.ResourcesRoute.to}#community` },
  { label: "Privacy and terms", to: routes.PrivacyRoute.to },
  { label: "Licences", to: routes.LicencesRoute.to },
  { label: "Sitemap", to: `${routes.ResourcesRoute.to}#sitemap` },
  "Cookie settings",
];

const COMPANY_LINKS = ["Jobs", "Newsroom", "Agile Labs Press", "Contact sales"];

const SUPPORT_LINKS: FooterLink[] = [
  "Get support",
  "Managed support plans",
  { label: "FAQ", to: routes.FaqRoute.to },
];

const footerLinkClassName =
  "text-muted-foreground hover:text-foreground text-sm text-left transition-colors duration-300";

// Labels that used to be dead "#" links, now pointing at real pages.
const LABEL_ROUTES: Record<string, string> = {
  Axpert: `${routes.ProductsRoute.to}#axpert`,
  Axi: `${routes.ProductsRoute.to}#axi`,
  Connectum: `${routes.ProductsRoute.to}#connectum`,
  Enterprises: routes.EnterpriseSolutionRoute.to,
  Startups: routes.StartupSolutionRoute.to,
  Healthcare: routes.HealthcareSolutionRoute.to,
  "Government & Defence": routes.GovernmentDefenceSolutionRoute.to,
  "Banking & Finance": "/solutions/banking-financial-services",
  Manufacturing: routes.EnterpriseSolutionRoute.to,
  Logistics: routes.EnterpriseSolutionRoute.to,
  "E-Courts": routes.GovernmentDefenceSolutionRoute.to,
  "Supply Chain": routes.EnterpriseSolutionRoute.to,
  Pharmaceuticals: "/solutions/pharmaceuticals",
  "Workforce & People Services": routes.WorkforceSolutionRoute.to,
  Retail: "/solutions/retail-distribution",
  Documentation: routes.DeveloperGuideRoute.to,
  "API reference": "/developers/axpert-apis",
  "API status": routes.DeveloperGuideRoute.to,
  "API changelog": routes.DeveloperGuideRoute.to,
  "Libraries and SDKs": routes.DeveloperGuideRoute.to,
  Newsroom: routes.ResourcesRoute.to,
  "Agile Labs Press": routes.ResourcesRoute.to,
};

function renderFooterLink(input: FooterLink) {
  let link: FooterLink = input;
  if (typeof link === "string" && LABEL_ROUTES[link]) {
    link = { label: link, to: LABEL_ROUTES[link] };
  }
  if (link === "Developer blog") link = { label: link, to: BlogUrl, external: true };
  if (link === "Get support" || link === "Managed support plans") {
    return (
      <ContactSalesModal key={link} className={footerLinkClassName}>
        {link}
      </ContactSalesModal>
    );
  }
  const label = typeof link === "string" ? link : link.label;

  if (label === "Contact sales") {
    return (
      <ContactSalesModal key={label} className={footerLinkClassName}>
        {label}
      </ContactSalesModal>
    );
  }
  if (label === "Jobs") {
    return (
      <WaspRouterLink key={label} to={routes.CareersRoute.to} className={footerLinkClassName}>
        {label}
      </WaspRouterLink>
    );
  }
  if (label === "Cookie settings") {
    return (
      <button
        key={label}
        type="button"
        onClick={() => CookieConsent.showPreferences()}
        className={footerLinkClassName}
      >
        {label}
      </button>
    );
  }
  if (typeof link !== "string") {
    if (link.external) {
      return (
        <a
          key={label}
          href={link.to}
          target="_blank"
          rel="noreferrer"
          className={footerLinkClassName}
        >
          {label}
        </a>
      );
    }
    return (
      <ReactRouterLink key={label} to={link.to} className={footerLinkClassName}>
        {label}
      </ReactRouterLink>
    );
  }
  return (
    <span key={label} className={footerLinkClassName}>
      {label}
    </span>
  );
}

function FooterLinksBlock({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-foreground text-xs font-semibold">{title}</span>
      {links.map(renderFooterLink)}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-border bg-background isolate w-full border-t">
      <div className="relative mx-auto max-w-[88rem] px-6 py-16 sm:py-20 lg:px-8">
        <div className="divide-border grid grid-cols-1 gap-x-8 gap-y-12 divide-y lg:grid-cols-4 lg:divide-y-0">
          <FooterLinksBlock title="Products" links={PRODUCTS_LINKS} />

          <div className="flex flex-col gap-10">
            <FooterLinksBlock title="Solutions" links={SOLUTIONS_LINKS} />
          </div>

          <div className="flex flex-col gap-10">
            <FooterLinksBlock
              title="Integrations and custom solutions"
              links={INTEGRATIONS_LINKS}
            />
            <FooterLinksBlock title="Resources" links={RESOURCES_LINKS} />
          </div>

          <div className="flex flex-col gap-10">
            <FooterLinksBlock title="Company" links={COMPANY_LINKS} />
            <FooterLinksBlock title="Support" links={SUPPORT_LINKS} />
            <LoginModal className="group inline-flex items-center gap-1 text-sm font-medium text-[#F47920] transition-colors duration-300 hover:text-[#C85C0A]">
              Sign in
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
            </LoginModal>
          </div>
        </div>

        <div className="border-border mt-16 flex items-end justify-between border-t pt-8">
          <div>
            <div className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.3" />
                <path
                  d="M1 8h14M8 1c1.8 1.8 2.8 4.4 2.8 7S9.8 13.2 8 15c-1.8-1.8-2.8-4.4-2.8-7S6.2 2.8 8 1Z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </svg>
              India (English)
            </div>
            <p className="text-muted-foreground mt-3 text-sm">
              © 2026 Agile Labs.
            </p>
          </div>
          <img
            src="/assets/Axpert.png"
            alt="Agile Labs"
            className="h-8 w-auto object-contain opacity-80"
          />
        </div>
      </div>
    </footer>
  );
}
