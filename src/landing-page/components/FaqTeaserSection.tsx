import { routes } from "wasp/client/router";
import { faqs } from "../testimonialsAndFaqContent";
import { CalloutLink } from "./Buttons";
import { FAQ } from "./FAQ";
import { SectionFrame } from "./SectionFrame";

// A handful of the most company-relevant questions from the full FAQ set
// (testimonialsAndFaqContent.ts) — not the full list, which lives on its own
// page at /faq.
const TEASER_FAQ_IDS = [1, 4, 5, 6];

export function FaqTeaserSection() {
  const teaserFaqs = faqs.filter((faq) => TEASER_FAQ_IDS.includes(faq.id));

  return (
    <SectionFrame>
      <FAQ faqs={teaserFaqs} />
      <div className="mt-8 flex justify-center">
        <CalloutLink href={routes.FaqRoute.to}>See all FAQs</CalloutLink>
      </div>
    </SectionFrame>
  );
}
