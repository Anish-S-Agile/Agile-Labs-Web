import { Check, CircleAlert, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "../../client/components/ui/dialog";
import { Input } from "../../client/components/ui/input";
import { Label } from "../../client/components/ui/label";
import { Textarea } from "../../client/components/ui/textarea";
import { cn } from "../../client/utils";
import { PillArrow, pillButtonClassName } from "../components/Buttons";

const ACCENT = "#F47920";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormState {
  name: string;
  email: string;
  linkedIn: string;
  message: string;
}

const INITIAL_FORM: FormState = { name: "", email: "", linkedIn: "", message: "" };

type FormErrors = Partial<Record<keyof FormState, string>>;

export function ApplyModal({
  role,
  children,
  className,
}: {
  /** The role title this application is for — omit for a general "send us your resume" application. */
  role?: string;
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      setTimeout(() => {
        setSubmitted(false);
        setForm(INITIAL_FORM);
        setErrors({});
      }, 200);
    }
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function handleSubmit() {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = "Name is required";
    if (!form.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger type="button" className={className}>
        {children}
      </DialogTrigger>
      <DialogContent
        hideCloseButton
        overlayStyle={{
          backgroundImage: [
            "radial-gradient(60% 50% at 15% 85%, rgba(244,121,32,0.35) 0%, transparent 70%)",
            "radial-gradient(60% 50% at 85% 15%, rgba(124,92,224,0.35) 0%, transparent 70%)",
          ].join(", "),
        }}
        className="top-[10vh] max-w-md translate-y-0 gap-0 border-none bg-transparent p-0 shadow-none"
      >
        <div className="relative max-h-[85vh] overflow-y-auto rounded-lg bg-white p-9 shadow-2xl">
          <DialogClose className="text-muted-foreground hover:text-foreground absolute top-4 right-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-offset-2">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>

          {submitted ? (
            <div className="flex flex-col items-center py-4 text-center">
              <span
                className="check-pop flex h-14 w-14 items-center justify-center rounded-full"
                style={{ backgroundColor: ACCENT }}
              >
                <Check className="h-7 w-7 text-white" strokeWidth={3} />
              </span>
              <h2 className="text-foreground mt-6 text-2xl font-bold tracking-tight">
                Thanks for reaching out!
              </h2>
              <p className="text-muted-foreground mt-2">
                Our talent team will review your details and get back to you
                if there&rsquo;s a fit{role ? ` for ${role}` : ""}.
              </p>
            </div>
          ) : (
            <div>
              <h2 className="text-foreground text-2xl font-bold tracking-tight">
                {role ? `Apply — ${role}` : "Send us your resume"}
              </h2>
              <p className="text-muted-foreground mt-2">
                Tell us a bit about yourself and we&rsquo;ll be in touch.
              </p>

              <div className="mt-8 space-y-5">
                <div>
                  <Label htmlFor="apply-name">Full name</Label>
                  <div className="relative mt-1.5">
                    <Input
                      id="apply-name"
                      value={form.name}
                      placeholder="Jane Diaz"
                      aria-invalid={Boolean(errors.name)}
                      onChange={(e) => update("name", e.target.value)}
                      className={cn(
                        "bg-[#F6F9FC]",
                        errors.name && "border-red-500 pr-9 focus-visible:ring-red-500",
                      )}
                    />
                    {errors.name && (
                      <CircleAlert className="absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-red-500" />
                    )}
                  </div>
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="apply-email">Email</Label>
                  <div className="relative mt-1.5">
                    <Input
                      id="apply-email"
                      type="email"
                      value={form.email}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      onChange={(e) => update("email", e.target.value)}
                      className={cn(
                        "bg-[#F6F9FC]",
                        errors.email && "border-red-500 pr-9 focus-visible:ring-red-500",
                      )}
                    />
                    {errors.email && (
                      <CircleAlert className="absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-red-500" />
                    )}
                  </div>
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-500">{errors.email}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="apply-linkedin">
                    LinkedIn or portfolio{" "}
                    <span className="text-muted-foreground font-normal">Optional</span>
                  </Label>
                  <Input
                    id="apply-linkedin"
                    value={form.linkedIn}
                    placeholder="linkedin.com/in/you"
                    onChange={(e) => update("linkedIn", e.target.value)}
                    className="mt-1.5 bg-[#F6F9FC]"
                  />
                </div>

                <div>
                  <Label htmlFor="apply-message">
                    Anything else?{" "}
                    <span className="text-muted-foreground font-normal">Optional</span>
                  </Label>
                  <Textarea
                    id="apply-message"
                    value={form.message}
                    placeholder="Tell us why you'd be a great fit"
                    onChange={(e) => update("message", e.target.value)}
                    className="mt-1.5 bg-[#F6F9FC]"
                  />
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button type="button" onClick={handleSubmit} className={pillButtonClassName("primary")}>
                  Submit application
                  <PillArrow />
                </button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
