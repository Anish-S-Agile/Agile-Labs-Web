import { PillArrow, SmartAnchor } from "../../components/Buttons";
import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { spotlight } from "./workforceContent";

/**
 * Reference layout is a 1:3 column split (data-columns='1,3'): a narrow
 * aside (stat grid + products-used list) beside a wide image-background
 * "case study card" (logo + title + CTA overlaid on the photo, revealed on
 * hover). Rebuilt here with Axpert's own real, already-published Quess
 * Corp numbers rather than a fabricated Stripe-style customer quote. Hover
 * transform values (title translateY(-32px), CTA translateY(-48px)+fade,
 * background zoom 1.03→1) are carried over from CustomersCaseStudyCard's
 * real CSS, reimplemented as original Tailwind classes.
 */
export function WorkforceSpotlight() {
  return (
    <SectionFrame contentClassName="py-16 sm:py-20">
      <ScrollReveal className="max-w-2xl">
        <p className="text-sm font-semibold text-[#F47920]">Customer spotlight</p>
      </ScrollReveal>

      <div className="mt-8 grid grid-cols-1 gap-10 min-[900px]:grid-cols-4 min-[900px]:gap-12">
        <ScrollReveal
          delayMs={100}
          className="order-2 flex flex-col gap-12 min-[900px]:order-1 min-[900px]:col-span-1"
        >
          <div className="flex flex-col gap-12">
            {spotlight.stats.map((stat) => (
              <div key={stat.label}>
                <p className="border-l-2 border-[#F47920] pl-3 text-2xl font-bold text-[#0A0E27]">
                  {stat.value}
                </p>
                <p className="pl-3 text-sm leading-6 text-[#425466]">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="hidden text-sm leading-6 text-[#425466] min-[900px]:block">
            <span className="font-semibold text-[#0A0E27]">Products used</span>
            <br />
            {spotlight.products}
          </p>
        </ScrollReveal>

        <ScrollReveal
          delayMs={0}
          className="group relative order-1 min-h-[410px] overflow-hidden rounded-lg min-[900px]:order-2 min-[900px]:col-span-3"
        >
          <img
            src={spotlight.image}
            alt=""
            className="absolute inset-0 h-full w-full scale-105 object-cover transition-transform duration-500 ease-[cubic-bezier(0.7,0,0,1)] group-hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27] via-[#0A0E27]/45 to-transparent" />
          <div className="absolute top-6 left-6 rounded bg-white px-2.5 py-1.5 shadow-sm sm:top-8 sm:left-8">
            <img src={spotlight.logo} alt="Quess Corp" className="h-5 w-auto object-contain sm:h-6" />
          </div>
          <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
            <h3 className="max-w-md text-xl font-bold text-white transition-transform duration-500 ease-[cubic-bezier(0.7,0,0,1)] group-hover:-translate-y-8 sm:text-2xl">
              {spotlight.title}
            </h3>
            <SmartAnchor
              href="/resources#customer-stories"
              className="mt-3 inline-flex translate-y-4 items-center gap-1.5 text-sm font-medium text-white opacity-0 transition-all duration-500 ease-[cubic-bezier(0.7,0,0,1)] group-hover:translate-y-0 group-hover:opacity-100"
            >
              {spotlight.ctaLabel}
              <PillArrow />
            </SmartAnchor>
          </div>
        </ScrollReveal>
      </div>
    </SectionFrame>
  );
}
