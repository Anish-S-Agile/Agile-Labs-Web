import { Card, CardTitle, CardDescription } from "../../client/components/ui/card";
import { SectionTitle } from "./SectionTitle";

interface Testimonial {
  name: string;
  role: string;
  avatarSrc: string;
  socialUrl: string;
  quote: string;
}

export function Testimonials({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  // Rendered twice so the track can loop seamlessly; the copy is hidden from assistive tech.
  const loop = [...testimonials, ...testimonials];
  return (
    <>
      <SectionTitle title="What our customers say" />

      <div className="testimonial-marquee-mask relative z-10 -mx-6 overflow-hidden px-6 py-4 lg:-mx-8 lg:px-8">
        <div className="testimonial-marquee-track flex w-max gap-6">
          {loop.map((testimonial, idx) => (
            <Card
              key={idx}
              aria-hidden={idx >= testimonials.length}
              className="flex w-[19rem] shrink-0 flex-col gap-4 p-6 transition-shadow duration-300 hover:shadow-lg sm:w-[21rem]"
            >
              <TestimonialAttribution testimonial={testimonial} />
              <blockquote>
                <p className="text-sm leading-6 italic">{testimonial.quote}</p>
              </blockquote>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}

function TestimonialAttribution({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  const hasProfileLink = Boolean(
    testimonial.socialUrl && testimonial.socialUrl !== "#",
  );

  const content = (
    <>
      <img
        src={testimonial.avatarSrc}
        loading="lazy"
        alt={`${testimonial.name}'s avatar`}
        className="ring-border/20 group-hover:ring-primary/30 h-10 w-10 shrink-0 rounded-full bg-white object-contain p-1 ring-2 transition-all duration-200"
      />
      <div className="min-w-0 flex-1">
        <CardTitle className="group-hover:text-card-foreground truncate text-sm font-semibold transition-colors duration-200">
          {testimonial.name}
        </CardTitle>
        <CardDescription className="truncate text-xs">
          {testimonial.role}
        </CardDescription>
      </div>
    </>
  );

  if (!hasProfileLink) {
    return (
      <div className="flex w-full items-center gap-x-3">{content}</div>
    );
  }

  return (
    <a
      href={testimonial.socialUrl}
      target="_blank"
      rel="noreferrer"
      className="group flex w-full items-center gap-x-3 transition-all duration-200 hover:opacity-80"
    >
      {content}
    </a>
  );
}
