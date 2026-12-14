import { PillArrow, pillButtonClassName } from "./Buttons";
import { SectionFrame } from "./SectionFrame";
import { SignupModal } from "./SignupModal";

export function HomeDualCtaSection() {
  return (
    <SectionFrame tone="dark" contentClassName="py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F47920]/20 blur-3xl" />

      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Get started{" "}
          <span className="bg-gradient-to-r from-[#F47920] to-[#FFB070] bg-clip-text pb-2 text-transparent">for free.</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-8 text-white/70 sm:text-xl">
          Create an account instantly and start building on Axpert in
          minutes — no sales call required.
        </p>
        <div className="mt-10">
          <SignupModal className={pillButtonClassName("primary", "px-10 py-4 text-base")}>
            Start free
            <PillArrow />
          </SignupModal>
        </div>
      </div>
    </SectionFrame>
  );
}
