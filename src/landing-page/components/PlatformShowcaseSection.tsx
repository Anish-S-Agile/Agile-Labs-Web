import { SectionFrame } from "./SectionFrame";

/**
 * The platform screenshot that used to sit at the bottom of the Hero —
 * relocated here (just above the closing CTA/Footer) now that the Hero has
 * its own video background and no longer needs a static image too.
 */
export function PlatformShowcaseSection() {
  return (
    <SectionFrame tone="dark" contentClassName="px-16 py-20 sm:py-24 lg:px-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          See Axpert in action.
        </h2>
        <p className="text-muted-foreground mt-3 text-lg leading-7">
          One platform view across every application you run.
        </p>
      </div>
      <div className="-mx-16 mt-12 overflow-hidden">
        <img
          src="/assets/header-image.jpg"
          alt="Axpert platform overview"
          className="h-auto w-full object-cover"
        />
      </div>
    </SectionFrame>
  );
}
