import {
  ArrowLeftRight,
  HelpCircle,
  Layers,
  Search,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  FAQ_CATEGORIES,
  faqs as ALL_FAQS,
  type FaqCategory,
} from "../testimonialsAndFaqContent";
import { FAQ } from "../components/FAQ";

const PER_PAGE = 6;

const CATEGORY_ICONS: Record<FaqCategory, LucideIcon> = {
  Platform: Layers,
  "Building & development": Workflow,
  "Integrations & APIs": ArrowLeftRight,
  "Security & deployment": ShieldCheck,
  "Pricing & support": HelpCircle,
};

type Filter = "All" | FaqCategory;

export function FaqBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Filter>("All");
  const [page, setPage] = useState(1);

  const filters: Filter[] = useMemo(() => ["All", ...FAQ_CATEGORIES], []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_FAQS.filter((faq) => {
      const matchesCategory = category === "All" || faq.category === category;
      const matchesQuery =
        !q ||
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const clampedPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (clampedPage - 1) * PER_PAGE,
    clampedPage * PER_PAGE,
  );

  function handleQueryChange(next: string) {
    setQuery(next);
    setPage(1);
  }

  function handleCategoryChange(next: Filter) {
    setCategory(next);
    setPage(1);
  }

  return (
    <div>
      <div className="relative mx-auto w-full max-w-xl">
        <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          placeholder="Search questions"
          aria-label="Search frequently asked questions"
          className="border-border focus:border-[#F47920] focus:ring-[#F47920]/30 w-full rounded-full border bg-[#F6F9FC] py-3 pr-4 pl-11 text-sm outline-none transition-colors duration-300 focus:ring-2"
        />
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {filters.map((item) => {
          const count =
            item === "All"
              ? ALL_FAQS.length
              : ALL_FAQS.filter((faq) => faq.category === item).length;
          const isActive = category === item;
          const Icon = item === "All" ? null : CATEGORY_ICONS[item];
          return (
            <button
              key={item}
              type="button"
              onClick={() => handleCategoryChange(item)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                isActive
                  ? "border-[#F47920] bg-[#F47920] text-white"
                  : "border-border text-muted-foreground hover:border-[#F47920]/60 hover:text-foreground"
              }`}
            >
              {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
              {item}
              <span className={isActive ? "text-white/70" : "text-muted-foreground/70"}>
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-12">
        {pageItems.length === 0 ? (
          <p className="text-muted-foreground py-12 text-center text-sm">
            No questions match your search. Try a different term or category.
          </p>
        ) : (
          <FAQ faqs={pageItems} />
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={clampedPage === 1}
            className="border-border text-muted-foreground hover:border-[#F47920]/60 disabled:opacity-40 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors duration-300 disabled:pointer-events-none"
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPage(p)}
              aria-current={p === clampedPage ? "page" : undefined}
              className={`h-8 w-8 rounded-full text-sm font-medium transition-colors duration-300 ${
                p === clampedPage
                  ? "bg-[#F47920] text-white"
                  : "text-muted-foreground hover:bg-muted/40"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={clampedPage === totalPages}
            className="border-border text-muted-foreground hover:border-[#F47920]/60 disabled:opacity-40 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors duration-300 disabled:pointer-events-none"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
