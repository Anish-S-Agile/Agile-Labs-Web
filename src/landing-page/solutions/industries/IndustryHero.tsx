import { motion } from "motion/react";
import { PillArrow, pillButtonClassName } from "../../components/Buttons";
import { ContactSalesModal } from "../../components/ContactSalesModal";
import { SignupModal } from "../../components/SignupModal";
import { FlowArt, sectorWords } from "./IndustryArt";
import type { IndustryLogo } from "./industrySolutions";

export function IndustryHero({
  slug,
  name,
  tagline,
  heroHeadline,
  description,
  logos,
}: {
  slug: string;
  name: string;
  tagline: string;
  heroHeadline: string;
  description: string;
  logos: IndustryLogo[];
}) {
  const words = sectorWords(slug);
  return (
    <section className="dark relative isolate w-full overflow-hidden bg-[#0A0E27] text-white">
      <video className="absolute inset-0 -z-20 h-full w-full origin-top-left scale-[1.2] object-cover opacity-40" src="/assets/header-video.mp4" autoPlay loop muted playsInline aria-hidden="true" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0A0E27]/70 via-[#0A0E27]/60 to-[#0A0E27]" />
      <div aria-hidden="true" className="absolute -top-24 left-1/4 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#F47920]/15 blur-3xl" />

      <div className="mx-auto grid max-w-[88rem] items-center gap-12 px-6 pt-36 pb-16 lg:grid-cols-2 lg:px-8">
        <motion.div className="min-w-0" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">{tagline}</p>
          <h1 className="mt-5 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl">{heroHeadline}</h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg">{description}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ContactSalesModal className={pillButtonClassName("primary", "px-8 py-3.5")}>
              Contact sales
              <PillArrow />
            </ContactSalesModal>
            <SignupModal className="group inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors duration-300 hover:text-[#F47920]">
              Get started free
              <PillArrow />
            </SignupModal>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="relative min-w-0">
          <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] bg-[#F47920]/15 blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] p-3 backdrop-blur-md">
            <p className="px-3 pt-2 pb-3 text-sm font-semibold text-white">What Axpert does for {name.toLowerCase()}</p>
            <div className="text-[#0A0E27] [&_p]:!text-[#C85C0A] [&_.text-foreground]:!text-[#0A0E27] overflow-hidden rounded-2xl">
              <FlowArt w={words} />
            </div>
            <p className="px-3 pt-3 pb-1 text-xs leading-5 text-white/65">
              A typical task moves through each step on its own — no emails, no paper, no re-typing.
            </p>
          </div>
        </motion.div>
      </div>

      {logos.length > 0 && (
        <div className="border-y border-white/15 bg-white/[0.06] py-6 backdrop-blur-md">
          <div className="mx-auto flex max-w-[88rem] flex-wrap items-center gap-x-10 gap-y-4 px-6 lg:px-8">
            <span className="text-sm font-medium text-white/70">Trusted by</span>
            {logos.map((l) => (
              <span key={l.name} className="rounded bg-white px-2.5 py-1.5">
                <img src={l.src} alt={l.name} className="h-7 w-auto object-contain" />
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
