import type { ReactNode } from "react";

/**
 * Many marketing cards were authored with `href: "#"` (a dead link that just
 * scrolls to the top). This resolves such a link to the real page that
 * matches its wording, or returns `null` so the caller can drop the link.
 */
const GUIDE = "/developers";

// Order matters: the first matching rule wins.
const RULES: [RegExp, string][] = [
  [/\bsso\b|single sign|password|authenticat/i, `${GUIDE}/application-properties`],
  [/access|\broles?\b|permission|rbac|responsibilit|security|compliance|residency|regulated|governed|guardrail/i, `${GUIDE}/users-roles-responsibilities`],
  [/audit|track(ing)? change|change history|history/i, `${GUIDE}/tracking-changes`],
  [/notification|alert|escalat|reminder/i, `${GUIDE}/notifications`],
  [/calendar|schedul(?!ed jobs)|shift|attendance|timesheet/i, `${GUIDE}/calendar`],
  [/business rule|rules engine|\brules\b/i, `${GUIDE}/rules`],
  [/workflow|approval|process|automat|trigger|pipeline|job/i, `${GUIDE}/process-engine`],
  [/\bapis?\b|\brest\b|webhook|connector|integrat|\bsync|legacy|database|data source|\berp\b|\bhrms\b|\bcrm\b|marketplace|bring your own data|existing systems/i, `${GUIDE}/axpert-apis`],
  [/import|export|bulk|migrat/i, `${GUIDE}/import-data`],
  [/report|analytic|dashboard|insight|kpi|visibility|bottleneck|monitor/i, `${GUIDE}/iviews`],
  [/form|field|builder|no-code|low-code|template|component|configur|design|self-service|customi[sz]e/i, `${GUIDE}/create-a-form`],
  [/partner|reseller|oem|ecosystem|implementation|certified|consult|advisory|professional services|startup program|accelerator/i, "/partner-program"],
  [/case study|customer|stor(y|ies)|testimonial|success|see who uses|who uses|recogni[sz]|award/i, "/resources#customer-stories"],
  [/pricing|plan|cost|price/i, "/pricing"],
  [/deploy|cloud|on-prem|infrastructure|scale to|uptime|product/i, "/products"],
  [/guide|learn|documentation|docs|developer|get started|start your project|quickstart/i, GUIDE],
  [/faq|support|help|question/i, "/faq"],
];

export function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join(" ");
  return "";
}

/**
 * @param href  the authored link; anything other than "#"/empty is kept as is
 * @param hints wording around the link (label, card title, …) used to pick a page
 * @returns a real route/URL, or null when nothing suitable exists
 */
export function resolveLink(href: string | undefined, ...hints: (string | undefined)[]): string | null {
  if (href && href !== "#") return href;
  const text = hints.filter(Boolean).join(" ");
  if (!text.trim()) return null;
  for (const [pattern, target] of RULES) {
    if (pattern.test(text)) return target;
  }
  return null;
}

/** Link target for a resource card (guide / case study / stat). Stats are display-only. */
export function resolveResourceLink(r: { type: string; href: string; title: string; stat?: string }): string | null {
  if (r.href && r.href !== "#") return r.href;
  if (r.stat) return null;
  if (/guide/i.test(r.type)) return GUIDE;
  if (/case study|story/i.test(r.type)) return "/resources#customer-stories";
  return resolveLink("#", r.type, r.title);
}
