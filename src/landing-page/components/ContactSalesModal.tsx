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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../client/components/ui/select";
import { Textarea } from "../../client/components/ui/textarea";
import { cn } from "../../client/utils";
import { PillArrow, pillButtonClassName } from "./Buttons";
import { SignupModal } from "./SignupModal";

const ACCENT = "#F47920";

const COUNTRIES = [
  "India",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Singapore",
  "Australia",
  "Canada",
  "Other",
];
const JOB_FUNCTIONS = [
  "IT / Engineering",
  "Operations",
  "Finance",
  "Executive / Leadership",
  "Other",
];
const JOB_LEVELS = [
  "Individual contributor",
  "Manager",
  "Director",
  "VP / C-level",
];
const TEAM_SIZES = ["1–20 users", "21–100 users", "101–500 users", "500+ users"];
const DEPLOYMENT_OPTIONS = ["Cloud", "On-premise", "Hybrid", "Not sure yet"];

const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "ymail.com",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "msn.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "protonmail.com",
  "proton.me",
  "mail.com",
  "gmx.com",
  "yandex.com",
  "zoho.com",
  "rediffmail.com",
  "inbox.com",
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEBSITE_PATTERN = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/.*)?$/i;
const PHONE_PATTERN = /^\+[1-9]\d{7,14}$/;

function validateRequired(value: string, label: string): string | undefined {
  return value.trim() ? undefined : `${label} is required`;
}

function validateWorkEmail(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Work email is required";
  if (!EMAIL_PATTERN.test(trimmed)) return "Enter a valid email address";
  const domain = trimmed.split("@")[1]?.toLowerCase();
  if (domain && FREE_EMAIL_DOMAINS.has(domain)) {
    return "Please use your work email, not a personal address";
  }
  return undefined;
}

function validatePhone(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Phone number is required";
  const cleaned = trimmed.replace(/[\s()-]/g, "");
  if (!PHONE_PATTERN.test(cleaned)) {
    return "Enter a valid number with country code (e.g. +91 98765 43210)";
  }
  return undefined;
}

function validateWebsite(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Company website is required";
  if (!WEBSITE_PATTERN.test(trimmed)) {
    return "Enter a valid website (e.g. yourcompany.com)";
  }
  return undefined;
}

interface FormState {
  email: string;
  country: string;
  firstName: string;
  lastName: string;
  phone: string;
  companyWebsite: string;
  jobFunction: string;
  jobLevel: string;
  teamSize: string;
  deployment: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  email: "",
  country: "India",
  firstName: "",
  lastName: "",
  phone: "",
  companyWebsite: "",
  jobFunction: "",
  jobLevel: "",
  teamSize: "",
  deployment: "",
  notes: "",
};

type FormErrors = Partial<Record<keyof FormState, string>>;

type Phase = "idle" | "exiting" | "entering";
const TRANSITION_MS = 280;

export function ContactSalesModal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  function resetForm() {
    setStep(0);
    setPhase("idle");
    setForm(INITIAL_FORM);
    setErrors({});
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      setTimeout(resetForm, 200);
    }
  }

  function goToStep(next: number) {
    setPhase("exiting");
    setTimeout(() => {
      setStep(next);
      setPhase("entering");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setPhase("idle"));
      });
    }, TRANSITION_MS);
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

  function handleContinueFromEmail() {
    const nextErrors: FormErrors = {};
    const emailError = validateWorkEmail(form.email);
    const countryError = validateRequired(form.country, "Country/Region");
    if (emailError) nextErrors.email = emailError;
    if (countryError) nextErrors.country = countryError;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    goToStep(1);
  }

  function handleSubmitInfo() {
    const nextErrors: FormErrors = {};
    const checks: [keyof FormState, string | undefined][] = [
      ["firstName", validateRequired(form.firstName, "First name")],
      ["lastName", validateRequired(form.lastName, "Last name")],
      ["phone", validatePhone(form.phone)],
      ["companyWebsite", validateWebsite(form.companyWebsite)],
      ["jobFunction", validateRequired(form.jobFunction, "Job function")],
      ["jobLevel", validateRequired(form.jobLevel, "Job level")],
      ["teamSize", validateRequired(form.teamSize, "Team size")],
      ["deployment", validateRequired(form.deployment, "Deployment preference")],
    ];
    for (const [key, error] of checks) {
      if (error) nextErrors[key] = error;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    goToStep(2);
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
        className="top-[10vh] max-w-lg translate-y-0 gap-0 border-none bg-transparent p-0 shadow-none"
      >
        <div
          className={cn(
            "relative max-h-[85vh] overflow-y-auto rounded-lg bg-white p-9 shadow-2xl transition-all duration-300 ease-out",
            phase === "exiting" && "-translate-y-6 opacity-0",
            phase === "entering" && "translate-y-6 opacity-0",
            phase === "idle" && "translate-y-0 opacity-100",
          )}
        >
          <DialogClose className="text-muted-foreground hover:text-foreground absolute top-4 right-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-offset-2">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>

          <Stepper step={step} />

          <div className="mt-8">
          {step === 0 && (
            <EmailStep
              form={form}
              errors={errors}
              onChange={update}
              onContinue={handleContinueFromEmail}
            />
          )}
          {step === 1 && (
            <InfoStep
              form={form}
              errors={errors}
              onChange={update}
              onBack={() => goToStep(0)}
              onSubmit={handleSubmitInfo}
            />
          )}
          {step === 2 && <CompleteStep />}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Stepper({ step }: { step: number }) {
  const labels = ["Your email", "Your info", step === 2 ? "Complete" : "Let's talk"];

  return (
    <div className="flex gap-6">
      {labels.map((label, i) => {
        const isDone = i < step || step === 2;
        const isActive = i === step && step !== 2;

        return (
          <div key={label} className="flex-1">
            <div className="flex items-center gap-2">
              {isDone ? (
                <span
                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: ACCENT }}
                >
                  <Check className="h-3 w-3 text-white" strokeWidth={3} />
                </span>
              ) : isActive ? (
                <span
                  className="h-4 w-4 shrink-0 rounded-full border-2"
                  style={{ borderColor: ACCENT }}
                />
              ) : (
                <span className="bg-muted h-4 w-4 shrink-0 rounded-full" />
              )}
              <span
                className={cn(
                  "truncate text-sm font-semibold",
                  isDone || isActive ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </div>
            <div className="bg-muted mt-2 h-1 w-full overflow-hidden rounded-full">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: i <= step ? "100%" : "0%",
                  backgroundColor: ACCENT,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs font-medium text-red-500">{message}</p>;
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  optional,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  optional?: boolean;
}) {
  return (
    <div>
      <Label htmlFor={id}>
        {label}
        {optional && (
          <span className="text-muted-foreground ml-1 font-normal">Optional</span>
        )}
      </Label>
      <div className="relative mt-1.5">
        <Input
          id={id}
          type={type}
          value={value}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "bg-[#F6F9FC]",
            error && "border-red-500 pr-9 focus-visible:ring-red-500",
          )}
        />
        {error && (
          <CircleAlert className="absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-red-500" />
        )}
      </div>
      <FieldError message={error} />
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
  description,
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  description?: string;
  error?: string;
}) {
  return (
    <div>
      <Label>{label}</Label>
      {description && (
        <p className="text-muted-foreground mt-1 text-xs">{description}</p>
      )}
      <Select value={value || undefined} onValueChange={onChange}>
        <SelectTrigger
          className={cn(
            "mt-1.5 bg-[#F6F9FC]",
            error && "border-red-500 focus:ring-red-500",
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldError message={error} />
    </div>
  );
}

function EmailStep({
  form,
  errors,
  onChange,
  onContinue,
}: {
  form: FormState;
  errors: FormErrors;
  onChange: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
  onContinue: () => void;
}) {
  return (
    <div>
      <h2 className="text-foreground text-2xl font-bold tracking-tight">
        Let's get you to the right place
      </h2>
      <p className="text-muted-foreground mt-2">
        Share a few details and our sales team will reach out.
      </p>

      <div className="mt-8 space-y-5">
        <TextField
          id="cs-email"
          label="Work email"
          type="email"
          placeholder="you@company.com"
          value={form.email}
          error={errors.email}
          onChange={(v) => onChange("email", v)}
        />
        <SelectField
          label="Country/Region"
          value={form.country}
          error={errors.country}
          onChange={(v) => onChange("country", v)}
          options={COUNTRIES}
          placeholder="Select a country"
        />
        <p className="text-muted-foreground text-sm leading-6">
          We work with businesses across India and 30+ countries worldwide —
          from domestic teams to organizations expanding internationally.
        </p>
        <p className="text-muted-foreground text-sm leading-6">
          Fill out this form and our sales team will reach out to see how
          Axpert can support you, wherever you're building.
        </p>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          type="button"
          onClick={onContinue}
          className={pillButtonClassName("primary")}
        >
          Continue
          <PillArrow />
        </button>
      </div>
    </div>
  );
}

function InfoStep({
  form,
  errors,
  onChange,
  onBack,
  onSubmit,
}: {
  form: FormState;
  errors: FormErrors;
  onChange: <K extends keyof FormState>(key: K, value: FormState[K]) => void;
  onBack: () => void;
  onSubmit: () => void;
}) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <TextField
          id="cs-first-name"
          label="First name"
          placeholder="Jane"
          value={form.firstName}
          error={errors.firstName}
          onChange={(v) => onChange("firstName", v)}
        />
        <TextField
          id="cs-last-name"
          label="Last name"
          placeholder="Diaz"
          value={form.lastName}
          error={errors.lastName}
          onChange={(v) => onChange("lastName", v)}
        />
      </div>

      <div className="mt-5">
        <TextField
          id="cs-phone"
          label="Phone number"
          type="tel"
          placeholder="+91 98765 43210"
          value={form.phone}
          error={errors.phone}
          onChange={(v) => onChange("phone", v)}
        />
      </div>

      <div className="mt-5">
        <TextField
          id="cs-website"
          label="Company website"
          placeholder="yourcompany.com"
          value={form.companyWebsite}
          error={errors.companyWebsite}
          onChange={(v) => onChange("companyWebsite", v)}
        />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <SelectField
          label="Job function"
          value={form.jobFunction}
          error={errors.jobFunction}
          onChange={(v) => onChange("jobFunction", v)}
          options={JOB_FUNCTIONS}
          placeholder="Select a job function"
        />
        <SelectField
          label="Job level"
          value={form.jobLevel}
          error={errors.jobLevel}
          onChange={(v) => onChange("jobLevel", v)}
          options={JOB_LEVELS}
          placeholder="Select a job level"
        />
      </div>

      <div className="mt-5">
        <SelectField
          label="Team size"
          description="How many users will access the application?"
          value={form.teamSize}
          error={errors.teamSize}
          onChange={(v) => onChange("teamSize", v)}
          options={TEAM_SIZES}
          placeholder="Select a range"
        />
      </div>

      <div className="mt-5">
        <SelectField
          label="Deployment preference"
          description="Cloud, on-premise, or hybrid?"
          value={form.deployment}
          error={errors.deployment}
          onChange={(v) => onChange("deployment", v)}
          options={DEPLOYMENT_OPTIONS}
          placeholder="Select an option"
        />
      </div>

      <div className="mt-5">
        <Label htmlFor="cs-notes">
          Anything else?{" "}
          <span className="text-muted-foreground font-normal">Optional</span>
        </Label>
        <Textarea
          id="cs-notes"
          placeholder="Tell us more about your project, needs, and timeline"
          value={form.notes}
          onChange={(e) => onChange("notes", e.target.value)}
          className="mt-1.5 bg-[#F6F9FC]"
        />
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="text-foreground text-sm font-semibold transition-colors hover:text-[#F47920]"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onSubmit}
          className={pillButtonClassName("primary")}
        >
          Submit
          <PillArrow />
        </button>
      </div>
    </div>
  );
}

function CompleteStep() {
  return (
    <div className="flex flex-col items-center py-4 text-center">
      <span
        className="flex h-14 w-14 items-center justify-center rounded-full"
        style={{ backgroundColor: ACCENT }}
      >
        <Check className="h-7 w-7 text-white" strokeWidth={3} />
      </span>
      <h2 className="text-foreground mt-6 text-2xl font-bold tracking-tight">
        Thank you!
      </h2>
      <p className="text-muted-foreground mt-2">
        Our team will get back to you within one business day.
      </p>
      <div className="bg-muted/40 mt-8 w-full rounded-lg px-6 py-4 text-sm">
        <span className="text-muted-foreground">Want to get started now? </span>
        <SignupModal className="font-semibold text-[#F47920] transition-colors duration-300 hover:text-[#C85C0A]">
          Sign up
        </SignupModal>
      </div>
    </div>
  );
}
