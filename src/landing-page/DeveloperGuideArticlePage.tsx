import {
  Plug,
  Rocket,
  Settings2,
  TextCursorInput,
  LayoutDashboard,
  Zap,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clipboard,
  FileDown,
  Search,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Link as WaspRouterLink, routes } from "wasp/client/router";
import { toast } from "../client/hooks/use-toast";
import { cn } from "../client/utils";
import { buildArticleMarkdown } from "./developer-guide/articleText";
import { IntroductionBlocks } from "./developer-guide/IntroductionBlocks";
import { AxpertDocsMark } from "./developer-guide/AxpertDocsMark";
import { articleContent } from "./developer-guide/developerGuideArticles";
import { guideCategories, type GuideItem } from "./developerGuideContent";


const CATEGORY_ICON: Record<string, typeof Rocket> = {
  "Getting started": Rocket,
  "Fields & data entry": TextCursorInput,
  "Views & containers": LayoutDashboard,
  "Automation & logic": Zap,
  "Data & integration": Plug,
  "Platform & administration": Settings2,
};

const CATEGORY_PLAIN: Record<string, string> = {
  "Getting started": "Start here. These pages explain what Axpert is and how to make your very first screen — no experience needed.",
  "Fields & data entry": "Fields are the boxes people fill in on a form — names, dates, photos, files. These pages show the kinds of boxes you can add.",
  "Views & containers": "Once information is saved, you need to look at it. These pages show how to build tables, lists and reports.",
  "Automation & logic": "Make the app do the work for you: apply business rules, send alerts, and move tasks along automatically.",
  "Data & integration": "Move information in and out of Axpert, and connect it with other software.",
  "Platform & administration": "Settings and controls for whoever looks after the app — who can see what, and how it is set up.",
};

interface FlatItem extends GuideItem {
  categoryTitle: string;
}

const flatItems: FlatItem[] = guideCategories.flatMap((category) =>
  category.items.map((item) => ({ ...item, categoryTitle: category.title })),
);

interface SearchEntry {
  slug: string;
  anchor?: string;
  title: string;
  context: string;
}

const searchIndex: SearchEntry[] = flatItems.flatMap((flatItem) => {
  const entries: SearchEntry[] = [
    {
      slug: flatItem.slug,
      title: flatItem.name,
      context: flatItem.categoryTitle,
    },
  ];
  const article = articleContent[flatItem.slug];
  for (const section of article?.sections ?? []) {
    entries.push({
      slug: flatItem.slug,
      anchor: section.id,
      title: section.title,
      context: flatItem.name,
    });
    for (const sub of section.subheadings) {
      entries.push({
        slug: flatItem.slug,
        anchor: sub.id,
        title: sub.title,
        context: `${flatItem.name} › ${section.title}`,
      });
    }
  }
  return entries;
});

export function DeveloperGuideArticlePage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const index = flatItems.findIndex((entry) => entry.slug === slug);
  const item = flatItems[index];
  const article = articleContent[slug];

  const contentRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(
    {},
  );
  const [openCategories, setOpenCategories] = useState<
    Record<string, boolean>
  >({});
  const [openArticles, setOpenArticles] = useState<Record<string, boolean>>(
    {},
  );
  const [activeId, setActiveId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return searchIndex
      .filter((entry) => entry.title.toLowerCase().includes(q))
      .slice(0, 20);
  }, [searchQuery]);

  const sectionParentId = useMemo(() => {
    const map: Record<string, string> = {};
    for (const section of article?.sections ?? []) {
      for (const sub of section.subheadings) {
        map[sub.id] = section.id;
      }
    }
    return map;
  }, [article]);

  useEffect(() => {
    const initial: Record<string, boolean> = {};
    for (const section of article?.sections ?? []) {
      initial[section.id] = true;
    }
    setOpenSections(initial);
    setActiveId(article?.sections[0]?.id ?? null);
  }, [slug, article]);

  // Reveal (never collapse) the category and the article-nav tree containing
  // the page you're on, without disturbing anything the user already opened
  // elsewhere in the sidebar.
  useEffect(() => {
    const activeCategory = guideCategories.find((category) =>
      category.items.some((navItem) => navItem.slug === slug),
    );
    if (activeCategory) {
      setOpenCategories({ [activeCategory.title]: true });
    }
    setOpenArticles((prev) => (prev[slug] ? prev : { ...prev, [slug]: true }));
  }, [slug]);

  useEffect(() => {
    if (!article || article.sections.length === 0) return;
    const ids = article.sections.flatMap((section) => [
      section.id,
      ...section.subheadings.map((sub) => sub.id),
    ]);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [slug, article, openSections]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;
      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!item || !article) {
    return (
      <div className="mx-auto max-w-[88rem] px-6 py-24 text-center lg:px-8">
        <h1 className="text-foreground text-2xl font-bold">Guide not found</h1>
        <p className="text-muted-foreground mt-2">
          <WaspRouterLink
            to={routes.DeveloperGuideRoute.to}
            className="text-[#F47920] hover:text-[#C85C0A]"
          >
            Back to developer guides
          </WaspRouterLink>
        </p>
      </div>
    );
  }

  const categoryItems = flatItems.filter((f) => f.categoryTitle === item.categoryTitle);
  const categorySize = categoryItems.length;
  const categoryPosition = categoryItems.findIndex((f) => f.slug === item.slug);
  const previous = index > 0 ? flatItems[index - 1] : undefined;
  const next = index < flatItems.length - 1 ? flatItems[index + 1] : undefined;

  function toggleSection(id: string) {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function toggleCategory(title: string) {
    setOpenCategories((prev) => ({ ...prev, [title]: !prev[title] }));
  }

  function toggleArticleNav(navSlug: string) {
    setOpenArticles((prev) => ({ ...prev, [navSlug]: !prev[navSlug] }));
  }

  function handleSidebarSectionClick(
    event: React.MouseEvent,
    navSlug: string,
    sectionId: string,
  ) {
    if (navSlug === slug) {
      event.preventDefault();
      goToHeading(sectionId);
    }
  }

  function handleSearchResultClick(result: SearchEntry) {
    setSearchQuery("");
    setSearchFocused(false);
    if (result.slug === slug) {
      if (result.anchor) {
        goToHeading(result.anchor);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    navigate(
      routes.DeveloperGuideArticleRoute.build({
        params: { slug: result.slug },
        ...(result.anchor ? { hash: result.anchor } : {}),
      }),
    );
  }

  function handleSearchKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && searchResults.length > 0) {
      event.preventDefault();
      handleSearchResultClick(searchResults[0]);
    } else if (event.key === "Escape") {
      setSearchFocused(false);
      event.currentTarget.blur();
    }
  }

  function goToHeading(id: string) {
    const parentId = sectionParentId[id];
    if (parentId && !openSections[parentId]) {
      setOpenSections((prev) => ({ ...prev, [parentId]: true }));
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document
          .getElementById(id)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    setActiveId(id);
  }

  function getMarkdown() {
    return buildArticleMarkdown(item.name, item.description, article);
  }

  async function handleCopyForLlm() {
    try {
      await navigator.clipboard.writeText(getMarkdown());
      toast({
        title: "Copied for LLM",
        description: "The guide's content is on your clipboard as plain text.",
      });
    } catch {
      toast({
        title: "Couldn't copy",
        description: "Your browser blocked clipboard access.",
        variant: "destructive",
      });
    }
  }

  async function handleAskAboutPage() {
    const prompt = `Please explain this Axpert developer guide page and help me with questions about it.\n\nPage: ${item.name}\nURL: ${window.location.href}\n\n${getMarkdown()}`;
    try {
      await navigator.clipboard.writeText(prompt);
      toast({
        title: "Prompt copied",
        description: "Paste it into your AI assistant of choice.",
      });
    } catch {
      toast({
        title: "Couldn't copy",
        description: "Your browser blocked clipboard access.",
        variant: "destructive",
      });
    }
  }

  function handleViewAsMarkdown() {
    const blob = new Blob([getMarkdown()], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }

  return (
    <div className="bg-background text-foreground">
      <div className="mx-auto max-w-[88rem]">
        <div className="border-border border-b px-6 py-4 lg:px-8">
          <div className="relative mx-auto max-w-2xl">
            <Search
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search guides, sections and topics..."
              aria-label="Search developer guides"
              className="border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-[#F47920] w-full rounded-lg border py-3 pr-14 pl-10 text-sm transition-colors duration-200 outline-none"
            />
            {!searchFocused && !searchQuery && (
              <kbd className="border-border bg-muted text-muted-foreground pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 rounded border px-1.5 py-0.5 text-xs font-medium">
                /
              </kbd>
            )}
            {searchFocused && searchQuery.trim() && (
              <div className="border-border bg-popover absolute inset-x-0 top-full z-20 mt-2 max-h-96 overflow-y-auto rounded-lg border py-1 shadow-lg">
                {searchResults.length === 0 ? (
                  <p className="text-muted-foreground px-4 py-3 text-sm">
                    No results found.
                  </p>
                ) : (
                  searchResults.map((result) => (
                    <button
                      key={`${result.slug}-${result.anchor ?? "page"}`}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleSearchResultClick(result)}
                      className="hover:bg-accent flex w-full flex-col items-start gap-0.5 px-4 py-2.5 text-left transition-colors duration-150"
                    >
                      <span className="text-foreground text-sm font-medium">
                        {result.title}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {result.context}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-[240px_1fr]">
          <aside data-lenis-prevent className="guide-scroll border-border shrink-0 border-b px-6 py-10 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:border-r lg:border-b-0 lg:py-12">
            <WaspRouterLink
              to={routes.DeveloperGuideRoute.to}
              className="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1 transition-colors duration-300"
            >
              <ChevronLeft className="size-3.5" aria-hidden="true" />
              <AxpertDocsMark size="sm" />
            </WaspRouterLink>

            <nav className="flex flex-col">
              {guideCategories.map((category, categoryIndex) => {
                const isCategoryOpen = openCategories[category.title] ?? false;
                return (
                  <div
                    key={category.title}
                    className={cn("mt-1.5", categoryIndex === 0 && "mt-0")}
                  >
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.title)}
                      className={cn(
                        "group flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left transition-colors duration-300",
                        isCategoryOpen ? "bg-[#F47920]/10" : "hover:bg-muted",
                      )}
                      aria-expanded={isCategoryOpen}
                    >
                      {(() => {
                        const CatIcon = CATEGORY_ICON[category.title] ?? Rocket;
                        return (
                          <span
                            className={cn(
                              "flex size-7 shrink-0 items-center justify-center rounded-lg transition-colors duration-300",
                              isCategoryOpen
                                ? "bg-[#F47920] text-white shadow-md"
                                : "bg-muted text-muted-foreground group-hover:text-[#F47920]",
                            )}
                          >
                            <CatIcon className="size-4" aria-hidden="true" />
                          </span>
                        );
                      })()}
                      <span className="flex-1 text-[13px] leading-tight font-semibold text-foreground">
                        {category.title}
                      </span>
                      <ChevronDown
                        className={cn(
                          "text-muted-foreground size-3.5 shrink-0 transition-transform duration-300 ease-in-out",
                          isCategoryOpen && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows] duration-300 ease-in-out",
                        isCategoryOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <div className="overflow-hidden">
                        <ul className="border-border ml-6 mt-1 mb-2 flex flex-col border-l pl-2">
                          {category.items.map((navItem) => {
                            const navArticle = articleContent[navItem.slug];
                            const navHasSections = false && (navArticle?.sections.length ?? 0) > 0;
                            const isArticleOpen =
                              openArticles[navItem.slug] ?? false;
                            return (
                              <li key={navItem.slug}>
                                <div className="flex items-center gap-1">
                                  {navHasSections ? (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        toggleArticleNav(navItem.slug)
                                      }
                                      className="text-muted-foreground hover:text-foreground flex size-5 shrink-0 items-center justify-center transition-colors duration-300"
                                      aria-expanded={isArticleOpen}
                                      aria-label={`Toggle sections for ${navItem.name}`}
                                    >
                                      <ChevronRight
                                        className={cn(
                                          "size-3 transition-transform duration-300 ease-in-out",
                                          isArticleOpen && "rotate-90",
                                        )}
                                        aria-hidden="true"
                                      />
                                    </button>
                                  ) : (
                                    null
                                  )}
                                  <WaspRouterLink
                                    to={routes.DeveloperGuideArticleRoute.to}
                                    params={{ slug: navItem.slug }}
                                    className={cn(
                                      "block flex-1 rounded-lg px-3 py-1.5 text-sm transition-colors duration-300",
                                      navItem.slug === slug
                                        ? "bg-[#F47920]/10 font-semibold text-[#C85C0A]"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                    )}
                                  >
                                    {navItem.name}
                                  </WaspRouterLink>
                                </div>
                                {navHasSections && (
                                  <div
                                    className={cn(
                                      "grid transition-[grid-template-rows] duration-300 ease-in-out",
                                      isArticleOpen
                                        ? "grid-rows-[1fr]"
                                        : "grid-rows-[0fr]",
                                    )}
                                  >
                                    <div className="overflow-hidden">
                                      <ul className="pb-1">
                                        {navArticle!.sections.map(
                                          (section) => (
                                            <li key={section.id}>
                                              <WaspRouterLink
                                                to={
                                                  routes
                                                    .DeveloperGuideArticleRoute
                                                    .to
                                                }
                                                params={{
                                                  slug: navItem.slug,
                                                }}
                                                hash={section.id}
                                                onClick={(e) =>
                                                  handleSidebarSectionClick(
                                                    e,
                                                    navItem.slug,
                                                    section.id,
                                                  )
                                                }
                                                className="text-muted-foreground hover:text-foreground block py-1 pl-6 text-xs leading-snug transition-colors duration-300"
                                              >
                                                {section.title}
                                              </WaspRouterLink>
                                            </li>
                                          ),
                                        )}
                                      </ul>
                                    </div>
                                  </div>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </nav>
          </aside>

          <div className="min-w-0 xl:grid xl:grid-cols-[1fr_220px] xl:gap-12">
            <main className="min-w-0 px-6 py-12 sm:py-16 lg:px-12">
              <p className="text-muted-foreground text-sm">
                <WaspRouterLink
                  to={routes.DeveloperGuideRoute.to}
                  className="hover:text-foreground transition-colors duration-300"
                >
                  Developers
                </WaspRouterLink>
                <span className="mx-2">/</span>
                {item.categoryTitle}
              </p>
              <h1 className="text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                {item.name}
              </h1>
              <p className="text-muted-foreground mt-2 text-lg">
                {item.description}
              </p>

              <div className="mt-8 rounded-2xl border border-[#F47920]/25 bg-gradient-to-br from-[#F47920]/10 to-transparent p-5">
                <p className="text-xs font-bold tracking-widest text-[#C85C0A] uppercase">In simple words</p>
                <p className="text-foreground mt-2 text-base leading-7">
                  {CATEGORY_PLAIN[item.categoryTitle] ?? "A step-by-step guide to this part of Axpert."}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="bg-border h-1.5 flex-1 overflow-hidden rounded-full">
                    <div className="h-full rounded-full bg-[#F47920]" style={{ width: `${((categoryPosition + 1) / categorySize) * 100}%` }} />
                  </div>
                  <span className="text-muted-foreground text-xs font-medium whitespace-nowrap">
                    Guide {categoryPosition + 1} of {categorySize} in {item.categoryTitle}
                  </span>
                </div>
              </div>

              <div ref={contentRef} className="mt-10">
                {slug === "introduction" && <IntroductionBlocks />}

                {slug !== "introduction" && article.lead && (
                  <div
                    className="guide-content prose prose-lg prose-neutral dark:prose-invert max-w-none prose-a:text-[#F47920] prose-a:no-underline hover:prose-a:text-[#C85C0A] prose-img:rounded-lg prose-img:border prose-img:border-border"
                    dangerouslySetInnerHTML={{ __html: article.lead }}
                  />
                )}

                {(slug === "introduction" ? [] : article.sections).map((section, sectionIndex) => {
                  const isOpen = openSections[section.id] ?? true;
                  return (
                    <div
                      key={section.id}
                      className="border-border bg-card relative mt-6 overflow-hidden rounded-3xl border px-5 shadow-sm sm:px-7"
                    >
                      <button
                        type="button"
                        id={section.id}
                        onClick={() => toggleSection(section.id)}
                        className="group flex w-full scroll-mt-24 items-center justify-between gap-4 py-5 text-left"
                        aria-expanded={isOpen}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center self-center rounded-full bg-[#F47920] text-sm font-bold text-white">
                            {sectionIndex + 1}
                          </span>
                          <span className="text-foreground group-hover:text-[#F47920] text-xl font-bold tracking-tight transition-colors duration-300">
                            {section.title}
                          </span>
                        </span>
                        <ChevronDown
                          className={cn(
                            "text-muted-foreground size-5 shrink-0 transition-transform duration-300 ease-in-out",
                            isOpen && "rotate-180",
                          )}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        className={cn(
                          "grid transition-[grid-template-rows] duration-300 ease-in-out",
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                        )}
                      >
                        <div className="overflow-hidden">
                          <div
                            className="guide-content prose prose-lg prose-neutral dark:prose-invert prose-h3:scroll-mt-20 max-w-none pb-10 leading-8 prose-a:text-[#F47920] prose-a:no-underline hover:prose-a:text-[#C85C0A] prose-img:rounded-lg prose-img:border prose-img:border-border"
                            dangerouslySetInnerHTML={{ __html: section.html }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-12 flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
                {previous ? (
                  <WaspRouterLink
                    to={routes.DeveloperGuideArticleRoute.to}
                    params={{ slug: previous.slug }}
                    className="group flex flex-1 items-center gap-2 text-sm"
                  >
                    <ChevronLeft className="text-muted-foreground size-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1" />
                    <span className="text-left">
                      <span className="text-muted-foreground block text-xs">
                        Previous
                      </span>
                      <span className="text-foreground group-hover:text-[#F47920] font-medium transition-colors duration-300">
                        {previous.name}
                      </span>
                    </span>
                  </WaspRouterLink>
                ) : (
                  <span className="flex-1" />
                )}
                {next && (
                  <WaspRouterLink
                    to={routes.DeveloperGuideArticleRoute.to}
                    params={{ slug: next.slug }}
                    className="group flex flex-1 items-center justify-end gap-2 text-right text-sm"
                  >
                    <span>
                      <span className="text-muted-foreground block text-xs">
                        Next
                      </span>
                      <span className="text-foreground group-hover:text-[#F47920] font-medium transition-colors duration-300">
                        {next.name}
                      </span>
                    </span>
                    <ChevronRight className="text-muted-foreground size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </WaspRouterLink>
                )}
              </div>
            </main>

            {article.sections.length > 0 && (
              <aside data-lenis-prevent className="guide-scroll hidden py-16 pr-6 xl:sticky xl:top-16 xl:block xl:h-[calc(100vh-4rem)] xl:overflow-y-auto">
                <p className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                  On this page
                </p>
                <nav className="mt-3 flex flex-col gap-2.5 border-l">
                  {article.sections.map((section) => (
                    <div key={section.id}>
                      <button
                        type="button"
                        onClick={() => goToHeading(section.id)}
                        className={cn(
                          "-ml-px block border-l-2 pl-3 text-left text-sm transition-colors duration-200",
                          activeId === section.id
                            ? "border-[#F47920] text-[#F47920] font-medium"
                            : "border-transparent text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {section.title}
                      </button>
                      {section.subheadings.length > 0 && (
                        <div className="mt-2 flex flex-col gap-2">
                          {section.subheadings.map((sub) => (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => goToHeading(sub.id)}
                              className={cn(
                                "-ml-px block border-l-2 pl-6 text-left text-sm transition-colors duration-200",
                                activeId === sub.id
                                  ? "border-[#F47920] text-[#F47920] font-medium"
                                  : "border-transparent text-muted-foreground hover:text-foreground",
                              )}
                            >
                              {sub.title}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
              </aside>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
