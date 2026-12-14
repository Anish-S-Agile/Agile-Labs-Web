import { X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { LoginForm } from "wasp/client/auth";
import { Link as WaspRouterLink, routes } from "wasp/client/router";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "../../client/components/ui/dialog";
import { SignupModal } from "./SignupModal";

const ACCENT = "#F47920";
const ACCENT_HOVER = "#C85C0A";

export function LoginModal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger type="button" className={className}>
        {children}
      </DialogTrigger>
      <DialogContent
        hideCloseButton
        overlayStyle={{
          backgroundImage: [
            "radial-gradient(60% 50% at 15% 85%, rgba(244,121,32,0.35) 0%, transparent 70%)",
            "radial-gradient(60% 50% at 85% 15%, rgba(26,111,196,0.30) 0%, transparent 70%)",
          ].join(", "),
          backdropFilter: "blur(8px)",
        }}
        className="top-[10vh] max-w-lg translate-y-0 gap-0 border-none bg-transparent p-0 shadow-none"
      >
        <div data-lenis-prevent className="axpert-auth relative max-h-[85vh] overflow-y-auto rounded-2xl border border-black/5 bg-white p-9 pt-11 shadow-[0_30px_80px_-20px_rgba(10,14,39,0.55)] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-[#F47920] before:via-[#FF5996] before:to-[#1A6FC4]">
          <DialogClose className="text-muted-foreground hover:text-foreground absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/5 opacity-80 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-offset-2">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>

          <h2 className="text-foreground text-2xl font-bold tracking-tight">
            Sign in
          </h2>
          <p className="text-muted-foreground mt-2">
            Welcome back. Sign in to your Axpert account.
          </p>

          <div className="mt-6">
            <LoginForm
              appearance={{
                colors: {
                  brand: ACCENT,
                  brandAccent: ACCENT_HOVER,
                  submitButtonText: "#ffffff",
                },
              }}
            />
          </div>

          <p className="text-muted-foreground mt-4 text-center text-sm">
            <WaspRouterLink
              to={routes.RequestPasswordResetRoute.to}
              className="font-medium"
              style={{ color: ACCENT }}
            >
              Forgot your password?
            </WaspRouterLink>
          </p>

          <p className="text-muted-foreground mt-4 text-center text-sm">
            Don't have an account?{" "}
            <SignupModal className="font-semibold text-[#F47920] transition-colors duration-300 hover:text-[#C85C0A]">
              Sign up
            </SignupModal>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
