import { CheckCircle2 } from "lucide-react";
import { SectionFrame } from "./SectionFrame";

type TeamCategory = "Leadership" | "Business" | "Product";

interface TeamMember {
  file: string;
  name: string;
  tag: string;
  years: string;
  title: string;
  category: TeamCategory;
  // Back-of-card detail — only filled in where we have real, verified copy.
  // Falls back to a plain repeat of the front-card facts otherwise, rather
  // than inventing specific responsibilities.
  summary?: string;
  highlights?: string[];
}

const TEAM: TeamMember[] = [
  { file: "sabarish", name: "Sabarish Santhanam", tag: "The Whizz Kid", years: "25+ Years Experience", title: "CTO & Founder, Agile Labs", category: "Leadership" },
  { file: "jayavanth", name: "Jayavanth Vajram", tag: "The Curious Learner", years: "25+ Years Experience", title: "Co-Founder, Agile Labs", category: "Leadership" },
  { file: "chandrashekar", name: "Chandrashekar Gopalan", tag: "The Insightful Samaritan", years: "30+ Years Experience", title: "Director & Board Member", category: "Leadership" },
  { file: "bijaya-shared", name: "Bijaya Singh", tag: "The E-Gov Specialist", years: "15+ Years Experience", title: "Business Head – E-Government", category: "Business" },
  { file: "vaidhees", name: "Vaidheeswaran Bharathy", tag: "The Defence Maestro", years: "25+ Years Experience", title: "Business Head – Defence Vertical", category: "Business" },
  {
    file: "unni",
    name: "Ganga K Unni",
    tag: "The Tech Phenomenon",
    years: "25+ Years Experience",
    title: "Technical Head – Product Dev",
    category: "Product",
    summary:
      "Leads Web and Mobile engineering teams delivering Axpert standard presentation layer, REST services & microservices.",
    highlights: [
      "Manages Axpert Kernel & Presentation",
      "Leads Web & Mobile Engineering Teams",
      "Microservices Architecture Lead",
    ],
  },
  {
    file: "dhurga",
    name: "Dhurgavathi N",
    tag: "The Core Wizard",
    years: "18+ Years Experience",
    title: "Product Manager – Core Engine",
    category: "Product",
    summary:
      "Chief full-stack developer responsible for Axpert core engine, Object-Oriented Design, and developer toolkits.",
    highlights: [
      "Chief Developer for Axpert Core",
      "18+ Yrs Full-Stack Engineering Mastery",
      "Architect of Axpert Developer Tools",
    ],
  },
  { file: "jeyram", name: "Jeyram S R", tag: "The Solution Guru", years: "20+ Years Experience", title: "Product Manager – Applications", category: "Product" },
  { file: "senthil", name: "Senthil Nathan S", tag: "The Alpha Geek", years: "12+ Years Experience", title: "Product Lead – Applications", category: "Product" },
  { file: "pandi", name: "Pandi Marckandan", tag: "The Master Builder", years: "10+ Years Experience", title: "Product Lead – Applications", category: "Product" },
];

const CATEGORY_ACCENT: Record<TeamCategory, string> = {
  Leadership: "bg-[#F47920]/10 text-[#C85C0A] border-[#F47920]/20",
  Business: "bg-[#1A6FC4]/10 text-[#1A6FC4] border-[#1A6FC4]/20",
  Product: "bg-[#1A7A4A]/10 text-[#1A7A4A] border-[#1A7A4A]/20",
};

function TeamCard({ member }: { member: TeamMember }) {
  const highlights =
    member.highlights ?? [member.title, `${member.category} team`, member.years];
  const summary = member.summary ?? `${member.title} at Agile Labs.`;

  return (
    <div className="group/card w-72 shrink-0 snap-start [perspective:1200px] md:w-80">
      <div className="relative h-[300px] w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover/card:[transform:rotateY(180deg)]">
        {/* Front */}
        <div className="bg-card border-border absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border p-5 shadow-sm [backface-visibility:hidden]">
          <div className="pointer-events-none absolute top-0 right-0 h-32 w-32 rounded-bl-full bg-gradient-to-bl from-[#F47920]/15 to-transparent" />
          <div className="relative z-10">
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="max-w-[170px] truncate rounded-full bg-[#F47920] px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-white uppercase shadow-sm">
                &ldquo;{member.tag}&rdquo;
              </span>
              <span className="border-border bg-muted/60 text-muted-foreground rounded-full border px-2 py-0.5 text-[10px] font-bold whitespace-nowrap">
                {member.years}
              </span>
            </div>
            <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-tr from-[#0A0E27] to-[#F47920] p-1 shadow-lg">
              <div className="h-full w-full overflow-hidden rounded-full bg-white">
                <img
                  src={`/assets/team/${member.file}.png`}
                  alt={member.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-foreground truncate text-base font-bold">
                {member.name}
              </h3>
              <p className="mt-0.5 truncate text-xs font-semibold text-[#F47920]">
                {member.title}
              </p>
            </div>
          </div>
          <div className="border-border relative z-10 mt-3 border-t pt-3">
            <span
              className={`rounded border px-2 py-0.5 text-[10px] font-bold ${CATEGORY_ACCENT[member.category]}`}
            >
              {member.category}
            </span>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#F47920] bg-[#0A0E27] p-5 shadow-lg [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div>
            <div className="mb-3 flex items-start justify-between gap-2">
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-white">
                  <img
                    src={`/assets/team/${member.file}.png`}
                    alt=""
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-white">
                    {member.name}
                  </h3>
                  <p className="truncate text-[11px] font-semibold text-[#F47920]">
                    {member.title}
                  </p>
                </div>
              </div>
              <span className="w-[74px] shrink-0 rounded-lg bg-[#F47920] px-1.5 py-1 text-center text-[8px] leading-tight font-extrabold tracking-wide text-white uppercase shadow-sm">
                &ldquo;{member.tag}&rdquo;
              </span>
            </div>

            <p className="text-[13px] leading-6 font-medium text-white/90">
              {summary}
            </p>

            <div className="mt-3 border-t border-white/15 pt-3">
              <ul className="space-y-2">
                {highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-[12px] text-white/85">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F47920]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[11px]">
            <span className="text-white/50">Experience</span>
            <span className="font-bold text-[#F47920]">{member.years}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LeadershipTeamSection() {
  return (
    <SectionFrame contentClassName="py-16 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-foreground text-2xl font-semibold sm:text-3xl">
          The people behind Axpert
        </h2>
        <p className="text-muted-foreground mt-3 text-base leading-7">
          Decades of enterprise, government, and product engineering
          experience — the team that builds and supports the platform.
        </p>
      </div>

      <div className="team-marquee-row relative mt-10">
        <div className="flex w-full overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent_0%,black_5%,black_95%,transparent_100%)]">
          <div className="team-marquee-track flex items-stretch gap-6">
            {[...TEAM, ...TEAM].map((member, i) => (
              <TeamCard key={`${member.file}-${i}`} member={member} />
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
