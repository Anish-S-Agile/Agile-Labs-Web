import { motion } from "motion/react";
import { PillArrow, pillButtonClassName } from "../../components/Buttons";
import { ContactSalesModal } from "../../components/ContactSalesModal";
import { HeroAssistantCard } from "./HeroAssistantCard";
import { HeroSummaryCard } from "./HeroSummaryCard";
import { industrySolutions } from "../industries/industrySolutions";

// Reuse the already-approved healthcare copy from industrySolutions.ts
// rather than writing a second, divergent version of the same claims.
const healthcare = industrySolutions.find((s) => s.slug === "healthcare")!;

export function HealthcareHero() {
  return (
    <section className="dark relative isolate w-full overflow-hidden bg-[#050d18] text-white">
      <video
        className="absolute inset-0 -z-20 h-full w-full origin-top-left scale-[1.2] object-cover opacity-50"
        src="/assets/header-video.mp4"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#050d18]/95 via-[#050d18]/70 to-[#050d18]/30" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#050d18]/40 via-transparent to-[#050d18]" />
      <div aria-hidden="true" className="absolute -top-32 -right-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#F47920]/20 blur-3xl" />

      <div className="mx-auto grid max-w-[88rem] items-center gap-12 px-6 pt-36 pb-24 sm:pb-32 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">
            {healthcare.tagline}
          </p>
          <h1 className="mt-5 text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {healthcare.heroHeadline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
            {healthcare.description}
          </p>
          <div className="mt-9">
            <ContactSalesModal className={pillButtonClassName("primary", "px-7 py-3")}>
              Contact sales
              <PillArrow />
            </ContactSalesModal>
          </div>
        </motion.div>

        {/* Animated product mock — typed question, then the reply and the
            discharge summary reveal in sequence. */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden h-[440px] lg:block"
        >
          <div aria-hidden="true" className="absolute inset-6 rounded-3xl bg-white/5 blur-2xl" />
          <div className="absolute top-0 left-0 h-[300px] w-[78%] drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)]">
            <HeroAssistantCard />
          </div>
          <div className="absolute right-0 bottom-0 z-10 h-[320px] w-[58%] drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)]">
            <HeroSummaryCard />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
