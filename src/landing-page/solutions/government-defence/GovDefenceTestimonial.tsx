import { Link } from "react-router";
import { PillArrow } from "../../components/Buttons";
import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";
import { CUSTOMER_STORIES } from "../../resources/resourcesContent";

// Real, already-published KSBCL case study (also on the Resources page).
const story = CUSTOMER_STORIES.find((s) => s.id === "ksbcl")!;

export function GovDefenceTestimonial() {
  return (
    <SectionFrame contentClassName="py-16 sm:py-20">
      <ScrollReveal className="max-w-2xl">
        <p className="text-sm font-semibold text-[#F47920]">Customer story</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0E27] sm:text-4xl">
          Trusted by government and public-sector organisations
        </h2>
      </ScrollReveal>

      <ScrollReveal
        delayMs={100}
        className="mt-12 grid min-h-[320px] overflow-hidden rounded-3xl bg-[#0A0E27] sm:grid-cols-2"
      >
        <div className="flex flex-col items-start justify-center gap-6 p-8 sm:p-12">
          <div className="rounded bg-white px-2.5 py-1.5">
            <img src={story.logo} alt="KSBCL" className="h-6 w-auto object-contain" />
          </div>
          <p className="text-2xl leading-9 font-bold text-white">{story.title}</p>
          <div className="flex flex-wrap gap-8">
            {story.stats.slice(0, 1).map((st) => (
              <div key={st.label}>
                <p className="border-l-2 border-[#F47920] pl-3 text-2xl font-bold text-white">{st.value}</p>
                <p className="pl-3 text-sm text-white/65">{st.label}</p>
              </div>
            ))}
          </div>
          <Link
            to="/resources#customer-stories"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F47920] hover:text-[#FFB070]"
          >
            Read story
            <PillArrow />
          </Link>
        </div>
        <div className="relative min-h-[220px]">
          <img src={story.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </ScrollReveal>
    </SectionFrame>
  );
}
