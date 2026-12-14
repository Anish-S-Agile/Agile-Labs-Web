import { Footer } from "../components/Footer";
import { SectionFrame } from "../components/SectionFrame";

export function LicencesPage() {
  return (
    <div className="bg-background text-foreground">
      <main className="isolate">
        <SectionFrame first contentClassName="max-w-3xl">
          <p className="text-muted-foreground text-sm">Last updated: September 2026</p>
          <h1 className="text-foreground mt-3 text-4xl font-semibold tracking-tight">
            Licences
          </h1>

          <div className="prose prose-neutral dark:prose-invert mt-10 max-w-none">
            <p>
              This page summarises the licensing terms under which Axpert is
              made available, and acknowledges the open-source software used
              to build it. It is a placeholder pending final legal review.
            </p>

            <h2>Axpert licence</h2>
            <p>
              Axpert is licensed to customers under a commercial subscription
              agreement covering the deployment model (cloud, private cloud,
              or on-premise) selected at purchase. Contact our sales team for
              the full agreement.
            </p>

            <h2>Third-party and open-source software</h2>
            <p>
              This site and the Axpert platform incorporate open-source
              software, including React, Prisma, and other packages listed in
              our public dependency manifests. Each retains its original
              licence.
            </p>

            <h2>Trademarks</h2>
            <p>
              "Agile Labs" and "Axpert" are trademarks of Agile Labs. Other
              names may be trademarks of their respective owners.
            </p>
          </div>
        </SectionFrame>
      </main>
      <Footer />
    </div>
  );
}
