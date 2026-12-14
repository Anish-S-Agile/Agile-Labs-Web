import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Boxes,
  Cloud,
  Cpu,
  HelpCircle,
  Layers,
  Mail,
  MessagesSquare,
  Play,
  ScrollText,
  Search,
  Smartphone,
  Database,
  LayoutTemplate,
  Workflow,
  Rocket,
  User,
  GraduationCap,
  Code2,
} from "lucide-react";
import { Link as WaspRouterLink, routes } from "wasp/client/router";
import { PillArrow, pillButtonClassName } from "./components/Buttons";
import { ContactSalesModal } from "./components/ContactSalesModal";
import { ScrollReveal } from "./components/ScrollReveal";
import { SectionFrame } from "./components/SectionFrame";
import { guideCategories } from "./developerGuideContent";

const VIDEO_ID = "WEkSLnEKy5s";
const WIKI = "https://developer.agile-labs.com";

const footerLinkClassName = "font-medium text-[#F47920] transition-colors duration-300 hover:text-[#C85C0A]";

const allGuides = guideCategories.flatMap((category) => category.items);
const popularGuides = ["introduction", "create-a-form", "configuration-studio", "axpert-apis"]
  .map((slug) => allGuides.find((guide) => guide.slug === slug))
  .filter((guide): guide is (typeof allGuides)[number] => Boolean(guide));

// Only links that lead somewhere real: support/sales open the contact form.
const footerLinks = [
  { icon: HelpCircle, text: "Need help?", linkText: "Contact support", href: "#" },
  { icon: Mail, text: "Questions?", linkText: "Contact sales", href: "#" },
];

const CONTENTS = [
  { id: "introduction", label: "Introduction" },
  { id: "possibilities", label: "Possibilities with Axpert" },
  { id: "components", label: "Main components in Axpert" },
  { id: "concept", label: "Understanding the concept behind Axpert" },
];

const CONCEPT_CARDS = [
  { icon: Boxes, title: "Transaction structure (tstruct)", body: "The basic building block of Axpert: a collection of data elements along with business rules. Every form in Axpert is created as a tstruct." },
  { icon: Layers, title: "Maps", body: "Data flow from one structure to another is created as maps, by connecting data elements in the source structure to the target structure." },
  { icon: Cpu, title: "Scripts & procedures", body: "Special logic that needs to be attached along with data may be attached using Axpert scripts or database procedures and functions." },
  { icon: Cloud, title: "Core APIs", body: "Functionality created in Axpert is available as an API that third-party applications can consume — no extra work to publish it as web or REST services." },
];


const PLAIN_STEPS = [
  { icon: Database, title: "1. Describe your data", body: "Decide what you want to keep track of — customers, orders, patients, timesheets. In Axpert you simply list these things and their details. No database knowledge needed.", slug: "create-a-form", cta: "Create a form" },
  { icon: LayoutTemplate, title: "2. Get your screens", body: "Axpert turns that description into working screens: forms to enter information and lists and reports to view it. You arrange how they look.", slug: "iviews", cta: "Reports & lists" },
  { icon: Workflow, title: "3. Add rules & approvals", body: "Tell the app how your business works — calculations, checks, who approves what, who gets notified.", slug: "process-engine", cta: "Workflows" },
  { icon: Rocket, title: "4. Go live", body: "Your app runs in a web browser, on Windows and on mobile phones, and can connect to your other systems.", slug: "axpert-apis", cta: "Connect systems" },
];

const GLOSSARY = [
  ["Tstruct (transaction structure)", "A form, plus the rules behind it. The basic building block of every Axpert app."],
  ["Data container (DC)", "A block of related fields on a form — for example the 'customer details' block."],
  ["Iview", "A report or list that shows information saved through your forms."],
  ["Map", "A rule that sends information from one form to another automatically."],
  ["Process engine (PEG)", "The part that runs workflows — approvals, tasks and notifications."],
  ["API", "A doorway that lets other software talk to your app."],
  ["Axpert Instance (AxIns)", "One installed copy of Axpert on a server."],
  ["AxpertAppschema (AxAS)", "The private storage space for one application's data."],
];

const PATHS = [
  { icon: User, who: "I use apps built on Axpert", body: "Start with the introduction to see what Axpert apps can do.", slug: "introduction" },
  { icon: GraduationCap, who: "I want to build my first app", body: "Follow the guides in order — forms first, then fields and layouts.", slug: "create-a-form" },
  { icon: Code2, who: "I'm a developer connecting systems", body: "Go straight to the platform APIs and scripting guides.", slug: "axpert-apis" },
];

function VideoCard() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_30px_80px_-30px_rgba(244,121,32,0.45)]">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
          title="Axpert Introduction video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label="Play the Axpert introduction video"
          className="group absolute inset-0 h-full w-full"
        >
          <img
            src={`https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`}
            alt=""
            className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-[#0A0E27]/80 via-transparent to-transparent" />
          <span className="absolute top-1/2 left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F47920] text-white shadow-2xl ring-8 ring-[#F47920]/25 transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 h-8 w-8 fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}

export function DeveloperGuidePage() {
  const [query, setQuery] = useState("");

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return guideCategories;
    return guideCategories
      .map((category) => ({
        ...category,
        items: category.items.filter(
          (item) => item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q),
        ),
      }))
      .filter((category) => category.items.length > 0);
  }, [query]);

  return (
    <div className="bg-background text-foreground">
      <main className="isolate">
        {/* HERO */}
        <section className="dark relative isolate w-full overflow-hidden bg-[#050d18] text-white">
          <video
            className="absolute inset-0 -z-20 h-full w-full origin-top-left scale-[1.2] object-cover opacity-40"
            src="/assets/header-video.mp4"
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#050d18]/95 via-[#050d18]/75 to-[#050d18]/40" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-[#050d18]" />
          <div aria-hidden="true" className="absolute -top-24 right-0 -z-10 h-[26rem] w-[26rem] rounded-full bg-[#1A6FC4]/25 blur-3xl" />

          <div className="mx-auto grid max-w-[88rem] items-center gap-12 px-6 pt-36 pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">Developers</p>
              <h1 className="mt-5 max-w-3xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Everything you need to build, configure, and extend applications on{" "}
                <span className="bg-gradient-to-r from-[#F47920] to-[#FFB070] bg-clip-text text-transparent">Axpert.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
                Forms, data containers, automation, and the platform APIs that tie it all together.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <WaspRouterLink
                  to={routes.DeveloperGuideArticleRoute.to}
                  params={{ slug: guideCategories[0].items[0].slug }}
                  className={pillButtonClassName("primary", "px-7 py-3")}
                >
                  Get started
                  <PillArrow />
                </WaspRouterLink>
                <a href="#browse" className={pillButtonClassName("secondary", "!border-white/40 !text-white px-7 py-3")}>
                  Browse all guides
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block"
            >
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-6 shadow-2xl backdrop-blur-xl">
                <span className="text-[11px] font-bold tracking-widest text-[#F47920] uppercase">Popular guides</span>
                <div className="mt-4 flex flex-col">
                  {popularGuides.map((guide) => (
                    <WaspRouterLink
                      key={guide.slug}
                      to={routes.DeveloperGuideArticleRoute.to}
                      params={{ slug: guide.slug }}
                      className="group flex items-center justify-between border-b border-white/10 py-3 last:border-0"
                    >
                      <span>
                        <span className="block text-sm font-semibold text-white">{guide.name}</span>
                        <span className="block text-xs text-gray-400">{guide.description}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#F47920] transition-transform duration-300 group-hover:translate-x-1" />
                    </WaspRouterLink>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* VIDEO */}
        <SectionFrame tone="dark" contentClassName="py-16 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <ScrollReveal>
              <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">Welcome to the Developer&rsquo;s Guide</p>
              <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Watch the short Axpert introduction
              </h2>
              <p className="text-muted-foreground mt-4 text-base leading-7 sm:text-lg">
                A short Axpert Introduction video for you to check out before you dive in.
              </p>
            </ScrollReveal>
            <ScrollReveal delayMs={150}>
              <VideoCard />
            </ScrollReveal>
          </div>
        </SectionFrame>

        {/* PLAIN ENGLISH */}
        <SectionFrame contentClassName="py-16 sm:py-24">
          <ScrollReveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">New here? Start here</p>
              <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Axpert in plain English</h2>
              <p className="text-muted-foreground mt-4 text-base leading-7 sm:text-lg">
                Axpert is a low-code platform: you build business applications by describing your information and rules, instead of writing programs. You don&rsquo;t need to be a programmer to get started.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PLAIN_STEPS.map(({ icon: Icon, title, body, slug, cta }, i) => (
              <ScrollReveal key={title} delayMs={i * 100} className="h-full">
                <div className="group border-border bg-card relative flex h-full flex-col rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47920]/50 hover:shadow-[0_24px_50px_-24px_rgba(244,121,32,0.4)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#F47920] to-[#FF9A4D] text-white shadow-lg transition-transform duration-500 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-foreground mt-5 text-lg font-bold">{title}</h3>
                  <p className="text-muted-foreground mt-2 flex-1 text-sm leading-6">{body}</p>
                  <WaspRouterLink to={routes.DeveloperGuideArticleRoute.to} params={{ slug }} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F47920] hover:text-[#C85C0A]">
                    {cta} <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </WaspRouterLink>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <h3 className="text-foreground mt-20 text-2xl font-bold tracking-tight">Pick your path</h3>
          </ScrollReveal>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {PATHS.map(({ icon: Icon, who, body, slug }, i) => (
              <ScrollReveal key={who} delayMs={i * 100} className="h-full">
                <WaspRouterLink to={routes.DeveloperGuideArticleRoute.to} params={{ slug }} className="group flex h-full gap-4 rounded-2xl border border-[#0A0E27]/10 bg-gradient-to-br from-[#0A0E27] to-[#141B45] p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-1.5">
                  <Icon className="h-8 w-8 shrink-0 text-[#F47920]" />
                  <span>
                    <span className="block text-base font-bold">{who}</span>
                    <span className="mt-1 block text-sm text-white/70">{body}</span>
                  </span>
                </WaspRouterLink>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <h3 className="text-foreground mt-20 text-2xl font-bold tracking-tight">Words you will see, explained</h3>
          </ScrollReveal>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {GLOSSARY.map(([term, def], i) => (
              <ScrollReveal key={term} delayMs={(i % 2) * 80}>
                <div className="border-border bg-card rounded-xl border p-5">
                  <dt className="border-l-2 border-[#F47920] pl-3 text-sm font-bold text-[#C85C0A]">{term}</dt>
                  <dd className="text-muted-foreground mt-2 pl-3 text-sm leading-6">{def}</dd>
                </div>
              </ScrollReveal>
            ))}
          </dl>
        </SectionFrame>

        {/* LEARNING GUIDE */}
        <SectionFrame contentClassName="py-16 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[16rem_1fr]">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase">Contents</p>
              <ol className="border-border mt-4 flex flex-col border-l">
                {CONTENTS.map((c, i) => (
                  <li key={c.id}>
                    <a
                      href={`#${c.id}`}
                      className="text-muted-foreground -ml-px block border-l-2 border-transparent py-2 pl-4 text-sm transition-colors duration-300 hover:border-[#F47920] hover:text-[#F47920]"
                    >
                      {i + 1}. {c.label}
                    </a>
                  </li>
                ))}
              </ol>
            </aside>

            <div className="flex flex-col gap-20">
              <ScrollReveal>
                <section id="introduction" className="scroll-mt-28">
                  <h2 className="text-foreground text-3xl font-bold tracking-tight">Introduction</h2>
                  <div className="text-muted-foreground mt-5 flex flex-col gap-4 text-base leading-7">
                    <p>Axpert is a widely used low code application platform across many countries. Apps are created using Axpert, just by defining the data structures. There is no need to write programs in multiple layers. Agile owns the patent for this concept behind Axpert.</p>
                    <p>Axpert is best suited for requirements that are data-centric with complex processes that need to manage large volumes of data and integrate with other applications.</p>
                  </div>
                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div className="border-border bg-card rounded-2xl border p-6 shadow-sm">
                      <h3 className="text-foreground border-l-2 border-[#F47920] pl-3 text-lg font-bold">For experienced developers</h3>
                      <p className="text-muted-foreground mt-3 text-sm leading-6">Seasoned developers can leverage pre-built components, templates, and reusable modules to expedite development, allowing them to focus on more complex and business-critical aspects of their applications.</p>
                    </div>
                    <div className="border-border bg-card rounded-2xl border p-6 shadow-sm">
                      <h3 className="text-foreground border-l-2 border-[#F47920] pl-3 text-lg font-bold">For novice developers</h3>
                      <p className="text-muted-foreground mt-3 text-sm leading-6">Axpert&rsquo;s no-code approach eliminates the need for extensive coding knowledge, with intuitive drag-and-drop interfaces, visual design elements, and simple configuration options.</p>
                    </div>
                  </div>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section id="possibilities" className="scroll-mt-28">
                  <h2 className="text-foreground text-3xl font-bold tracking-tight">Possibilities with Axpert</h2>
                  <p className="text-muted-foreground mt-5 flex items-start gap-3 text-base leading-7">
                    <Smartphone className="mt-1 h-5 w-5 shrink-0 text-[#F47920]" />
                    Axpert apps can be used on Windows Desktop, Browsers as web applications, and on mobile devices. Axpert apps can be deployed on remote locations with automatic data synchronization.
                  </p>
                  <img src={`${WIKI}/wp-content/uploads/2021/11/1.jpg`} alt="Axpert possibilities" loading="lazy" className="mt-8 w-full rounded-2xl border border-border bg-white shadow-xl" />
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section id="components" className="scroll-mt-28">
                  <h2 className="text-foreground text-3xl font-bold tracking-tight">Main components in Axpert</h2>
                  <div className="text-muted-foreground mt-5 flex flex-col gap-4 text-base leading-7">
                    <p>Axpert apps are built by defining forms, reports, lists, widgets, and writing scripts to achieve some complex tasks. The various utilities and tools that are packed with Axpert development environment enable users to create enterprise-class apps on the fly.</p>
                    <p>The main components in Axpert developer site are:</p>
                  </div>
                  <img src={`${WIKI}/wp-content/uploads/2021/11/agile22.png`} alt="Axpert components" loading="lazy" className="mt-6 w-full rounded-2xl border border-border bg-white shadow-xl" />
                  <div className="mt-8 grid gap-5 sm:grid-cols-3">
                    {[
                      ["Axpert Instance (AxIns)", "When Axpert is installed in a server or a cluster of servers, it is called an Axpert Instance. Install on-premise or on your private cloud."],
                      ["AxpertAppschema (AxAS)", "For each application that is to be developed & deployed on Axpert, you create an AxAS. The data and metadata related to the application are stored in the schema."],
                      ["AgileCloud", "Axpert is already installed & configured on www.AgileCloud.biz, a shared instance where you can build and host applications — or deploy them on-premise too."],
                    ].map(([t, b]) => (
                      <div key={t} className="border-border bg-card rounded-2xl border p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F47920]/50 hover:shadow-xl">
                        <h3 className="text-foreground border-l-2 border-[#F47920] pl-3 text-base font-bold">{t}</h3>
                        <p className="text-muted-foreground mt-3 text-sm leading-6">{b}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </ScrollReveal>

              <section id="concept" className="scroll-mt-28">
                <ScrollReveal>
                  <h2 className="text-foreground text-3xl font-bold tracking-tight">Understanding the concept behind Axpert</h2>
                  <p className="text-muted-foreground mt-5 text-base leading-7">
                    The basic building block of Axpert is called a transaction structure. To develop apps on Axpert, the core entities are identified and represented as transaction structures. Axpert supports Oracle, MySQL, PostgreSql &amp; MS SQL databases.
                  </p>
                </ScrollReveal>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {CONCEPT_CARDS.map(({ icon: Icon, title, body }, i) => (
                    <ScrollReveal key={title} delayMs={i * 100} className="h-full">
                      <div className="group border-border bg-card h-full rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F47920]/50 hover:shadow-[0_24px_50px_-24px_rgba(244,121,32,0.4)]">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#F47920] to-[#FF9A4D] text-white shadow-lg transition-transform duration-500 group-hover:scale-110">
                          <Icon className="h-6 w-6" />
                        </span>
                        <h3 className="text-foreground mt-5 text-lg font-bold">{title}</h3>
                        <p className="text-muted-foreground mt-2 text-sm leading-6">{body}</p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
                <ScrollReveal>
                  <div className="text-muted-foreground mt-8 flex flex-col gap-4 text-base leading-7">
                    <p>For example, in a CRM application, the core entities are prospects, salesperson, customer master &amp; daily activities. In a procure to pay cycle; supplier master, item master, rate contract, purchase request, purchase order, GRN, supplier bills are some of the major tstructs. In a time-sheet application; employee, project master, timesheet, tasks, project milestones are some major tstructs.</p>
                    <p>Once a structure is created, the underlying database tables are automatically created to store the data. Axpert also manages all table relationships and referential integrities. Axpert is not a code generator. It has a standard set of APIs that read and execute the logic defined in structures.</p>
                  </div>
                </ScrollReveal>
              </section>
            </div>
          </div>
        </SectionFrame>

        {/* BROWSE */}
        <SectionFrame id="browse" tone="dark" contentClassName="py-16 sm:py-24">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#F47920] uppercase sm:text-sm">Guides</p>
              <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Browse by category</h2>
            </div>
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides"
                aria-label="Search guides"
                className="w-full rounded-full border border-white/20 bg-white/10 py-2.5 pr-4 pl-11 text-sm text-white outline-none placeholder:text-gray-400 focus:border-[#F47920] focus:ring-2 focus:ring-[#F47920]/30"
              />
            </div>
          </div>

          <div id="getting-started" className="mt-12 grid scroll-mt-24 grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredCategories.length === 0 && <p className="text-muted-foreground col-span-full py-8 text-center text-sm">No guides match your search.</p>}
            {filteredCategories.map((category, i) => (
              <ScrollReveal key={category.title} delayMs={(i % 3) * 90} className="h-full">
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-md transition-all duration-300 hover:border-[#F47920]/40">
                  <h3 className="border-l-2 border-[#F47920] pl-3 text-base font-bold text-white">{category.title}</h3>
                  <ul className="mt-5 flex flex-col gap-1">
                    {category.items.map((item) => (
                      <li key={item.slug}>
                        <WaspRouterLink
                          to={routes.DeveloperGuideArticleRoute.to}
                          params={{ slug: item.slug }}
                          className="group -mx-2 block rounded-lg px-2 py-2 transition-colors duration-300 hover:bg-white/10"
                        >
                          <span className="flex items-center justify-between text-sm font-semibold text-[#FFB070] group-hover:text-[#F47920]">
                            {item.name}
                            <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                          </span>
                          <span className="mt-0.5 block text-xs text-gray-400">{item.description}</span>
                        </WaspRouterLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </SectionFrame>

        <SectionFrame contentClassName="py-12">
          <ul className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-between">
            {footerLinks.map(({ icon: Icon, text, linkText, href }) => (
              <li key={linkText} className="text-muted-foreground flex items-center gap-2 text-sm">
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span>
                  {text}{" "}
                  {linkText === "Contact sales" || linkText === "Contact support" ? (
                    <ContactSalesModal className={footerLinkClassName}>{linkText}</ContactSalesModal>
                  ) : (
                    <a href={href} className={footerLinkClassName}>{linkText}</a>
                  )}
                  .
                </span>
              </li>
            ))}
          </ul>
        </SectionFrame>
      </main>
    </div>
  );
}
