import { ArrowRight, Check } from "lucide-react";
import { motion } from "motion/react";
import { Footer } from "../components/Footer";
import { FooterCtaSection } from "../components/FooterCtaSection";
import { ScrollReveal } from "../components/ScrollReveal";
import { SectionFrame } from "../components/SectionFrame";
import { AxiSection } from "./AxiSection";
import { ConnectumSection } from "./ConnectumSection";
import { ProductBentoSection } from "./ProductBentoSection";

const PRODUCTS = [
  {
    id: "axpert",
    name: "Axpert",
    logo: "/assets/Axpert.png",
    tagline: "The low-code platform",
    body: "Build your own enterprise applications with forms, workflows and access rules, without heavy coding.",
  },
  {
    id: "axi",
    name: "Axi",
    logo: "/assets/axi/AXI_LOGO_AXPERT.png",
    tagline: "The ready-to-use ERP",
    body: "Buying, selling, stock and accounts in one connected system, with an AI assistant built in.",
  },
  {
    id: "connectum",
    name: "Connectum",
    logo: "/assets/connectum/connectum_logo_blue.png",
    tagline: "The business chat and workspace",
    body: "Messages, approvals, forms and AI in one place, with one account for every organisation you work with.",
  },
];

const COMPARE: { label: string; values: [string, string, string] }[] = [
  { label: "What it is", values: ["A platform to build your own apps", "A complete ERP, ready to use", "A chat and workspace for teams"] },
  { label: "Best when you want to", values: ["Create custom applications fast", "Run buying, selling, stock and finance", "Get approvals and work done in conversations"] },
  { label: "Built with low-code", values: ["It is the low-code core", "Yes, on the Axpert core", "Works alongside Axpert and Axi"] },
  { label: "AI assistant", values: ["Available in your apps", "AxiBot on live ERP data", "AI agents set up by your admin"] },
];

export function ProductsPage() {
  return (
    <div className="bg-background text-foreground">
      <main className="isolate">
        <section className="dark relative isolate w-full overflow-hidden bg-[#050d18] text-white">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_80%_0%,rgba(244,121,32,0.22),transparent_70%),radial-gradient(50%_50%_at_0%_100%,rgba(26,111,196,0.22),transparent_70%)]" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[88rem] px-6 pt-36 pb-20 text-center lg:px-8"
          >
            <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">Products</p>
            <h1 className="mx-auto mt-5 max-w-3xl text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Three products.{" "}
              <span className="bg-gradient-to-r from-[#F47920] to-[#FFB070] bg-clip-text pb-1 text-transparent">One family.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
              Build with Axpert, run your business on Axi, and keep your teams moving in Connectum.
            </p>

            <div className="mt-12 grid gap-5 text-left md:grid-cols-3">
              {PRODUCTS.map((p, i) => (
                <motion.a
                  key={p.id}
                  href={`#${p.id}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.25 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="group rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47920]/50"
                >
                  <span className="flex h-14 items-center">
                    <img src={p.logo} alt={p.name} className="max-h-12 w-auto object-contain" />
                  </span>
                  <h2 className="mt-4 text-lg font-bold">{p.tagline}</h2>
                  <p className="mt-2 text-sm leading-6 text-white/65">{p.body}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#F47920]">
                    Explore {p.name}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </section>

        <ProductBentoSection id="axpert" />
        <AxiSection id="axi" />
        <ConnectumSection id="connectum" />

        <SectionFrame contentClassName="py-16 sm:py-24">
          <ScrollReveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F47920]">Not sure where to start?</p>
            <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Which product is right for you?</h2>
          </ScrollReveal>
          <ScrollReveal delayMs={100}>
            <div className="border-border mt-10 overflow-x-auto rounded-2xl border">
              <table className="w-full min-w-[40rem] text-left text-sm">
                <thead>
                  <tr className="bg-[#0A0E27] text-white">
                    <th className="p-4 font-semibold" />
                    {PRODUCTS.map((p) => (
                      <th key={p.id} className="p-4 font-semibold">{p.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map((row, r) => (
                    <tr key={row.label} className={r % 2 ? "bg-[#F6F9FC]" : "bg-white"}>
                      <th className="text-foreground p-4 font-semibold">{row.label}</th>
                      {row.values.map((v) => (
                        <td key={v} className="text-muted-foreground p-4">
                          <span className="flex gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F47920]" />
                            {v}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </SectionFrame>

        <FooterCtaSection />
      </main>
      <Footer />
    </div>
  );
}
