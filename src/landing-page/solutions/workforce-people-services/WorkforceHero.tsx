import { PillArrow, pillButtonClassName } from "../../components/Buttons";
import { ContactSalesModal } from "../../components/ContactSalesModal";
import { SectionFrame } from "../../components/SectionFrame";
import { SignupModal } from "../../components/SignupModal";
import { industrySolutions } from "../industries/industrySolutions";

const workforce = industrySolutions.find((s) => s.slug === "workforce-people-services")!;

/**
 * Same IndustryPageHeroPictureCards grid spec as GovDefenceHero.tsx (this
 * reference page uses the identical 540×608 source dimensions and grid
 * layout): 2 columns, rows 138px/222px/24px-gap/264px — card 1 in column 1
 * row 2 only, card 2 in column 2 spanning rows 1-2, card 3 spanning both
 * columns in row 4 inset 15.55%. No real photos provided for this page
 * yet, so each cell is an honest "Image pending" placeholder.
 */
function HeroImage({ src, className }: { src: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-lg shadow-[0px_20px_40px_-16px_rgba(10,14,39,0.18)] ${className ?? ""}`}>
      <img src={src} alt="" className="h-full w-full object-cover object-top" />
    </div>
  );
}

export function WorkforceHero() {
  return (
    <SectionFrame first className="relative overflow-hidden bg-[#F6F9FC]" contentClassName="relative py-24 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="max-w-xl">
          <p className="text-sm font-semibold text-[#F47920]">{workforce.tagline}</p>
          <h1 className="mt-4 text-3xl leading-tight font-bold tracking-tight text-[#0A0E27] sm:text-4xl lg:text-5xl">
            {workforce.heroHeadline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#0A0E27]/70 sm:text-lg">
            {workforce.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ContactSalesModal className={pillButtonClassName("primary")}>
              Contact sales
              <PillArrow />
            </ContactSalesModal>
            <SignupModal className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0E27] transition-colors duration-300 hover:text-[#F47920]">
              Get started
              <PillArrow />
            </SignupModal>
          </div>
        </div>

        <div
          className="relative hidden lg:block lg:-translate-y-14"
          style={{ aspectRatio: "540 / 608" }}
        >
          <div
            className="grid h-full w-full"
            style={{
              gridTemplateColumns: "1fr 1fr",
              gridTemplateRows: "138fr 222fr 24fr 264fr",
              columnGap: "3.9%",
            }}
          >
            <HeroImage src="/assets/case-studies/quess.webp" className="col-start-1 row-start-2" />
            <HeroImage src="/assets/textile.jpg" className="col-start-2 row-span-2 row-start-1" />
            <HeroImage src="/assets/bento/dashboard.jpg" className="col-span-2 row-start-4 mx-[15.55%]" />
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
