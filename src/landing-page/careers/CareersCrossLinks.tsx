import {
  GradientBorderOverlay,
  handleGradientBorderMouseMove,
} from "../components/GradientBorderCard";
import { SectionFrame } from "../components/SectionFrame";

export function CareersCrossLinks({
  principlesId,
  cultureId,
  rolesId,
}: {
  principlesId: string;
  cultureId: string;
  rolesId: string;
}) {
  const cards = [
    {
      title: "How we work",
      description: "The three principles that guide every team at Agile Labs.",
      linkText: "Read our principles",
      href: `#${principlesId}`,
      icon: (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
          <path d="M2 8h12M8 2v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      title: "Life at Agile Labs",
      description: "See the products and industries our teams build for every day.",
      linkText: "Stay curious",
      href: `#${cultureId}`,
      icon: (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="5.5" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M2 14c0-3 2.5-5 6-5s6 2 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: "Open roles",
      description: "Browse every open position across engineering, product, and beyond.",
      linkText: "View open roles",
      href: `#${rolesId}`,
      icon: (
        <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
          <rect x="1" y="4.5" width="14" height="9.5" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 4.5V3a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 11 3v1.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
    },
  ];

  return (
    <SectionFrame>
      <div className="grid gap-6 sm:grid-cols-3">
        {cards.map((card) => (
          <a
            key={card.title}
            href={card.href}
            onMouseMove={handleGradientBorderMouseMove}
            className="group border-border bg-card relative overflow-hidden rounded-lg border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <GradientBorderOverlay />
            <div className="border-border flex h-10 w-10 items-center justify-center rounded-lg border text-[#F47920] transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-110 group-hover:rotate-6 group-hover:border-[#F47920] group-hover:bg-[#F47920]/10">
              {card.icon}
            </div>
            <h3 className="text-foreground mt-4 text-base font-semibold">{card.title}</h3>
            <p className="text-muted-foreground mt-2 text-sm leading-6">
              {card.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#F47920]">
              {card.linkText}
              <svg
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                <path d="M0.5 5.5h7" />
                <path d="M1.5 1.5l4 4-4 4" />
              </svg>
            </span>
          </a>
        ))}
      </div>
    </SectionFrame>
  );
}
