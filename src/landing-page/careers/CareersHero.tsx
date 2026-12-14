import { motion } from "motion/react";
import { PillArrow, pillButtonClassName } from "../components/Buttons";

const BADGES = ["30+ countries", "250+ enterprise clients", "20+ years engineering"];
const TEAM = ["sabarish", "dhurga", "jeyram", "unni", "pandi", "senthil"];

export function CareersHero({ rolesId }: { rolesId: string }) {
  return (
    <section className="dark relative isolate w-full overflow-hidden bg-[#050d18] text-white">
      <video className="absolute inset-0 -z-20 h-full w-full origin-top-left scale-[1.2] object-cover opacity-40" src="/assets/header-video.mp4" autoPlay loop muted playsInline aria-hidden="true" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#050d18]/95 via-[#050d18]/75 to-[#050d18]/40" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-[#050d18]" />
      <div aria-hidden="true" className="absolute -top-24 -right-16 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#F47920]/20 blur-3xl" />

      <div className="mx-auto grid max-w-[88rem] items-center gap-14 px-6 pt-36 pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">Careers at Agile Labs</p>
          <h1 className="mt-5 text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Build the platform the world&rsquo;s{" "}
            <span className="bg-gradient-to-r from-[#F47920] to-[#FFB070] bg-clip-text text-transparent">institutions run on.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
            Agile Labs makes Axpert — India&rsquo;s first US-patented low-code
            platform. Join the team building the infrastructure governments,
            hospitals, and banks trust to move faster, without limits.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href={`#${rolesId}`} className={pillButtonClassName("primary", "px-7 py-3")}>
              View open roles
              <PillArrow />
            </a>
            <a href="#principles" className={pillButtonClassName("secondary", "!border-white/40 !text-white px-7 py-3")}>
              How we work
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {BADGES.map((b) => (
              <span key={b} className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-md">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#F47920] align-middle" />
                {b}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="hidden lg:block">
          <div className="grid grid-cols-3 gap-4">
            {TEAM.map((name, i) => (
              <div key={name} className={`tile-bob overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-2xl backdrop-blur-md ${i % 2 ? "mt-8" : ""}`} style={{ animationDelay: `${i * 0.25}s` }}>
                <img src={`/assets/team/${name}.png`} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
