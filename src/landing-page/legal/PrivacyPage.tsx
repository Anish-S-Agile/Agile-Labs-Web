import { Footer } from "../components/Footer";
import { SectionFrame } from "../components/SectionFrame";

export function PrivacyPage() {
  return (
    <div className="bg-background text-foreground">
      <main className="isolate">
        <SectionFrame first contentClassName="max-w-3xl">
          <p className="text-muted-foreground text-sm">Last updated: September 2026</p>
          <h1 className="text-foreground mt-3 text-4xl font-semibold tracking-tight">
            Privacy Policy
          </h1>

          <div className="prose prose-neutral dark:prose-invert mt-10 max-w-none">
            <p>
              Agile Labs ("we", "us") builds Axpert, a low-code platform for
              enterprise applications. This policy explains, at a high level,
              what information we collect and how we use it. It is a
              placeholder pending final legal review and does not yet
              constitute our complete or binding privacy policy.
            </p>

            <h2>Information we collect</h2>
            <p>
              Account details you provide when you sign up (name, email, and
              company information), usage data from your interactions with
              our site and product, and information you submit through
              contact and application forms.
            </p>

            <h2>How we use it</h2>
            <p>
              To provide and improve Axpert, respond to inquiries, and — where
              you've agreed to it — send product and company updates. We do
              not sell your personal information.
            </p>

            <h2>Data retention and security</h2>
            <p>
              We retain data for as long as needed to provide our services and
              meet legal obligations, and apply role-based access control and
              encryption in line with the same standards Axpert offers its
              customers.
            </p>

            <h2>Contact us</h2>
            <p>
              For questions about this policy or your data, reach out through
              our contact form and our team will respond.
            </p>
          </div>
        </SectionFrame>
      </main>
      <Footer />
    </div>
  );
}
