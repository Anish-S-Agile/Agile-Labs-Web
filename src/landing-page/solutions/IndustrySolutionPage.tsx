import { useParams } from "react-router";
import { Link as WaspRouterLink, routes } from "wasp/client/router";
import { Footer } from "../components/Footer";
import { FooterCtaSection } from "../components/FooterCtaSection";
import { Cog, Eye, Pencil } from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { SectionFrame } from "../components/SectionFrame";
import { SimpleCapabilitySection, SimpleDetailSection } from "./EnterpriseSimple";
import { ItemArt, sectorWords } from "./industries/IndustryArt";
import { IndustryHero } from "./industries/IndustryHero";
import { industryPageContent } from "./industries/industryPageContent";
import { industrySolutions } from "./industries/industrySolutions";

const STEPS = [
  { icon: Pencil, title: "Describe your process", body: "Set up forms and steps with simple drag-and-drop screens. No coding needed." },
  { icon: Cog, title: "Axpert runs it for you", body: "Approvals, alerts and updates happen automatically, in the right order." },
  { icon: Eye, title: "Everyone stays informed", body: "Managers see live reports, and every action is safely recorded." },
];

export function IndustrySolutionPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const sector = industrySolutions.find((entry) => entry.slug === slug);
  const content = industryPageContent[slug];

  if (!sector || !content) {
    return (
      <div className="mx-auto max-w-[88rem] px-6 py-24 text-center lg:px-8">
        <h1 className="text-foreground text-2xl font-bold">
          Solution not found
        </h1>
        <p className="text-muted-foreground mt-2">
          <WaspRouterLink
            to={routes.StartupSolutionRoute.to}
            hash="business-types"
            className="text-[#F47920] hover:text-[#C85C0A]"
          >
            Browse business types
          </WaspRouterLink>
        </p>
      </div>
    );
  }

  const words = sectorWords(slug);
  const art = (offset: number) => (item: { title: string }, index: number) => (
    <ItemArt title={item.title} index={index} offset={offset} w={words} />
  );

  return (
    <div className="bg-background text-foreground">
      <main className="isolate">
        <IndustryHero
          slug={slug}
          name={sector.name}
          tagline={sector.tagline}
          heroHeadline={sector.heroHeadline}
          description={sector.description}
          logos={sector.logos}
        />

        <SectionFrame contentClassName="py-16 sm:py-20">
          <ScrollReveal>
            <p className="text-sm font-semibold text-[#F47920]">In plain words</p>
            <h2 className="text-foreground mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              How it works for {sector.name.toLowerCase()} teams
            </h2>
          </ScrollReveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <ScrollReveal key={step.title} delayMs={i * 110} className="h-full">
                <div className="group border-border bg-card relative h-full rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47920]/50 hover:shadow-lg">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F47920] to-[#FF9A4D] text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <step.icon className="h-6 w-6" />
                  </span>
                  <p className="mt-5 text-xs font-bold tracking-widest text-[#F47920] uppercase">Step {i + 1}</p>
                  <h3 className="text-foreground mt-1 text-lg font-bold">{step.title}</h3>
                  <p className="text-muted-foreground mt-2 text-sm leading-6">{step.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </SectionFrame>

        <SimpleCapabilitySection
          id={content.primaryBucket.id}
          tone="dark"
          title={content.primaryBucket.title}
          description={content.primaryBucket.description}
          items={content.primaryBucket.items}
          resources={content.primaryBucket.resources}
          renderArt={art(0)}
        />
        <SimpleCapabilitySection
          id={content.integrationBucket.id}
          tone="light"
          title={content.integrationBucket.title}
          description={content.integrationBucket.description}
          items={content.integrationBucket.items}
          resources={content.integrationBucket.resources}
          renderArt={art(3)}
        />
        <SimpleDetailSection
          id={content.outcomes.id}
          title={content.outcomes.title}
          description={content.outcomes.description}
          items={content.outcomes.items}
        />
        <FooterCtaSection />
      </main>
      <Footer />
    </div>
  );
}
