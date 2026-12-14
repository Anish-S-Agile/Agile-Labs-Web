import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Boxes,
  CheckCircle2,
  Cloud,
  Cog,
  Database,
  FileText,
  GraduationCap,
  Globe,
  LayoutList,
  Lightbulb,
  Link2,
  Monitor,
  RefreshCw,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Wand2,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";
import { Link as WaspRouterLink, routes } from "wasp/client/router";
import { ScrollReveal } from "../components/ScrollReveal";

const WIKI = "https://developer.agile-labs.com";

function Block({ id, number, title, children }: { id: string; number: number; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 py-8">
      <ScrollReveal>
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F47920] text-sm font-bold text-white shadow-md">{number}</span>
          <h2 className="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
        </div>
      </ScrollReveal>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Tile({ icon: Icon, title, children, tone = "light", delay = 0 }: { icon: typeof Zap; title: string; children: ReactNode; tone?: "light" | "orange" | "navy"; delay?: number }) {
  const styles = {
    light: "border-border bg-card",
    orange: "border-[#F47920]/30 bg-gradient-to-br from-[#F47920]/10 to-transparent",
    navy: "border-transparent bg-gradient-to-br from-[#0A0E27] to-[#141B45] text-white",
  }[tone];
  return (
    <ScrollReveal delayMs={delay} className="h-full">
      <div className={`group h-full rounded-2xl border p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${styles}`}>
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone === "navy" ? "bg-white/10 text-[#F47920]" : "bg-gradient-to-br from-[#F47920] to-[#FF9A4D] text-white"} shadow-md transition-transform duration-500 group-hover:scale-110`}>
          <Icon className="h-5 w-5" />
        </span>
        <h3 className={`mt-4 text-base font-bold ${tone === "navy" ? "text-white" : "text-foreground"}`}>{title}</h3>
        <div className={`mt-1.5 text-sm leading-6 ${tone === "navy" ? "text-white/75" : "text-muted-foreground"}`}>{children}</div>
      </div>
    </ScrollReveal>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-[#F47920]/30 bg-[#F47920]/10 px-3 py-1 text-xs font-semibold text-[#C85C0A]">{children}</span>;
}

export function IntroductionBlocks() {
  return (
    <div className="flex flex-col">
      {/* 1 */}
      <Block id="introduction" number={1} title="Introduction">
        <ScrollReveal>
          <div className="rounded-2xl bg-gradient-to-br from-[#0A0E27] to-[#141B45] p-6 text-white shadow-xl sm:p-8">
            <p className="text-xs font-bold tracking-widest text-[#F47920] uppercase">Axpert in one sentence</p>
            <p className="mt-3 text-xl leading-8 font-semibold sm:text-2xl">
              A widely used low code application platform: apps are created just by defining the data structures — no need to write programs in multiple layers.
            </p>
          </div>
        </ScrollReveal>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <Tile icon={Wand2} title="Low code" delay={0}>Define the data structures and the app is created. No programs in multiple layers.</Tile>
          <Tile icon={ShieldCheck} title="Patented" delay={100}>Agile owns the patent for this concept behind Axpert.</Tile>
          <Tile icon={Database} title="Best suited for" delay={200}>Data-centric requirements with complex processes, large volumes of data, and integration with other applications.</Tile>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Tile icon={Cog} title="Experienced developer?" tone="orange" delay={0}>
            Use pre-built components, templates and reusable modules to speed up development, and focus on the complex, business-critical parts.
          </Tile>
          <Tile icon={Sparkles} title="Little or no coding background?" tone="orange" delay={100}>
            Use drag-and-drop interfaces, visual design elements and simple configuration options to take an active part in building apps.
          </Tile>
        </div>
      </Block>

      {/* 2 */}
      <Block id="possibilities-with-axpert" number={2} title="Possibilities with Axpert">
        <div className="grid gap-4 sm:grid-cols-3">
          <Tile icon={Monitor} title="Windows desktop" delay={0}>Use Axpert apps on a Windows desktop.</Tile>
          <Tile icon={Globe} title="Web browsers" delay={100}>Run the same apps as web applications.</Tile>
          <Tile icon={Smartphone} title="Mobile devices" delay={200}>Use them on phones and tablets too.</Tile>
        </div>
        <ScrollReveal>
          <div className="mt-4 flex items-center gap-4 rounded-2xl border border-[#1A6FC4]/30 bg-[#1A6FC4]/10 p-5">
            <RefreshCw className="h-8 w-8 shrink-0 text-[#1A6FC4]" />
            <p className="text-foreground text-sm leading-6">
              <b>Remote locations, always in sync.</b> Axpert apps can be deployed on remote locations with automatic data synchronization.
            </p>
          </div>
          <img src={`${WIKI}/wp-content/uploads/2021/11/1.jpg`} alt="Axpert possibilities" loading="lazy" className="mt-5 w-full rounded-2xl border border-border bg-white shadow-xl" />
        </ScrollReveal>
      </Block>

      {/* 3 */}
      <Block id="main-components-in-axpert" number={3} title="Main components in Axpert">
        <ScrollReveal>
          <p className="text-muted-foreground text-sm">Apps are built by defining:</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Forms", "Reports", "Lists", "Widgets", "Scripts"].map((c) => <Chip key={c}>{c}</Chip>)}
          </div>
          <img src={`${WIKI}/wp-content/uploads/2021/11/agile22.png`} alt="Axpert components" loading="lazy" className="mt-5 w-full rounded-2xl border border-border bg-white shadow-xl" />
        </ScrollReveal>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <Tile icon={Server} title="Axpert Instance (AxIns)" delay={0}>Axpert installed on a server or a cluster of servers — on-premise or on your private cloud.</Tile>
          <Tile icon={Boxes} title="AxpertAppschema (AxAS)" delay={100}>One per application. The data and metadata of the application are stored in it.</Tile>
          <Tile icon={Cloud} title="AgileCloud" delay={200}>A shared Axpert instance on www.AgileCloud.biz. Build and host apps there, or deploy them on-premise.</Tile>
        </div>
      </Block>

      {/* 4 */}
      <Block id="understanding-the-concept-behind-axpert" number={4} title="Understanding the concept behind Axpert">
        <ScrollReveal>
          <p className="text-muted-foreground text-sm">How an Axpert app is put together, step by step:</p>
          <div className="mt-4 flex flex-col items-stretch gap-2 md:flex-row md:items-center">
            {[
              ["Data elements", "Type, width, rule to populate, rule to validate"],
              ["Structure (tstruct)", "A collection of data elements with business rules"],
              ["Maps", "Data flows from one structure to another"],
              ["Scripts & procedures", "Special logic attached to the data"],
            ].map(([t, d], i, arr) => (
              <div key={t} className="flex flex-1 flex-col items-center gap-2 md:flex-row">
                <div className="border-border bg-card w-full flex-1 rounded-2xl border p-4 text-center shadow-sm">
                  <p className="text-foreground text-sm font-bold">{t}</p>
                  <p className="text-muted-foreground mt-1 text-xs leading-5">{d}</p>
                </div>
                {i < arr.length - 1 && (
                  <>
                    <ArrowRight className="hidden h-5 w-5 shrink-0 text-[#F47920] md:block" />
                    <ArrowDown className="h-5 w-5 shrink-0 text-[#F47920] md:hidden" />
                  </>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card p-4">
            <Database className="mr-1 h-5 w-5 text-[#F47920]" />
            <span className="text-foreground mr-2 text-sm font-semibold">Supported databases:</span>
            {["Oracle", "MySQL", "PostgreSQL", "MS SQL"].map((d) => <Chip key={d}>{d}</Chip>)}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <h3 className="text-foreground mt-8 text-lg font-bold">Real examples</h3>
        </ScrollReveal>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          {[
            ["CRM application", ["Prospects", "Salesperson", "Customer master", "Daily activities"]],
            ["Procure to pay", ["Supplier master", "Item master", "Rate contract", "Purchase request", "Purchase order", "GRN", "Supplier bills"]],
            ["Time-sheet application", ["Employee", "Project master", "Timesheet", "Tasks", "Project milestones"]],
          ].map(([t, items], i) => (
            <ScrollReveal key={t as string} delayMs={i * 100} className="h-full">
              <div className="border-border bg-card h-full rounded-2xl border p-5 shadow-sm">
                <p className="text-foreground border-l-2 border-[#F47920] pl-3 text-sm font-bold">{t as string}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">{(items as string[]).map((x) => <Chip key={x}>{x}</Chip>)}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Tile icon={Zap} title="Axpert core layer" tone="navy" delay={0}>
            A collection of APIs around a tstruct: saving and listing data, searching, menus, workflow, data flow, import, export and script execution.
          </Tile>
          <Tile icon={LayoutList} title="Axpert UI layer" tone="navy" delay={100}>
            A standard user interface for tstructs as forms, lists, menus, widgets and wizards, plus import/export, user and access control, and workflow configuration.
          </Tile>
        </div>

        <ScrollReveal>
          <div className="mt-5 rounded-2xl border border-[#F47920]/30 bg-[#F47920]/10 p-5">
            <p className="text-foreground flex items-center gap-2 text-sm font-bold"><Lightbulb className="h-5 w-5 text-[#F47920]" />Axpert is not a code generator</p>
            <p className="text-muted-foreground mt-2 text-sm leading-6">
              It has a standard set of APIs that read and execute the logic defined in structures. For example, one API called <i>submit</i> lets you submit data into any structure or form — so everything you create is also available to other applications, without extra programming. Once a structure is created, its database tables are created automatically, and Axpert manages all table relationships and referential integrities.
            </p>
          </div>
        </ScrollReveal>
      </Block>

      {/* 5 */}
      <Block id="why-this-portal" number={5} title="Why this portal">
        <ScrollReveal>
          <div className="border-border bg-card flex gap-4 rounded-2xl border p-5 shadow-sm">
            <BookOpen className="h-8 w-8 shrink-0 text-[#F47920]" />
            <p className="text-muted-foreground text-sm leading-6">
              This developer portal is the central place for official Axpert documentation, learning resources and technical guidance — covering development concepts, API usage, implementation patterns and best practices, so you can quickly find what you need.
            </p>
          </div>
        </ScrollReveal>
      </Block>

      {/* 6 */}
      <Block id="what-you-will-find-here" number={6} title="What you will find here">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            "Overview of the Axpert platform architecture",
            "Guides for designing applications using TStruct and IView",
            "Axpert API references and integration examples",
            "HTML plugin development and UI customization",
            "Release notes and version updates",
            "Implementation guidance and best practices",
          ].map((t, i) => (
            <ScrollReveal key={t} delayMs={(i % 2) * 80}>
              <div className="border-border bg-card flex items-start gap-3 rounded-xl border p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1A7A4A]" />
                <p className="text-foreground text-sm">{t}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Block>

      {/* 7 */}
      <Block id="recommended-learning-path" number={7} title="Recommended learning path">
        <ScrollReveal>
          <p className="text-muted-foreground text-sm leading-6">New to Axpert development? Follow these steps in order to understand the platform gradually before moving to advanced customization and integration.</p>
        </ScrollReveal>
        <ol className="relative mt-6 ml-5 flex list-none flex-col gap-4 border-l-2 border-dashed border-[#F47920]/40 pl-0">
          {[
            ["Platform Basics", "Understand how the Axpert platform works and how applications are structured.", "introduction", FileText],
            ["TStruct Design", "Learn how to define data structures and business logic using TStruct.", "create-a-form", Boxes],
            ["IView Configuration", "Understand how to design reports, dashboards and data views.", "iviews", LayoutList],
            ["Axpert APIs", "Learn how to interact with the platform programmatically using APIs.", "axpert-apis", Link2],
            ["HTML Plugin Development", "Extend the user interface using custom HTML, CSS and JavaScript plugins.", "html-plugin-development", Cog],
          ].map(([t, d, slug, Icon], i) => {
            const I = Icon as typeof Cog;
            return (
              <ScrollReveal key={t as string} delayMs={i * 80}>
                <li className="relative pl-8">
                  <span className="absolute top-3 -left-[1.4rem] flex h-9 w-9 items-center justify-center rounded-full bg-[#F47920] text-sm font-bold text-white shadow-md">{i + 1}</span>
                  <WaspRouterLink to={routes.DeveloperGuideArticleRoute.to} params={{ slug: slug as string }} className="group border-border bg-card flex items-center gap-4 rounded-2xl border p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F47920]/50 hover:shadow-lg">
                    <I className="h-6 w-6 shrink-0 text-[#F47920]" />
                    <span className="flex-1">
                      <span className="text-foreground block text-sm font-bold">{t as string}</span>
                      <span className="text-muted-foreground block text-xs leading-5">{d as string}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#F47920] transition-transform duration-300 group-hover:translate-x-1" />
                  </WaspRouterLink>
                </li>
              </ScrollReveal>
            );
          })}
        </ol>
      </Block>

      {/* 8 */}
      <Block id="who-should-use-this-guide" number={8} title="Who should use this guide">
        <div className="grid gap-4 sm:grid-cols-3">
          <Tile icon={Users} title="Developers" delay={0}>Building applications on the Axpert platform.</Tile>
          <Tile icon={Server} title="System architects & technical consultants" delay={100}>Creating a new application or extending an existing implementation.</Tile>
          <Tile icon={GraduationCap} title="Solution designers & business analysts" delay={200}>Understanding how applications are structured within the platform.</Tile>
        </div>
        <ScrollReveal>
          <p className="text-muted-foreground mt-4 text-sm leading-6">This guide will help you understand the platform concepts, development workflow and recommended implementation practices.</p>
        </ScrollReveal>
      </Block>
    </div>
  );
}
