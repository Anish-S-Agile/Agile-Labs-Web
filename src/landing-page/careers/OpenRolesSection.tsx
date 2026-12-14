import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { PillArrow, pillButtonClassName } from "../components/Buttons";
import { ScrollReveal } from "../components/ScrollReveal";
import { SectionFrame } from "../components/SectionFrame";
import { ApplyModal } from "./ApplyModal";
import { DEPARTMENTS, OPEN_ROLES, type Department } from "./careersContent";

type Filter = "All" | Department;

export function OpenRolesSection({ id }: { id: string }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const filters: Filter[] = useMemo(() => ["All", ...DEPARTMENTS], []);

  const filteredRoles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OPEN_ROLES.filter((role) => {
      const matchesDepartment = filter === "All" || role.department === filter;
      const matchesQuery = !q || role.title.toLowerCase().includes(q);
      return matchesDepartment && matchesQuery;
    });
  }, [filter, query]);

  return (
    <SectionFrame id={id}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
            Open roles
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl text-lg leading-7">
            {OPEN_ROLES.length} open positions across engineering, product,
            customer success, and the public sector.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search roles"
            aria-label="Search open roles"
            className="border-border focus:border-[#F47920] focus:ring-[#F47920]/30 w-full rounded-full border bg-[#F6F9FC] py-2.5 pr-4 pl-10 text-sm outline-none transition-colors duration-300 focus:ring-2"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {filters.map((item) => {
          const count =
            item === "All"
              ? OPEN_ROLES.length
              : OPEN_ROLES.filter((role) => role.department === item).length;
          const isActive = filter === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={isActive}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                isActive
                  ? "border-[#F47920] bg-[#F47920] text-white"
                  : "border-border text-muted-foreground hover:border-[#F47920]/60 hover:text-foreground"
              }`}
            >
              {item}
              <span className={isActive ? "text-white/70" : "text-muted-foreground/70"}> ({count})</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col gap-4">
        {filteredRoles.length === 0 ? (
          <p className="text-muted-foreground py-12 text-center text-sm">
            No roles match your search right now — check back soon, or send us your resume below.
          </p>
        ) : (
          filteredRoles.map((role, i) => (
            <ScrollReveal key={role.id} delayMs={Math.min(i, 6) * 40}>
              <div className="group border-border bg-card flex flex-col gap-4 rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F47920]/50 hover:shadow-[0_20px_40px_-24px_rgba(244,121,32,0.4)] sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-foreground text-base font-semibold transition-colors duration-300 group-hover:text-[#F47920]">
                    {role.title}
                  </p>
                  <div className="text-muted-foreground mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <span>{role.department}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.type}</span>
                  </div>
                </div>
                <ApplyModal role={role.title} className={pillButtonClassName("secondary", "shrink-0")}>
                  Apply
                  <PillArrow />
                </ApplyModal>
              </div>
            </ScrollReveal>
          ))
        )}
      </div>

      <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground text-sm">
          Don&rsquo;t see the right role?
        </p>
        <ApplyModal className={pillButtonClassName("primary")}>
          Send us your resume
          <PillArrow />
        </ApplyModal>
      </div>
    </SectionFrame>
  );
}
