import { useEffect, useMemo } from "react";
import { Outlet, useLocation } from "react-router";
import { routes } from "wasp/client/router";
import { Toaster } from "../client/components/ui/toaster";
import "./Main.css";
import { NavBar } from "./components/NavBar/NavBar";
import {
  demoNavigationitems,
  marketingNavigationItems,
} from "./components/NavBar/constants";
import { SmoothScroll, lenisInstance } from "./components/SmoothScroll";
import { CookieConsentBanner } from "./components/cookie-consent/Banner";

/**
 * use this component to wrap all child components
 * this is useful for templates, themes, and context
 */
export function App() {
  const location = useLocation();
  const isMarketingPage = useMemo(() => {
    const marketingRoutes: string[] = [
      routes.LandingPageRoute.to,
      routes.PricingPageRoute.to,
      routes.CareersRoute.to,
      routes.ProductsRoute.to,
      routes.FaqRoute.to,
      routes.PartnerProgramRoute.to,
      routes.ResourcesRoute.to,
      routes.PrivacyRoute.to,
      routes.LicencesRoute.to,
    ];
    return (
      marketingRoutes.includes(location.pathname) ||
      location.pathname.startsWith(routes.DeveloperGuideRoute.to) ||
      // Covers every /solutions/* page (Enterprise, Startups, Healthcare,
      // and the other 7 industry pages) instead of listing each one.
      location.pathname.startsWith("/solutions")
    );
  }, [location]);

  const navigationItems = isMarketingPage
    ? marketingNavigationItems
    : demoNavigationitems;

  const shouldDisplayAppNavBar = useMemo(() => {
    return (
      location.pathname !== routes.LoginRoute.build() &&
      location.pathname !== routes.SignupRoute.build()
    );
  }, [location]);

  const isAdminDashboard = useMemo(() => {
    return location.pathname.startsWith(routes.AdminRoute.to);
  }, [location]);

  // New page → start at the top (header). Same page + #hash → jump to that section.
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const jump = () => {
        const el = document.getElementById(id);
        if (el && lenisInstance) lenisInstance.scrollTo(el, { immediate: true, force: true });
        else el?.scrollIntoView();
      };
      // Re-align a few times: images/animations loading above the target shift it.
      const timers = [50, 400, 900, 1600].map((ms) => setTimeout(jump, ms));
      return () => timers.forEach(clearTimeout);
    }
    if (lenisInstance) lenisInstance.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname, location.hash]);

  return (
    <>
      <SmoothScroll />
      <div className="bg-background text-foreground min-h-screen">
        {isAdminDashboard ? (
          <Outlet />
        ) : (
          <>
            {shouldDisplayAppNavBar && (
              <NavBar navigationItems={navigationItems} />
            )}
            <div className="mx-auto w-full">
              <Outlet />
            </div>
          </>
        )}
      </div>
      <Toaster position="bottom-right" />
      <CookieConsentBanner />
    </>
  );
}
