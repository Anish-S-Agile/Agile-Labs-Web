import { useState } from "react";
import { motion } from "motion/react";
import { PillArrow, pillButtonClassName } from "./Buttons";
import { LogoLoop, type LogoLoopItem } from "./LogoLoop";
import { SignupModal } from "./SignupModal";

const CLIENT_FILES: { file: string; name: string }[] = [
  { file: "kavery.jpg", name: "Kauvery Hospital" },
  { file: "prince.jpg", name: "Prince Pharma" },
  { file: "alt.jpg", name: "Al Turki Enterprises" },
  { file: "quess.jpg", name: "Quess Corp" },
  { file: "metro-bangalore.jpg", name: "BMRCL" },
  { file: "allsec.jpg", name: "Allsec Technologies" },
  { file: "goa.jpg", name: "Government of Goa" },
  { file: "rajasthan.jpg", name: "Government of Rajasthan" },
  { file: "gi-1.jpg", name: "GI" },
  { file: "cry.jpg", name: "CRY" },
  { file: "west.jpg", name: "West" },
  { file: "bnb.png", name: "BNB" },
  { file: "mylabs.jpg", name: "MY Labs" },
  { file: "pentagon.jpg", name: "Pentagon" },
];

function ClientLogo({ file, name }: { file: string; name: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) return <>{name}</>;

  return (
    <img
      src={`/assets/logos/${file}`}
      alt={name}
      draggable={false}
      className="h-8 w-auto object-contain"
      onError={() => setFailed(true)}
    />
  );
}

const CLIENT_LOGOS: LogoLoopItem[] = CLIENT_FILES.map(({ file, name }) => ({
  node: <ClientLogo file={file} name={name} />,
  title: name,
}));

export function Hero() {
  return (
    <section className="dark relative isolate w-full overflow-hidden bg-[#050d18] text-white">
      {/* Video background + the two gradient overlays */}
      <video
        className="absolute inset-0 -z-20 h-full w-full origin-top-left scale-[1.2] object-cover opacity-70"
        src="/assets/header-video.mp4"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#050d18]/90 via-[#050d18]/55 to-transparent" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#050d18]/50 via-transparent to-[#050d18]" />
      <div aria-hidden="true" className="absolute -top-32 -right-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#F47920]/15 blur-3xl" />

      <div className="mx-auto flex min-h-[88vh] max-w-[88rem] flex-col justify-center px-6 pt-36 pb-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">
            India's first US-patented, low-code platform.
          </p>
          <h1 className="mt-5 text-5xl leading-[1.02] font-bold tracking-tight text-white md:text-7xl">
            Build your <span className="bg-gradient-to-r from-[#F47920] to-[#FFB070] bg-clip-text text-transparent">enterprise future</span>
          </h1>
          <p className="mt-6 text-lg font-medium text-gray-200 sm:text-xl">
            Unified. Scalable. Enterprise-proven.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-300">
            Build enterprise apps up to 50% faster and deliver real impact —
            trusted by governments, hospitals, and banks across 30+ countries,
            with no coding expertise required.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <SignupModal className={pillButtonClassName("primary", "!border-[#F47920] px-6 py-3")}>
              Schedule a demo
              <PillArrow />
            </SignupModal>
            <SignupModal className={pillButtonClassName("dark", "!border-white/40 !bg-none !bg-white/10 !text-white px-6 py-3 !shadow-none backdrop-blur-md hover:!bg-white/20")}>
              Start free
              <PillArrow />
            </SignupModal>
          </div>
        </motion.div>
      </div>

      {/* Glass client strip overlapping the bottom of the hero */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative z-20 w-full"
      >
        <div className="border-y border-white/15 bg-white/[0.06] py-7 backdrop-blur-md">
          <LogoLoop
            logos={CLIENT_LOGOS}
            speed={60}
            direction="left"
            logoHeight={32}
            gap={64}
            pauseOnHover
            ariaLabel="Agile Labs clients"
            className="text-lg font-semibold tracking-tight text-white [&_.logoloop__node]:whitespace-nowrap"
          />
        </div>
      </motion.div>
    </section>
  );
}
