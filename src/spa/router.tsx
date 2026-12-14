import { forwardRef } from "react";
import { Link as RRLink, type LinkProps } from "react-router";

type WaspLinkProps = Omit<LinkProps, "to"> & {
  to: string;
  params?: Record<string, string | number>;
  search?: Record<string, string>;
  hash?: string;
};

export const Link = forwardRef<HTMLAnchorElement, WaspLinkProps>(function Link(
  { to, params, search, hash, ...rest },
  ref,
) {
  let path = to;
  for (const [k, v] of Object.entries(params ?? {}))
    path = path.replace(`:${k}`, encodeURIComponent(String(v)));
  if (search) path += `?${new URLSearchParams(search)}`;
  if (hash) path += `#${hash}`;
  return <RRLink ref={ref} to={path} {...rest} />;
});

const paths = {
  LandingPageRoute: "/",
  CareersRoute: "/careers",
  ProductsRoute: "/products",
  FaqRoute: "/faq",
  PartnerProgramRoute: "/partner-program",
  ResourcesRoute: "/resources",
  PrivacyRoute: "/privacy",
  LicencesRoute: "/licences",
  DeveloperGuideRoute: "/developers",
  DeveloperGuideArticleRoute: "/developers/:slug",
  EnterpriseSolutionRoute: "/solutions/enterprise",
  StartupSolutionRoute: "/solutions/startups",
  HealthcareSolutionRoute: "/solutions/healthcare",
  GovernmentDefenceSolutionRoute: "/solutions/government-defence",
  WorkforceSolutionRoute: "/solutions/workforce-people-services",
  IndustrySolutionRoute: "/solutions/:slug",
  LoginRoute: "/login",
  SignupRoute: "/signup",
  RequestPasswordResetRoute: "/request-password-reset",
  PasswordResetRoute: "/password-reset",
  EmailVerificationRoute: "/email-verification",
  AccountRoute: "/account",
  DemoAppRoute: "/demo-app",
  FileUploadRoute: "/file-upload",
  PricingPageRoute: "/pricing",
  CheckoutResultRoute: "/checkout",
  AdminRoute: "/admin",
  AdminUsersRoute: "/admin/users",
  AdminSettingsRoute: "/admin/settings",
  AdminCalendarRoute: "/admin/calendar",
  AdminUIButtonsRoute: "/admin/ui/buttons",
  AdminMessagesRoute: "/admin/messages",
} as const;

type Entry = {
  to: string;
  build: (opts?: {
    params?: Record<string, string | number>;
    search?: Record<string, string>;
    hash?: string;
  }) => string;
};

export const routes = Object.fromEntries(
  Object.entries(paths).map(([name, to]) => [
    name,
    {
      to,
      build: (opts = {}) => {
        let p: string = to;
        for (const [k, v] of Object.entries(opts.params ?? {}))
          p = p.replace(`:${k}`, encodeURIComponent(String(v)));
        const qs = opts.search ? `?${new URLSearchParams(opts.search)}` : "";
        return p + qs + (opts.hash ? `#${opts.hash}` : "");
      },
    } satisfies Entry,
  ]),
) as { [K in keyof typeof paths]: Entry };
