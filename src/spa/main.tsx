import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Navigate, type RouteObject } from "react-router";
import { App } from "../client/App";
import { NotFoundPage } from "../client/components/NotFoundPage";
import { useAuth } from "./auth";

import { LandingPage } from "../landing-page/LandingPage";
import { CareersPage } from "../landing-page/CareersPage";
import { ProductsPage } from "../landing-page/products/ProductsPage";
import { FaqPage } from "../landing-page/faq/FaqPage";
import { PartnerProgramPage } from "../landing-page/partners/PartnerProgramPage";
import { ResourcesPage } from "../landing-page/resources/ResourcesPage";
import { PrivacyPage } from "../landing-page/legal/PrivacyPage";
import { LicencesPage } from "../landing-page/legal/LicencesPage";
import { DeveloperGuidePage } from "../landing-page/DeveloperGuidePage";
import { DeveloperGuideArticlePage } from "../landing-page/DeveloperGuideArticlePage";
import { EnterprisePage } from "../landing-page/solutions/EnterprisePage";
import { StartupPage } from "../landing-page/solutions/StartupPage";
import { HealthcarePage } from "../landing-page/solutions/HealthcarePage";
import { GovernmentDefencePage } from "../landing-page/solutions/GovernmentDefencePage";
import { WorkforcePage } from "../landing-page/solutions/WorkforcePage";
import { IndustrySolutionPage } from "../landing-page/solutions/IndustrySolutionPage";
import { LoginPage } from "../auth/LoginPage";
import { SignupPage } from "../auth/SignupPage";
import { EmailVerificationPage } from "../auth/email-and-pass/EmailVerificationPage";
import { PasswordResetPage } from "../auth/email-and-pass/PasswordResetPage";
import { RequestPasswordResetPage } from "../auth/email-and-pass/RequestPasswordResetPage";
import { AccountPage } from "../user/AccountPage";
import { DemoAppPage } from "../demo-ai-app/DemoAppPage";
import { FileUploadPage } from "../file-upload/FileUploadPage";
import { PricingPage } from "../payment/PricingPage";
import { CheckoutResultPage } from "../payment/CheckoutResultPage";
import { AnalyticsDashboardPage } from "../admin/dashboards/analytics/AnalyticsDashboardPage";
import { UsersDashboardPage } from "../admin/dashboards/users/UsersDashboardPage";
import { MessagesPage } from "../admin/dashboards/messages/MessagesPage";
import { CalendarPage } from "../admin/elements/calendar/CalendarPage";
import { SettingsPage } from "../admin/elements/settings/SettingsPage";
import { ButtonsPage } from "../admin/elements/ui-elements/ButtonsPage";

function Protected({ children }: { children: React.ReactElement }) {
  const { data: user, isLoading } = useAuth();
  if (isLoading) return null;
  return user ? children : <Navigate to="/login" replace />;
}

const pub = (path: string, C: React.ComponentType): RouteObject => ({ path, element: <C /> });
const priv = (path: string, C: React.ComponentType): RouteObject => ({
  path,
  element: <Protected><C /></Protected>,
});

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      pub("/", LandingPage),
      pub("/careers", CareersPage),
      pub("/products", ProductsPage),
      pub("/faq", FaqPage),
      pub("/partner-program", PartnerProgramPage),
      pub("/resources", ResourcesPage),
      pub("/privacy", PrivacyPage),
      pub("/licences", LicencesPage),
      pub("/developers", DeveloperGuidePage),
      pub("/developers/:slug", DeveloperGuideArticlePage),
      pub("/solutions/enterprise", EnterprisePage),
      pub("/solutions/startups", StartupPage),
      pub("/solutions/healthcare", HealthcarePage),
      pub("/solutions/government-defence", GovernmentDefencePage),
      pub("/solutions/workforce-people-services", WorkforcePage),
      pub("/solutions/:slug", IndustrySolutionPage),
      pub("/pricing", PricingPage),
      pub("/login", LoginPage),
      pub("/signup", SignupPage),
      pub("/request-password-reset", RequestPasswordResetPage),
      pub("/password-reset", PasswordResetPage),
      pub("/email-verification", EmailVerificationPage),
      priv("/account", AccountPage),
      priv("/demo-app", DemoAppPage),
      priv("/file-upload", FileUploadPage),
      priv("/checkout", CheckoutResultPage),
      priv("/admin", AnalyticsDashboardPage),
      priv("/admin/users", UsersDashboardPage),
      priv("/admin/settings", SettingsPage),
      priv("/admin/calendar", CalendarPage),
      priv("/admin/ui/buttons", ButtonsPage),
      priv("/admin/messages", MessagesPage),
      pub("*", NotFoundPage),
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
