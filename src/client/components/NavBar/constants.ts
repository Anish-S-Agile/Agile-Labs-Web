import { routes } from "wasp/client/router";
import { industrySolutions } from "../../../landing-page/solutions/industries/industrySolutions";
import { BlogUrl, DocsUrl } from "../../../shared/common";
import type { NavigationItem, NavigationSubItem } from "./NavBar";

const staticNavigationItems: NavigationItem[] = [
  { name: "Documentation", to: DocsUrl },
  { name: "Blog", to: BlogUrl },
];

const bespokeSolutionRoutes: Record<string, string> = {
  healthcare: routes.HealthcareSolutionRoute.to,
  "government-defence": routes.GovernmentDefenceSolutionRoute.to,
  "workforce-people-services": routes.WorkforceSolutionRoute.to,
};

const industryNavItems: NavigationSubItem[] = industrySolutions.map(
  (sector) => ({
    name: sector.name,
    // Healthcare, Government & Defence, and Workforce & People Services
    // each have their own bespoke page/route, not the shared template.
    to:
      bespokeSolutionRoutes[sector.slug] ??
      routes.IndustrySolutionRoute.build({ params: { slug: sector.slug } }),
  }),
);

export const marketingNavigationItems: NavigationItem[] = [
  {
    name: "Products",
    children: [
      { name: "Axpert", to: `${routes.ProductsRoute.to}#axpert` },
      { name: "Axi", to: `${routes.ProductsRoute.to}#axi` },
      { name: "Connectum", to: `${routes.ProductsRoute.to}#connectum` },
    ],
  },
  {
    name: "Solutions",
    children: [
      { name: "Enterprise", to: routes.EnterpriseSolutionRoute.to },
      { name: "Startups", to: routes.StartupSolutionRoute.to },
      { name: "By industry", to: "#", children: industryNavItems },
      { name: "Partner Program", to: routes.PartnerProgramRoute.to },
    ],
  },
  { name: "Developers", to: routes.DeveloperGuideRoute.to },
  {
    name: "Resources",
    children: [
      { name: "Blog", to: BlogUrl },
      { name: "Case Studies", to: `${routes.ResourcesRoute.to}#customer-stories` },
      { name: "FAQ", to: routes.FaqRoute.to },
    ],
  },
  { name: "Pricing", to: routes.PricingPageRoute.to },
  { name: "Careers", to: routes.CareersRoute.to },
] as const;

export const demoNavigationitems: NavigationItem[] = [
  { name: "AI Scheduler", to: routes.DemoAppRoute.to },
  { name: "File Upload", to: routes.FileUploadRoute.to },
  ...staticNavigationItems,
] as const;
