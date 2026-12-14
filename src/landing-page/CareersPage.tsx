import { CareersCrossLinks } from "./careers/CareersCrossLinks";
import { CareersCultureCarousel } from "./careers/CareersCultureCarousel";
import { CareersFooterCta } from "./careers/CareersFooterCta";
import { CareersHero } from "./careers/CareersHero";
import { CareersMissionBanner } from "./careers/CareersMissionBanner";
import { CareersPrinciples } from "./careers/CareersPrinciples";
import { CareersStats } from "./careers/CareersStats";
import { CAREERS_FAQS } from "./careers/careersContent";
import { OpenRolesSection } from "./careers/OpenRolesSection";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { SectionFrame } from "./components/SectionFrame";

const PRINCIPLES_ID = "principles";
const CULTURE_ID = "culture";
const ROLES_ID = "open-roles";

export function CareersPage() {
  return (
    <div className="bg-background text-foreground">
      <main className="isolate">
        <CareersHero rolesId={ROLES_ID} />
        <CareersPrinciples id={PRINCIPLES_ID} />
        <CareersMissionBanner />
        <CareersStats />
        <OpenRolesSection id={ROLES_ID} />
        <CareersCultureCarousel id={CULTURE_ID} />
        <CareersCrossLinks
          principlesId={PRINCIPLES_ID}
          cultureId={CULTURE_ID}
          rolesId={ROLES_ID}
        />
        <SectionFrame>
          <FAQ faqs={CAREERS_FAQS} />
        </SectionFrame>
        <CareersFooterCta rolesId={ROLES_ID} />
      </main>
      <Footer />
    </div>
  );
}
