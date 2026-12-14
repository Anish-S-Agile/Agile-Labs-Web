import { Footer } from "../components/Footer";
import { FooterCtaSection } from "../components/FooterCtaSection";
import { SectionFrame } from "../components/SectionFrame";
import { PartnerNetworkSection } from "../solutions/PartnerNetworkSection";
import { PartnerProgrammeSection } from "../solutions/PartnerProgrammeSection";

export function PartnerProgramPage() {
  return (
    <div className="bg-background text-foreground">
      <main className="isolate">
        <SectionFrame first contentClassName="text-center">
          <p className="text-sm font-semibold tracking-wide text-[#F47920] uppercase">
            Partners
          </p>
          <h1 className="text-foreground mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Grow with the Agile Labs partner network.
          </h1>
          <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-lg leading-8">
            Technical resources, co-marketing support, and a certified
            partner ecosystem — for integrators, resellers, and OEMs alike.
          </p>
        </SectionFrame>

        <PartnerProgrammeSection />
        <PartnerNetworkSection />

        <FooterCtaSection />
      </main>
      <Footer />
    </div>
  );
}
