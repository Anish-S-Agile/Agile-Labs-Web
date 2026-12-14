import { app, page, route } from "@wasp.sh/spec";

import { App } from "./src/client/App" with { type: "ref" };
import { NotFoundPage } from "./src/client/components/NotFoundPage" with { type: "ref" };
import { serverEnvValidationSchema } from "./src/env" with { type: "ref" };
import { CareersPage } from "./src/landing-page/CareersPage" with { type: "ref" };
import { DeveloperGuideArticlePage } from "./src/landing-page/DeveloperGuideArticlePage" with { type: "ref" };
import { DeveloperGuidePage } from "./src/landing-page/DeveloperGuidePage" with { type: "ref" };
import { guideCategories } from "./src/landing-page/developerGuideContent";
import { LandingPage } from "./src/landing-page/LandingPage" with { type: "ref" };
import { EnterprisePage } from "./src/landing-page/solutions/EnterprisePage" with { type: "ref" };
import { GovernmentDefencePage } from "./src/landing-page/solutions/GovernmentDefencePage" with { type: "ref" };
import { HealthcarePage } from "./src/landing-page/solutions/HealthcarePage" with { type: "ref" };
import { IndustrySolutionPage } from "./src/landing-page/solutions/IndustrySolutionPage" with { type: "ref" };
import { StartupPage } from "./src/landing-page/solutions/StartupPage" with { type: "ref" };
import { WorkforcePage } from "./src/landing-page/solutions/WorkforcePage" with { type: "ref" };
import { seedMockUsers } from "./src/server/scripts/dbSeeds" with { type: "ref" };
import { industrySolutions } from "./src/landing-page/solutions/industries/industrySolutions";
import { ProductsPage } from "./src/landing-page/products/ProductsPage" with { type: "ref" };
import { FaqPage } from "./src/landing-page/faq/FaqPage" with { type: "ref" };
import { PartnerProgramPage } from "./src/landing-page/partners/PartnerProgramPage" with { type: "ref" };
import { ResourcesPage } from "./src/landing-page/resources/ResourcesPage" with { type: "ref" };
import { PrivacyPage } from "./src/landing-page/legal/PrivacyPage" with { type: "ref" };
import { LicencesPage } from "./src/landing-page/legal/LicencesPage" with { type: "ref" };

// A handful of guide articles crash Vite's production HTML build with an
// internal "failed to overwrite attribute value" error in the vite:build-html
// plugin (root cause not isolated - not any specific HTML issue we could find
// in the article source). They're excluded from static prerendering so the
// production build succeeds; the pages still work fine, just rendered
// client-side instead of pre-rendered to static HTML.
const PRERENDER_BROKEN_GUIDE_SLUGS = new Set(["grid-dc"]);
const developerGuidePaths = guideCategories
  .flatMap((category) => category.items.map((item) => item.slug))
  .filter((slug) => !PRERENDER_BROKEN_GUIDE_SLUGS.has(slug))
  .map((slug) => `/developers/${slug}`);
// Healthcare, Government & Defence, and Workforce & People Services each
// have their own bespoke solution routes below (one-off custom layouts)
// instead of the shared IndustrySolutionPage template, so they must not
// also be prerendered under IndustrySolutionPage here.
const BESPOKE_SOLUTION_SLUGS = new Set(["healthcare", "government-defence", "workforce-people-services"]);
const industrySolutionPaths = industrySolutions
  .filter((sector) => !BESPOKE_SOLUTION_SLUGS.has(sector.slug))
  .map((sector) => `/solutions/${sector.slug}`);

import { adminSpec } from "./src/admin/admin.wasp";
import { analyticsSpec } from "./src/analytics/analytics.wasp";
import { authConfig, authSpec } from "./src/auth/auth.wasp";
import { head } from "./src/client/head.wasp";
import { demoAiAppSpec } from "./src/demo-ai-app/demo-ai-app.wasp";
import { fileUploadSpec } from "./src/file-upload/file-upload.wasp";
import { paymentSpec } from "./src/payment/payment.wasp";
import { emailSender } from "./src/server/emailSender.wasp";
import { userSpec } from "./src/user/user.wasp";

export default app({
  name: "OpenSaaS",
  wasp: { version: "^0.25.0" },
  title: "Axpert",
  head,
  auth: authConfig,
  db: {
    // Run `wasp db seed` to seed the database with the seed functions below:
    seeds: [
      // Populates the database with a bunch of fake users to work with during development.
      seedMockUsers,
    ],
  },
  client: {
    rootComponent: App,
  },
  server: {
    envValidationSchema: serverEnvValidationSchema,
  },
  emailSender,
  spec: [
    // Prerendering routes with static content creates HTML files at build time that are served immediately,
    // improving SEO, search engine/AI crawling, and performance: https://wasp.sh/docs/advanced/prerendering
    route("LandingPageRoute", "/", page(LandingPage), { prerender: true }),
    route("CareersRoute", "/careers", page(CareersPage), { prerender: true }),
    route("ProductsRoute", "/products", page(ProductsPage), { prerender: true }),
    route("FaqRoute", "/faq", page(FaqPage), { prerender: true }),
    route(
      "PartnerProgramRoute",
      "/partner-program",
      page(PartnerProgramPage),
      { prerender: true },
    ),
    route("ResourcesRoute", "/resources", page(ResourcesPage), {
      prerender: true,
    }),
    route("PrivacyRoute", "/privacy", page(PrivacyPage), { prerender: true }),
    route("LicencesRoute", "/licences", page(LicencesPage), {
      prerender: true,
    }),
    route("DeveloperGuideRoute", "/developers", page(DeveloperGuidePage), {
      prerender: true,
    }),
    route(
      "DeveloperGuideArticleRoute",
      "/developers/:slug",
      page(DeveloperGuideArticlePage),
      { prerender: developerGuidePaths },
    ),
    route(
      "EnterpriseSolutionRoute",
      "/solutions/enterprise",
      page(EnterprisePage),
      { prerender: true },
    ),
    route("StartupSolutionRoute", "/solutions/startups", page(StartupPage), {
      prerender: true,
    }),
    route(
      "HealthcareSolutionRoute",
      "/solutions/healthcare",
      page(HealthcarePage),
      { prerender: true },
    ),
    route(
      "GovernmentDefenceSolutionRoute",
      "/solutions/government-defence",
      page(GovernmentDefencePage),
      { prerender: true },
    ),
    route(
      "WorkforceSolutionRoute",
      "/solutions/workforce-people-services",
      page(WorkforcePage),
      { prerender: true },
    ),
    // Must come after the static /solutions/* routes above — React Router
    // ranks static path segments above dynamic ones, so this only matches
    // when the slug isn't one of the sectors with its own bespoke page.
    route(
      "IndustrySolutionRoute",
      "/solutions/:slug",
      page(IndustrySolutionPage),
      { prerender: industrySolutionPaths },
    ),
    route("NotFoundRoute", "*", page(NotFoundPage)),
    authSpec,
    userSpec,
    demoAiAppSpec,
    paymentSpec,
    fileUploadSpec,
    analyticsSpec,
    adminSpec,
  ],
});
