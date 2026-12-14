import { Expand } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../../client/components/ui/dialog";
import {
  GradientBorderOverlay,
  handleGradientBorderMouseMove,
} from "../components/GradientBorderCard";
import { SectionFrame } from "../components/SectionFrame";

interface BentoCardSpec {
  title: string;
  slug: string;
}

const CARDS: BentoCardSpec[] = [
  { title: "Agile Tech Architecture", slug: "agile-tech-architecture" },
  { title: "Axpert Tech Architecture", slug: "axpert-tech-architecture" },
  { title: "Axpert Core", slug: "axpert-core" },
  { title: "Data Structures in Axpert", slug: "data-structures-in-axpert" },
  { title: "High Level Features", slug: "high-level-features" },
  { title: "Axpert Dev Cycle", slug: "axpert-dev-cycle" },
];

export function ProductBentoSection({ id }: { id?: string }) {
  return (
    <SectionFrame id={id} tone="dark">
      <div className="max-w-3xl">
        <img src="/assets/Axpert.png" alt="Axpert" className="h-12 w-auto sm:h-14" />
        <p className="mt-6 text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">
          Low-code application platform
        </p>
        <p className="mt-3 text-2xl leading-snug sm:text-3xl">
          <span className="font-semibold text-white">
            One platform, every application model.{" "}
          </span>
          <span className="font-normal text-gray-300">
            Configure workflows, data, and access controls — designed to work
            individually or together across any industry.
          </span>
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {CARDS.map((card, i) => (
          <BentoCard key={card.slug} {...card} index={i} />
        ))}
      </div>
    </SectionFrame>
  );
}

function BentoCard({
  title,
  slug,
  index,
}: BentoCardSpec & { index: number }) {
  const reduce = useReducedMotion();
  const src = `/assets/products/${slug}.png`;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            onMouseMove={handleGradientBorderMouseMove}
            aria-label={`View ${title} full size`}
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-left shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20"
          >
            <div className="flex items-center justify-between px-2 pt-1 pb-3">
              <h3 className="text-base font-semibold text-white sm:text-lg">
                {title}
              </h3>
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#F47920] opacity-80 transition-opacity group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                View full size
              </span>
            </div>
            <div className="overflow-hidden rounded-xl bg-white">
              <img
                src={src}
                alt={title}
                loading="lazy"
                className="block aspect-video h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <GradientBorderOverlay />
          </button>
        </DialogTrigger>
        <DialogContent className="max-w-[min(96vw,1400px)] gap-3 border-white/10 bg-[#0A0E27] p-4 text-white sm:p-6">
          <DialogTitle className="text-lg font-semibold text-white">
            {title}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Full-size diagram: {title}
          </DialogDescription>
          <div data-lenis-prevent className="max-h-[80vh] overflow-auto rounded-lg bg-white">
            <img src={src} alt={title} className="block h-auto w-full" />
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
