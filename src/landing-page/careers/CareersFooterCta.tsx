import { CalloutLink, PillArrow, pillButtonClassName } from "../components/Buttons";
import { SectionFrame } from "../components/SectionFrame";
import { ApplyModal } from "./ApplyModal";

export function CareersFooterCta({ rolesId }: { rolesId: string }) {
  return (
    <SectionFrame tone="dark" contentClassName="py-16 sm:py-24">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-md">
          <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to build with us?
          </h2>
          <p className="text-muted-foreground mt-3 text-lg leading-7">
            Browse our open roles, or send us your resume and we&rsquo;ll
            reach out when there&rsquo;s a fit.
          </p>
          <div className="mt-6 flex items-center gap-6">
            <ApplyModal className={pillButtonClassName("primary")}>
              Send us your resume
              <PillArrow />
            </ApplyModal>
            <CalloutLink href={`#${rolesId}`}>View open roles</CalloutLink>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
