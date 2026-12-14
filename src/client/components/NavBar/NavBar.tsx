import { ChevronDown, Menu } from "lucide-react";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Link as ReactRouterLink } from "react-router";
import { useAuth } from "wasp/client/auth";
import { Link as WaspRouterLink, routes } from "wasp/client/router";
import {
  PillArrow,
  pillButtonClassName,
} from "../../../landing-page/components/Buttons";
import { ContactSalesModal } from "../../../landing-page/components/ContactSalesModal";
import { LoginModal } from "../../../landing-page/components/LoginModal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../../../client/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../../client/components/ui/sheet";
import { throttleWithTrailingInvocation } from "../../../shared/utils";
import { UserDropdown } from "../../../user/UserDropdown";
import { UserMenuItems } from "../../../user/UserMenuItems";
import { cn } from "../../utils";

export interface NavigationSubItem {
  name: string;
  to: string;
  /** One level of nesting only — renders as a side submenu on desktop and an indented list on mobile. */
  children?: NavigationSubItem[];
}

export interface NavigationItem {
  name: string;
  to?: string;
  children?: NavigationSubItem[];
}

export function NavBar({
  navigationItems,
}: {
  navigationItems: NavigationItem[];
}) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const throttledHandler = throttleWithTrailingInvocation(() => {
      setIsScrolled(window.scrollY > 0);
    }, 50);

    window.addEventListener("scroll", throttledHandler);

    return () => {
      window.removeEventListener("scroll", throttledHandler);
      throttledHandler.cancel();
    };
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          isScrolled && "top-4",
        )}
      >
        <div
          className={cn("transition-all duration-300", {
            "bg-background/90 border-border mx-4 rounded-full border pr-2 shadow-lg backdrop-blur-lg md:mx-20 lg:pr-0":
              isScrolled,
            "bg-background/80 border-border mx-0 border-b backdrop-blur-lg":
              !isScrolled,
          })}
        >
          <nav
            className={cn(
              "mx-auto flex max-w-[88rem] items-center justify-between transition-all duration-300",
              {
                "p-3 lg:px-6": isScrolled,
                "border-border border-x p-6 lg:px-8": !isScrolled,
              },
            )}
            aria-label="Global"
          >
            <div className="flex items-center gap-6">
              <WaspRouterLink
                to={routes.LandingPageRoute.to}
                className="text-foreground hover:text-primary flex items-center transition-colors duration-300 ease-in-out"
              >
                <NavLogo isScrolled={isScrolled} />
              </WaspRouterLink>

              <ul className="ml-4 hidden items-center gap-6 lg:flex">
                {renderNavigationItems(navigationItems)}
              </ul>
            </div>
            <NavBarMobileMenu
              isScrolled={isScrolled}
              navigationItems={navigationItems}
            />
            <NavBarDesktopUserDropdown isScrolled={isScrolled} />
          </nav>
        </div>
      </header>
    </>
  );
}

function NavBarDesktopUserDropdown({ isScrolled }: { isScrolled: boolean }) {
  const { data: user, isLoading: isUserLoading } = useAuth();

  return (
    <div className="hidden items-center justify-end gap-3 lg:flex lg:flex-1">
      {isUserLoading ? null : !user ? (
        <div className="ml-3 flex items-center gap-2">
          <LoginModal
            className={pillButtonClassName("secondary", "!px-4 !py-2 !text-xs")}
          >
            Sign in
            <PillArrow />
          </LoginModal>
          <ContactSalesModal
            className={pillButtonClassName("primary", "!px-4 !py-2 !text-xs")}
          >
            Contact sales
            <PillArrow />
          </ContactSalesModal>
        </div>
      ) : (
        <div className="ml-3">
          <UserDropdown user={user} />
        </div>
      )}
    </div>
  );
}

function NavBarMobileMenu({
  isScrolled,
  navigationItems,
}: {
  isScrolled: boolean;
  navigationItems: NavigationItem[];
}) {
  const { data: user, isLoading: isUserLoading } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex lg:hidden">
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetTrigger asChild>
          <button
            type="button"
            className={cn(
              "text-muted-foreground hover:text-muted hover:bg-accent inline-flex items-center justify-center rounded-md transition-colors",
            )}
          >
            <span className="sr-only">Open main menu</span>
            <Menu
              className={cn("transition-all duration-300", {
                "size-8 p-1": !isScrolled,
                "size-6 p-0.5": isScrolled,
              })}
              aria-hidden="true"
            />
          </button>
        </SheetTrigger>
        <SheetContent side="right" className="w-[300px] sm:w-[400px]">
          <SheetHeader>
            <SheetTitle className="flex items-center">
              <WaspRouterLink to={routes.LandingPageRoute.to}>
                <span className="sr-only">Agile Labs</span>
                <NavLogo isScrolled={false} />
              </WaspRouterLink>
            </SheetTitle>
          </SheetHeader>
          <div className="mt-6 flow-root">
            <div className="divide-border -my-6 divide-y">
              <ul className="space-y-2 py-6">
                {renderNavigationItems(navigationItems, setMobileMenuOpen)}
              </ul>
              <div className="flex flex-col gap-2 py-6">
                {isUserLoading ? null : !user ? (
                  <>
                    <LoginModal
                      className={pillButtonClassName(
                        "secondary",
                        "justify-center",
                      )}
                    >
                      Sign in
                      <PillArrow />
                    </LoginModal>
                    <ContactSalesModal
                      className={pillButtonClassName(
                        "primary",
                        "justify-center",
                      )}
                    >
                      Contact sales
                      <PillArrow />
                    </ContactSalesModal>
                  </>
                ) : (
                  <ul className="space-y-2">
                    <UserMenuItems
                      user={user}
                      onItemClick={() => setMobileMenuOpen(false)}
                    />
                  </ul>
                )}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

function renderNavigationItems(
  navigationItems: NavigationItem[],
  setMobileMenuOpen?: Dispatch<SetStateAction<boolean>>,
) {
  const menuStyles = cn({
    "block rounded-lg px-3 py-2 text-sm font-medium leading-7 text-foreground hover:bg-accent hover:text-accent-foreground transition-colors":
      !!setMobileMenuOpen,
    "text-sm font-normal leading-6 text-foreground duration-300 ease-in-out hover:text-primary transition-colors":
      !setMobileMenuOpen,
  });

  return navigationItems.map((item) => {
    if (item.children?.length) {
      if (setMobileMenuOpen) {
        return (
          <li key={item.name} className="space-y-1">
            <p className="text-muted-foreground px-3 py-2 text-xs font-semibold tracking-wide uppercase">
              {item.name}
            </p>
            <ul>
              {item.children.map((child) => (
                <li key={child.name}>
                  {child.children?.length ? (
                    <>
                      <p className="text-muted-foreground px-3 py-2 text-xs font-semibold tracking-wide uppercase">
                        {child.name}
                      </p>
                      <ul className="ml-3 space-y-1">
                        {child.children.map((grandchild) => (
                          <li key={grandchild.name}>
                            <ReactRouterLink
                              to={grandchild.to}
                              className={menuStyles}
                              onClick={() => setMobileMenuOpen(false)}
                              target={
                                grandchild.to.startsWith("http")
                                  ? "_blank"
                                  : undefined
                              }
                            >
                              {grandchild.name}
                            </ReactRouterLink>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <ReactRouterLink
                      to={child.to}
                      className={menuStyles}
                      onClick={() => setMobileMenuOpen(false)}
                      target={child.to.startsWith("http") ? "_blank" : undefined}
                    >
                      {child.name}
                    </ReactRouterLink>
                  )}
                </li>
              ))}
            </ul>
          </li>
        );
      }

      return (
        <li key={item.name}>
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger
              className={cn(
                menuStyles,
                "inline-flex items-center gap-1 outline-none",
              )}
            >
              {item.name}
              <ChevronDown className="size-3.5" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-48">
              {item.children.map((child) =>
                child.children?.length ? (
                  <DropdownMenuSub key={child.name}>
                    <DropdownMenuSubTrigger>{child.name}</DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                      <DropdownMenuSubContent className="min-w-48">
                        {child.children.map((grandchild) => (
                          <DropdownMenuItem key={grandchild.name} asChild>
                            <ReactRouterLink
                              to={grandchild.to}
                              target={
                                grandchild.to.startsWith("http")
                                  ? "_blank"
                                  : undefined
                              }
                            >
                              {grandchild.name}
                            </ReactRouterLink>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </DropdownMenuSub>
                ) : (
                  <DropdownMenuItem key={child.name} asChild>
                    <ReactRouterLink
                      to={child.to}
                      target={child.to.startsWith("http") ? "_blank" : undefined}
                    >
                      {child.name}
                    </ReactRouterLink>
                  </DropdownMenuItem>
                ),
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </li>
      );
    }

    return (
      <li key={item.name}>
        <ReactRouterLink
          to={item.to ?? "#"}
          className={menuStyles}
          onClick={setMobileMenuOpen && (() => setMobileMenuOpen(false))}
          target={item.to?.startsWith("http") ? "_blank" : undefined}
        >
          {item.name}
        </ReactRouterLink>
      </li>
    );
  });
}

function NavLogo({ isScrolled }: { isScrolled: boolean }) {
  return (
    <img
      className={cn("w-auto object-contain transition-all duration-500", {
        "h-8": !isScrolled,
        "h-7": isScrolled,
      })}
      src="/assets/Axpert.png"
      alt="Agile Labs"
    />
  );
}
