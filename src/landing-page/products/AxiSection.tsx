import {
  ArrowUpRight, Bot, Boxes, Calculator, Landmark, PieChart, ShoppingCart, SquareTerminal, Truck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ScrollReveal } from "../components/ScrollReveal";
import { SectionFrame } from "../components/SectionFrame";

// Module names and descriptions are taken from the product's own site (axi-global.com/modules).
const MODULES = [
  { icon: Bot, title: "AxiBot", tag: "AI assistant", body: "Ask questions in plain language and get answers from your live ERP data: stock, finance, customers and documents." },
  { icon: SquareTerminal, title: "Axi Command Line", tag: "Fast navigation", body: "Type what you need, like “View trial balance” or “Create purchase order”, and jump straight there. No digging through menus." },
  { icon: Truck, title: "Procure to Pay", tag: "Buying", body: "From request for quotation and purchase order to goods received and vendor bill matching, in one flow." },
  { icon: ShoppingCart, title: "Order to Cash", tag: "Selling", body: "Customer orders, delivery, invoicing and payment collection, with multi-currency and flexible price lists." },
  { icon: Landmark, title: "Financial Accounting", tag: "Finance", body: "Ledgers, trial balance, profit & loss and balance sheet, with vouchers posted automatically from sales, purchases and payments." },
  { icon: Boxes, title: "Inventory Management", tag: "Stock", body: "Multi-store stock, transfers, batch and serial tracking, and stock valuation that updates itself." },
  { icon: PieChart, title: "Cost Centres & Analysis", tag: "Control", body: "Spread departmental overheads and see where the money goes, by team, branch or business unit." },
  { icon: Calculator, title: "Accounts Payable & Receivable", tag: "Cash", body: "Customer receipts and supplier payments, advances and settlements against invoices, in multiple currencies." },
];

const BENEFITS = [
  "New forms, fields and approval rules set up in-house, in days",
  "One connected system: sales, stock, production and finance update together",
  "Changes are additive, so low-code structures don\u2019t fight each other",
  "Analytics, search and 360\u00b0 record views built into every record",
];

export function AxiSection({ id }: { id?: string }) {
  return (
    <SectionFrame id={id} className="bg-[#F6F9FC]" contentClassName="py-20 sm:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <ScrollReveal>
          <img src="/assets/axi/AXI_LOGO_AXPERT.png" alt="Axi" className="h-16 w-auto sm:h-20" />
          <p className="mt-6 text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">Enterprise intelligence platform</p>
          <h2 className="text-foreground mt-3 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
            The one ERP that goes as deep as enterprise-grade systems.
          </h2>
          <p className="text-muted-foreground mt-5 max-w-xl text-lg leading-8">
            Axi gives you the depth of a big-name ERP without the cost or the cage. It is simple, intuitive and built on Axpert&rsquo;s US-patented low-code core.
          </p>
          <ul className="mt-6 space-y-3">
            {BENEFITS.map((b) => (
              <li key={b} className="text-foreground flex gap-3 text-sm leading-6">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F47920]" />
                {b}
              </li>
            ))}
          </ul>
          <a
            href="https://axi-global.com/"
            target="_blank"
            rel="noreferrer"
            className="group mt-8 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#F47920] to-[#FF9A4D] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(244,121,32,0.9)] transition-all duration-300 hover:-translate-y-0.5"
          >
            Visit Axi
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </ScrollReveal>

        <ScrollReveal delayMs={120}>
          <ModuleSlider />
        </ScrollReveal>
      </div>

    </SectionFrame>
  );
}

function ModuleSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % MODULES.length), 3200);
    return () => clearInterval(t);
  }, [paused]);
  const m = MODULES[i];
  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-border mx-auto max-w-md rounded-3xl border bg-white p-8 shadow-xl"
    >
      <p className="text-muted-foreground mb-4 text-xs font-semibold tracking-widest uppercase">What&rsquo;s inside Axi</p>
      <div className="min-h-[15rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={m.title}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F47920] to-[#FF9A4D] text-white shadow-lg">
              <m.icon className="h-7 w-7" />
            </span>
            <p className="mt-5 text-[11px] font-bold tracking-widest text-[#F47920] uppercase">{m.tag}</p>
            <h3 className="text-foreground mt-1 text-2xl font-bold">{m.title}</h3>
            <p className="text-muted-foreground mt-3 text-base leading-7">{m.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {MODULES.map((x, n) => (
          <button
            key={x.title}
            type="button"
            aria-label={x.title}
            onClick={() => setI(n)}
            className={`h-2 rounded-full transition-all duration-300 ${n === i ? "w-6 bg-[#F47920]" : "w-2 bg-gray-300"}`}
          />
        ))}
      </div>
    </div>
  );
}
