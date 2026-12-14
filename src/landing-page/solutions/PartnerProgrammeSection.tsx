import { Flag } from "lucide-react";
import { useState } from "react";
import { routes } from "wasp/client/router";
import { cn } from "../../client/utils";
import { CalloutLink, PillArrow, pillButtonClassName } from "../components/Buttons";
import { ContactSalesModal } from "../components/ContactSalesModal";
import { SectionFrame } from "../components/SectionFrame";

/**
 * Layout mirrors a common "programme" section pattern (gradient top bar,
 * small wordmark badge, two-tone headline, dual CTA, feature grid, and a
 * large color-tinted testimonial carousel with a logo strip below) —
 * reimplemented with Axpert's own copy and palette. All four testimonials
 * are genuine Axpert customer quotes already published elsewhere on this
 * site (testimonialsAndFaqContent.ts), not fabricated ones.
 */

const PARTNER_FEATURES = [
  {
    title: "Technical resources",
    description:
      "Implementation guides, sandbox environments, and reference architectures to help you build faster.",
  },
  {
    title: "Guided onboarding",
    description:
      "A dedicated onboarding partner to get your first workflow live in days, not months.",
  },
  {
    title: "Expert advice",
    description:
      "Tailored recommendations on integrations, data modelling, and deployment so you can move with confidence.",
  },
  {
    title: "Community",
    description:
      "A network of partners and the Axpert team to learn from and build alongside.",
  },
];

type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  color: string;
  /**
   * Background photo — none supplied yet. Once provided, it renders under
   * the color tint below (opaque near the text, fading toward transparent
   * on the right) so the photo shows through, same treatment as the
   * reference.
   */
  image?: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Prassanna",
    role: "IT Head, Beltexco",
    company: "Beltexco",
    quote:
      "I feel empowered with Axpert. I do not have to depend on anyone to manage or change my ERP.",
    color: "#F47920",
  },
  {
    name: "Prince Farma",
    role: "Pharmaceutical Distributor",
    company: "Prince Pharma",
    quote:
      "If you are looking for an ERP solution for the Pharmaceutical industry, you should definitely try Agile Labs' solution — technical updates are also available.",
    color: "#1A7A4A",
  },
  {
    name: "Sakthi Prabhu S.S",
    role: "Managing Director, Amazing Export Corporation",
    company: "Amazing Export",
    quote:
      "We replace inhouse ERP development with Axpert and enjoying the customization which is inevitable in our industry.",
    color: "#1A6FC4",
  },
  {
    name: "Uniworld Logistics",
    role: "Verified Customer",
    company: "Uniworld Logistics",
    quote:
      "The speed of development and change management in Axpert is tremendous. With Axpert we take less than a few hours to complete a task that used to take many days.",
    color: "#7C5CE0",
  },
];

function TestimonialCarousel({
  active,
  onChange,
}: {
  active: number;
  onChange: (index: number) => void;
}) {
  const testimonial = TESTIMONIALS[active];

  return (
    <div
      className="relative min-h-[16rem] overflow-hidden rounded-lg transition-colors duration-500 sm:min-h-[18rem]"
      style={{ backgroundColor: testimonial.color }}
    >
      {testimonial.image && (
        <img
          src={testimonial.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {/* Color tint over the (future) photo — solid near the text on the
          left, fading toward transparent on the right so the photo reads
          through, same treatment as the reference. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-[background] duration-500"
        style={{
          background: `linear-gradient(90deg, ${testimonial.color} 0%, ${testimonial.color} 45%, ${testimonial.color}99 70%, ${testimonial.color}40 100%)`,
        }}
      />

      <div className="relative grid h-full gap-10 p-10 sm:grid-cols-2 sm:items-center sm:p-12">
        <div>
          <blockquote className="text-lg leading-8 font-medium text-white sm:text-xl">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>
          <p className="mt-4 text-sm text-white/80">
            <span className="font-semibold text-white">
              {testimonial.name}
            </span>
            , {testimonial.role}
          </p>
        </div>
        <div className="flex justify-center sm:justify-end">
          <span className="text-3xl font-bold text-white/90">
            {testimonial.company}
          </span>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 flex justify-center gap-2">
        {TESTIMONIALS.map((t, i) => (
          <button
            key={t.company}
            type="button"
            onClick={() => onChange(i)}
            aria-label={`Show ${t.company} testimonial`}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === active ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/60",
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function PartnerProgrammeSection() {
  const [active, setActive] = useState(0);

  return (
    <SectionFrame className="bg-[#F6F9FC]">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg bg-white p-12 shadow-[0px_18px_36px_-18px_rgba(0,0,0,0.1),0px_30px_45px_-30px_rgba(50,50,93,0.25)] sm:p-24">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-2"
          style={{
            background: "linear-gradient(91.53deg, #F47920 0%, #FF5996 100%)",
          }}
        />

        <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#0A0E27]">
          <Flag className="h-3.5 w-3.5 fill-[#0A0E27]" />
          AGILE LABS PARTNERS
        </div>

        <h2 className="mt-10 max-w-3xl text-3xl font-bold text-[#0A0E27] sm:text-4xl">
          Axpert&rsquo;s Partner Programme helps{" "}
          <span className="text-[#F47920]">growing businesses</span> build,
          launch, and scale faster
        </h2>

        <p className="mt-8 max-w-2xl text-base leading-7 text-[#0A0E27]/70">
          Designed for growing businesses that are just getting started,
          Axpert&rsquo;s Partner Programme gives founders access to
          technical resources, a focused community, and expert guidance to
          help accelerate delivery.
        </p>

        <div className="mt-8 flex items-center gap-6">
          <ContactSalesModal className={pillButtonClassName("primary")}>
            Apply now
            <PillArrow />
          </ContactSalesModal>
          <CalloutLink href={routes.FaqRoute.to}>FAQs</CalloutLink>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-10 lg:grid-cols-4">
          {PARTNER_FEATURES.map((feature) => (
            <div key={feature.title}>
              <h3 className="text-sm font-semibold text-[#0A0E27]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#0A0E27]/70">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <TestimonialCarousel active={active} onChange={setActive} />
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.company}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show ${t.company} testimonial`}
              className={cn(
                "transition-all duration-300",
                i === active ? "opacity-100" : "opacity-40 hover:opacity-70",
              )}
            >
              <span
                className="text-lg font-bold tracking-tight whitespace-nowrap transition-colors duration-300"
                style={{ color: i === active ? t.color : "#0A0E27" }}
              >
                {t.company}
              </span>
            </button>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
