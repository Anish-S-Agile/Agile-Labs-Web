import { useEffect, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { http, session } from "./api";

type AuthUser = any;
let cache: { token: string | null; user: AuthUser | null } = { token: null, user: null };

export function useAuth() {
  const token = useSyncExternalStore(session.subscribe, session.get);
  const [state, setState] = useState<{ data: AuthUser | null; isLoading: boolean }>({
    data: token && cache.token === token ? cache.user : null,
    isLoading: !!token,
  });
  useEffect(() => {
    if (!token) {
      setState({ data: null, isLoading: false });
      return;
    }
    let live = true;
    http("/auth/me").then(
      (out) => {
        const user = out && "json" in out ? out.json : out;
        cache = { token, user };
        live && setState({ data: user, isLoading: false });
      },
      () => live && setState({ data: null, isLoading: false }),
    );
    return () => void (live = false);
  }, [token]);
  return state;
}

export async function logout() {
  try {
    await http("/auth/logout", { method: "POST" });
  } finally {
    session.set(null);
  }
}

function Form({
  fields, submit, onDone, extra,
}: {
  fields: { name: string; label: string; type: string }[];
  submit: (v: Record<string, string>) => Promise<string | void>;
  onDone?: () => void;
  extra?: ReactNode;
}) {
  const [error, setError] = useState<string>();
  const [msg, setMsg] = useState<string>();
  const [busy, setBusy] = useState(false);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setError(undefined); setMsg(undefined);
    const v = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    try {
      const m = await submit(v);
      if (m) setMsg(m);
      onDone?.();
    } catch (err: any) {
      setError(err.message);
    } finally { setBusy(false); }
  }
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {fields.map((f) => (
        <label key={f.name} className="block text-sm font-medium">
          {f.label}
          <input name={f.name} type={f.type} required
            className="mt-1 w-full rounded-md border px-3 py-2" />
        </label>
      ))}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {msg && <p className="text-sm text-green-600">{msg}</p>}
      <button disabled={busy} className="w-full rounded-md bg-accent px-4 py-2 font-semibold">
        {busy ? "…" : "Submit"}
      </button>
      {extra}
    </form>
  );
}

const email = { name: "email", label: "E-mail", type: "email" };
const password = { name: "password", label: "Password", type: "password" };

export function LoginForm() {
  const nav = useNavigate();
  return (
    <Form fields={[email, password]} onDone={() => nav("/demo-app")}
      submit={async (v) => {
        const r = await http("/auth/email/login", { method: "POST", body: v });
        session.set(r.sessionId);
      }} />
  );
}
export function SignupForm() {
  return (
    <Form fields={[email, password]}
      submit={async (v) => {
        await http("/auth/email/signup", { method: "POST", body: v });
        return "Check your inbox to verify your email.";
      }} />
  );
}
export function ForgotPasswordForm() {
  return (
    <Form fields={[email]}
      submit={async (v) => {
        await http("/auth/email/request-password-reset", { method: "POST", body: v });
        return "If that account exists, a reset email was sent.";
      }} />
  );
}
export function ResetPasswordForm() {
  const token = new URLSearchParams(location.search).get("token") ?? "";
  return (
    <Form fields={[{ ...password, label: "New password" }]}
      submit={async (v) => {
        await http("/auth/email/reset-password", { method: "POST", body: { token, password: v.password } });
        return "Password reset. You can log in now.";
      }} />
  );
}
export function VerifyEmailForm() {
  const token = new URLSearchParams(location.search).get("token") ?? "";
  const [msg, setMsg] = useState("Verifying…");
  useEffect(() => {
    http("/auth/email/verify-email", { method: "POST", body: { token } }).then(
      () => setMsg("Email verified. You can log in now."),
      (e) => setMsg(e.message),
    );
  }, [token]);
  return <p>{msg}</p>;
}
