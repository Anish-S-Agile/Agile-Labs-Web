import { FooterCtaSection } from "../components/FooterCtaSection";
import { Footer } from "../components/Footer";
import { SectionFrame } from "../components/SectionFrame";
import { FaqBrowser } from "./FaqBrowser";

export function FaqPage() {
  return (
    <div className="bg-background text-foreground">
      <main className="isolate">
        <SectionFrame first contentClassName="text-center">
          <p className="text-sm font-semibold tracking-wide text-[#F47920] uppercase">
            Support
          </p>
          <h1 className="text-foreground mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Frequently asked questions
          </h1>
          <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-lg leading-8">
            Search or browse by topic — from getting started to security and
            deployment.
          </p>
        </SectionFrame>

        <SectionFrame>
          <FaqBrowser />
        </SectionFrame>

        <FooterCtaSection />
      </main>
      <Footer />
    </div>
  );
}
