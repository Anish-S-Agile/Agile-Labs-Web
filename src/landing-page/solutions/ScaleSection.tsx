import type {
  BucketItemContent,
  BucketListingContent,
} from "./EnterpriseBucketSection";
import { EnterpriseBucketSection } from "./EnterpriseBucketSection";

/**
 * Same bucket-section design as the Enterprise page, single left item and
 * two right resources — but with its own copy (distinct from the
 * Enterprise page's "Scale to thousands of users" wording) so the two
 * pages don't read as duplicates. The case study and stat are still real,
 * already-published figures. No image yet — left empty for a screenshot
 * to be dropped in later.
 */

const items: BucketItemContent[] = [
  {
    title: "Grow without growing pains",
    description:
      "Add new teams and offices without rebuilding a single workflow — role-based routing and full audit history come standard.",
    links: [
      { label: "Role-based routing", href: "#" },
      { label: "Audit history", href: "#" },
    ],
    imageWidthClass: "sm:w-1/2",
    imageSrc: "/assets/grow-users-card.png",
    imageRevealDirection: "bottom",
  },
];

const resources: BucketListingContent[] = [
  {
    type: "Case study",
    title: "BMRCL automates ticketing operations across 60+ metro stations",
    href: "#",
    logoSrc: "/assets/enterprise/bmrcl-logo.svg",
  },
  {
    type: "Stat",
    title: "Uptime SLA across every enterprise deployment",
    href: "#",
    stat: "99.9%",
  },
];

export function ScaleSection({ id }: { id?: string }) {
  return (
    <EnterpriseBucketSection
      id={id}
      title="Scale as you grow"
      description="Add users, departments, and locations without rebuilding your workflows from scratch."
      items={items}
      resources={resources}
    />
  );
}
