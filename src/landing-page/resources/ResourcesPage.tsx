import { routes } from "wasp/client/router";
import { BlogUrl } from "../../shared/common";
import { ContactSalesModal } from "../components/ContactSalesModal";
import { Footer } from "../components/Footer";
import { FooterCtaSection } from "../components/FooterCtaSection";
import { SectionFrame } from "../components/SectionFrame";
import { pillButtonClassName, PillArrow } from "../components/Buttons";
import { CASE_STUDIES, CUSTOMER_STORIES } from "./resourcesContent";

const CUSTOMER_STORY_ID = "customer-stories";
const BLOG_ID = "blog";
const COMMUNITY_ID = "community";
const SITEMAP_ID = "sitemap";

export function ResourcesPage() {
  return (
    <div className="bg-background text-foreground">
      <main className="isolate">
        <SectionFrame first contentClassName="text-center">
          <p className="text-sm font-semibold tracking-wide text-[#F47920] uppercase">
            Resources
          </p>
          <h1 className="text-foreground mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Everything to help you get the most out of Axpert.
          </h1>
          <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-lg leading-8">
            Customer stories, the blog, our community, and a full map of the
            site.
          </p>
        </SectionFrame>

        <CustomerStoriesSection id={CUSTOMER_STORY_ID} />
        <BlogTeaserSection id={BLOG_ID} />
        <CommunitySection id={COMMUNITY_ID} />
        <SitemapSection id={SITEMAP_ID} />

        <FooterCtaSection />
      </main>
      <Footer />
    </div>
  );
}

function CustomerStoriesSection({ id }: { id: string }) {
  const cards = [
    ...CUSTOMER_STORIES.map((s) => ({
      key: s.id,
      title: s.title,
      image: s.image,
      href: s.href,
    })),
    ...CASE_STUDIES.map((s) => ({
      key: s.name,
      title: s.tagline,
      image: s.image,
      href: "#",
    })),
  ];

  return (
    <SectionFrame id={id}>
      <h2 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
        Customer stories
      </h2>
      <p className="text-muted-foreground mt-3 max-w-2xl text-lg leading-7">
        Hospitals, governments, and growing businesses running on Axpert.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const cls = "group border-border overflow-hidden rounded-lg border";
          const inner = (
            <>
              <div className="bg-card aspect-video overflow-hidden">
                <img src={card.image} alt={card.title} className="h-full w-full object-cover" />
              </div>
              <p className="text-foreground p-4 text-sm font-medium">{card.title}</p>
            </>
          );
          return card.href && card.href !== "#" ? (
            <a key={card.key} href={card.href} className={cls + " transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"}>
              {inner}
            </a>
          ) : (
            <div key={card.key} className={cls}>{inner}</div>
          );
        })}
      </div>
    </SectionFrame>
  );
}

function BlogTeaserSection({ id }: { id: string }) {
  return (
    <SectionFrame id={id}>
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-foreground text-2xl font-semibold sm:text-3xl">
            Blog
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl text-lg leading-7">
            Product updates, engineering deep-dives, and platform news from
            the Agile Labs team.
          </p>
        </div>
        <a
          href={BlogUrl}
          target="_blank"
          rel="noreferrer"
          className={pillButtonClassName("primary")}
        >
          Read the blog
          <PillArrow />
        </a>
      </div>
    </SectionFrame>
  );
}

function CommunitySection({ id }: { id: string }) {
  return (
    <SectionFrame id={id}>
      <h2 className="text-foreground text-2xl font-semibold sm:text-3xl">
        Community
      </h2>
      <p className="text-muted-foreground mt-3 max-w-2xl text-lg leading-7">
        We're building out a home for Axpert builders to share workflows,
        plugins, and ideas. In the meantime, our team is always reachable
        directly.
      </p>
      <div className="mt-6">
        <ContactSalesModal className={pillButtonClassName("secondary")}>
          Get in touch
          <PillArrow />
        </ContactSalesModal>
      </div>
    </SectionFrame>
  );
}

const SITEMAP_GROUPS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Company",
    links: [
      { label: "Home", to: routes.LandingPageRoute.to },
      { label: "Careers", to: routes.CareersRoute.to },
      { label: "Pricing", to: routes.PricingPageRoute.to },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "Products", to: routes.ProductsRoute.to },
      { label: "Partner Program", to: routes.PartnerProgramRoute.to },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Enterprise", to: routes.EnterpriseSolutionRoute.to },
      { label: "Startups", to: routes.StartupSolutionRoute.to },
      { label: "Healthcare", to: routes.HealthcareSolutionRoute.to },
      { label: "Government & Defence", to: routes.GovernmentDefenceSolutionRoute.to },
      { label: "Workforce & People Services", to: routes.WorkforceSolutionRoute.to },
    ],
  },
  {
    title: "Developers",
    links: [{ label: "Developer Guide", to: routes.DeveloperGuideRoute.to }],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", to: routes.FaqRoute.to },
      { label: "Resources", to: routes.ResourcesRoute.to },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy and terms", to: routes.PrivacyRoute.to },
      { label: "Licences", to: routes.LicencesRoute.to },
    ],
  },
];

function SitemapSection({ id }: { id: string }) {
  return (
    <SectionFrame id={id}>
      <h2 className="text-foreground text-2xl font-semibold sm:text-3xl">
        Sitemap
      </h2>
      <div className="mt-10 grid gap-10 sm:grid-cols-3 lg:grid-cols-6">
        {SITEMAP_GROUPS.map((group) => (
          <div key={group.title}>
            <span className="text-foreground text-xs font-semibold">
              {group.title}
            </span>
            <ul className="mt-3 flex flex-col gap-2">
              {group.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.to}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionFrame>
  );
}
