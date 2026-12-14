import {
  ArrowUpRight, Bot, CheckCheck, FileText, Hash, Lock, MessagesSquare, QrCode, Rss, ShieldCheck, Table2, Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ScrollReveal } from "../components/ScrollReveal";
import { SectionFrame } from "../components/SectionFrame";

// Only capabilities the product documentation marks as built.
const FEATURES = [
  { icon: MessagesSquare, title: "Chat that gets work done", body: "Direct messages, groups and host channels, with voice notes, photos, files and reactions." },
  { icon: CheckCheck, title: "Approvals in the chat", body: "Approve, reject with a reason, or return to sender, in multi-step chains that follow your reporting lines." },
  { icon: FileText, title: "Forms inside conversations", body: "Fill in and submit lite forms right in the chat, or build your own with a simple form builder." },
  { icon: Hash, title: "# commands", body: "Type # to start a chat, open a form, view data or ask the AI. Suggestions show only what you are allowed to do." },
  { icon: Bot, title: "AI assistant and agents", body: "Admin-set AI helpers that can search your messages, draft forms, show data and prepare tasks." },
  { icon: Users, title: "One account, many enterprises", body: "Use one login for every organisation you work with, as an employee in one and a customer in another." },
  { icon: Rss, title: "My Workspace feed", body: "Messages, approvals, tickets, reminders and announcements gathered in one live feed." },
  { icon: Table2, title: "Smart View and reports", body: "Search, filter, chart and save views of your data, and download it when you need it." },
  { icon: QrCode, title: "QR connect and invite links", body: "Join an organisation or connect with a person by scanning a code or opening an invite." },
  { icon: Lock, title: "Optional end-to-end encryption", body: "Seal direct chats, groups and personal space so the server only carries scrambled messages. Switched on per deployment." },
  { icon: ShieldCheck, title: "Open or strict modes", body: "Let everyone message freely, or require an accepted invitation and approval before people can talk." },
];

export function ConnectumSection({ id }: { id?: string }) {
  return (
    <SectionFrame id={id} tone="dark" contentClassName="py-20 sm:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <ScrollReveal>
          <span className="inline-flex rounded-2xl bg-white p-3 shadow-lg">
            <img src="/assets/connectum/connectum_logo_blue.png" alt="Connectum" className="h-14 w-14 object-contain" />
          </span>
          <p className="mt-6 text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">Business chat and workspace</p>
          <h2 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Connectum: one account for every enterprise you work with.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-gray-300">
            A real-time business chat where messages, approvals, forms and an AI assistant live together, so work moves forward right where the conversation happens.
          </p>
          <a
            href="https://connectum.app/"
            target="_blank"
            rel="noreferrer"
            className="group mt-8 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#F47920] to-[#FF9A4D] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(244,121,32,0.9)] transition-all duration-300 hover:-translate-y-0.5"
          >
            Open Connectum
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </ScrollReveal>

        <ScrollReveal delayMs={120}>
          <FeatureSlider />
        </ScrollReveal>
      </div>
    </SectionFrame>
  );
}

function FeatureSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % FEATURES.length), 3200);
    return () => clearInterval(t);
  }, [paused]);
  const f = FEATURES[i];
  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative mx-auto max-w-md rounded-3xl border border-white/10 bg-white/[0.05] p-8 backdrop-blur-md"
    >
      <div aria-hidden="true" className="absolute inset-0 rounded-3xl bg-[radial-gradient(60%_60%_at_50%_0%,rgba(26,111,196,0.35),transparent_70%)]" />
      <div className="relative min-h-[15rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={f.title}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1A6FC4] to-[#4A9BE8] text-white shadow-lg">
              <f.icon className="h-7 w-7" />
            </span>
            <h3 className="mt-5 text-2xl font-bold text-white">{f.title}</h3>
            <p className="mt-3 text-base leading-7 text-white/70">{f.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="relative mt-4 flex flex-wrap justify-center gap-2">
        {FEATURES.map((x, n) => (
          <button
            key={x.title}
            type="button"
            aria-label={x.title}
            onClick={() => setI(n)}
            className={`h-2 rounded-full transition-all duration-300 ${n === i ? "w-6 bg-[#F47920]" : "w-2 bg-white/30"}`}
          />
        ))}
      </div>
    </div>
  );
}
