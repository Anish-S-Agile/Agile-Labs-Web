import { ScrollReveal } from "../../components/ScrollReveal";
import { SectionFrame } from "../../components/SectionFrame";

/** Real Kauvery Hospital banner (an actual Axpert partner), shown at its
 * native wide aspect ratio. */
export function HealthcareTestimonial() {
  return (
    <SectionFrame contentClassName="py-8 sm:py-12">
      <ScrollReveal>
        <div className="aspect-[3333/1250] w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-black/5">
          <img
            src="https://www.kauveryhospitalsbangalore.com/assets/images/Websiteupdatedbanner.webp"
            alt="Kauvery Hospital"
            className="h-full w-full object-cover"
          />
        </div>
      </ScrollReveal>
    </SectionFrame>
  );
}
