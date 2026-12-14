import {
  BadgeCheck,
  CalendarClock,
  FileBadge,
  Handshake,
  Landmark,
  LockKeyhole,
  ServerCog,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { SectionFrame } from "./SectionFrame";

// Real, verifiable credentials — not third-party review-site ratings.
const BADGES: { icon: LucideIcon; stat: string; label: string }[] = [
  { icon: FileBadge, stat: "US Patent", label: "Protected technology" },
  { icon: CalendarClock, stat: "Since 1999", label: "27 years in business" },
  { icon: Handshake, stat: "150+ businesses", label: "Trust Axpert daily" },
  { icon: ShieldCheck, stat: "CERT-IN aligned", label: "Security controls" },
  { icon: LockKeyhole, stat: "SOC 2 compliant", label: "Independently audited controls" },
  { icon: BadgeCheck, stat: "ISO & CMM aligned", label: "Global process standards" },
  { icon: ServerCog, stat: "SDC certified", label: "Safe-to-host for govt data centers" },
  { icon: Landmark, stat: "Govt empanelled", label: "Approved public-sector vendor" },
];

export function ReviewBadgesSection() {
  return (
    <SectionFrame tone="dark" contentClassName="py-14 sm:py-20">
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-4">
        {BADGES.map((badge, i) => (
          <ScrollReveal key={badge.stat} delayMs={(i % 4) * 90}>
            <div className="group flex flex-col items-center gap-4 text-center">
              <badge.icon
                className="h-11 w-11 text-[#F47920] drop-shadow-[0_0_14px_rgba(244,121,32,0.55)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-110"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <p className="text-foreground text-base font-bold">{badge.stat}</p>
                <p className="text-muted-foreground mt-0.5 text-xs">{badge.label}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </SectionFrame>
  );
}
