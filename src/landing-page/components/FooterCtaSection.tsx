import { CalloutLink, PillArrow, pillButtonClassName } from "./Buttons";
import { ContactSalesModal } from "./ContactSalesModal";
import { SectionFrame } from "./SectionFrame";

const FEATURES = [
  {
    title: "See what you'll pay",
    description:
      "Transparent per-seat and deployment pricing with no hidden fees.",
    linkText: "Pricing details",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3.2H4a2 2 0 0 0-2 2v5.59a2 2 0 0 0 .59 1.41l9.58 9.58a2 2 0 0 0 2.83 0l6.59-6.59a2 2 0 0 0 0-2.83Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="7.5" cy="7.5" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Start building",
    description:
      "Get up and running with Axpert in as little as 10 minutes.",
    linkText: "Integration options",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M8.5 8 4 12l4.5 4M15.5 8l4.5 4-4.5 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function FooterCtaSection() {
  return (
    <SectionFrame>
      <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-sm">
          <h2 className="text-foreground text-2xl font-semibold sm:text-3xl">
            Ready to get started?
          </h2>
          <p className="text-muted-foreground mt-3 text-lg leading-7">
            Create an account instantly, or contact us to design a custom
            package for your business.
          </p>
          <div className="mt-6">
            <ContactSalesModal className={pillButtonClassName("primary")}>
              Contact sales
              <PillArrow />
            </ContactSalesModal>
          </div>
        </div>

        <div className="flex flex-col gap-10 sm:flex-row sm:gap-16">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="group max-w-xs">
              <div className="border-border text-[#F47920] flex h-10 w-10 items-center justify-center rounded-lg border transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-110 group-hover:rotate-6 group-hover:border-[#F47920] group-hover:bg-[#F47920]/10 group-hover:shadow-[0_0_20px_rgba(244,121,32,0.35)]">
                {feature.icon}
              </div>
              <h4 className="text-foreground mt-4 text-base font-semibold">
                {feature.title}
              </h4>
              <p className="text-muted-foreground mt-2 text-sm leading-6">
                {feature.description}
              </p>
              <div className="mt-3">
                <CalloutLink href="#" hint={feature.title}>{feature.linkText}</CalloutLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
