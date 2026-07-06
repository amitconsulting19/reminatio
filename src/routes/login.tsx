import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell } from "@/components/AuthShell";
import { PillButton } from "@/components/PillButton";
import { useAppStore } from "@/stores/app-store";
import { toast } from "@/stores/toast-store";
import { Eye, EyeOff, Lock, ShieldCheck, Zap, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — Auxilium One Brain" },
      { name: "description", content: "Sign in to your decision ledger." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LoginPage,
});

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LoginPage() {
  const nav = useNavigate();
  const login = useAppStore((s) => s.login);
  const reset = useAppStore((s) => s.reset);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: typeof errors = {};
    if (!email) errs.email = "Work email is required.";
    else if (!emailRe.test(email)) errs.email = "Enter a valid email address.";
    if (!password) errs.password = "Password is required.";
    else if (password.length < 6) errs.password = "Password must be at least 6 characters.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSubmitting(true);

    if (password === "locked") {
      setTimeout(() => nav({ to: "/account-locked" }), 300);
      return;
    }
    if (password === "new") {
      reset();
      login({ flags: { sessionStarted: false, m1Done: false, m2Done: false, m3Done: false, m4Done: false } });
      setTimeout(() => nav({ to: "/sessions/new" }), 300);
      return;
    }

    login({
      flags: {
        sessionStarted: true,
        m1Done: true,
        m2Done: true,
        m3Done: true,
        m4Done: false,
      },
    });
    toast.success("Signed in — welcome back");
    setTimeout(() => nav({ to: "/dashboard" }), 300);
  }

  const ssoStyle =
    "flex items-center justify-center gap-2 rounded-[10px] border border-bd2 bg-[rgba(255,255,255,0.04)] px-4 py-3 text-[0.72rem] uppercase tracking-[0.14em] text-g700 hover:bg-[rgba(255,255,255,0.08)] hover:text-cream transition-colors";

  return (
    <AuthShell
      eyebrow="Welcome back"
      heading="Sign in to your decision ledger."
      sub="Every access is logged into an append-only chain. Your session activity is verifiable end-to-end."
      trust={[
        { icon: <ShieldCheck className="h-3.5 w-3.5" />, label: "SSO with Azure AD, Okta, Google" },
        { icon: <Lock className="h-3.5 w-3.5" />, label: "MFA-enforced for governance roles" },
        { icon: <Zap className="h-3.5 w-3.5" />, label: "SOC 2 Type II · ISO 27001" },
      ]}
    >
      <div className="rounded-[16px] border border-bd2 bg-bg2 p-9 shadow-[0_20px_60px_rgba(0,0,0,.4)]">
        <h2
          className="text-cream"
          style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 500, letterSpacing: "0.02em" }}
        >
          Sign in to Auxilium One Brain
        </h2>
        <p className="mt-2 text-[0.85rem] text-g600" style={{ fontFamily: "var(--font-body)" }}>
          Use your organisation credentials.
        </p>

        {/* SSO */}
        <div className="mt-6 space-y-2.5">
          <button type="button" className={`${ssoStyle} w-full`} onClick={() => toast.info("Azure AD SSO coming in Wave 2")}>
            <span style={{ fontFamily: "var(--font-mono)" }}>Continue with Azure AD</span>
          </button>
          <div className="grid grid-cols-2 gap-2.5">
            <button type="button" className={ssoStyle} onClick={() => toast.info("Okta SSO coming in Wave 2")}>
              <span style={{ fontFamily: "var(--font-mono)" }}>Okta</span>
            </button>
            <button type="button" className={ssoStyle} onClick={() => toast.info("Google SSO coming in Wave 2")}>
              <span style={{ fontFamily: "var(--font-mono)" }}>Google</span>
            </button>
          </div>
        </div>

        {/* divider */}
        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-bd" />
          <span
            className="text-g500"
            style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.22em", textTransform: "uppercase" }}
          >
            or continue with email
          </span>
          <span className="h-px flex-1 bg-bd" />
        </div>

        <form onSubmit={submit} noValidate className="space-y-4">
          <div>
            <Label htmlFor="email">Work email</Label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((s) => ({ ...s, email: undefined }));
              }}
              className={errors.email ? "field-error" : ""}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-err" : undefined}
            />
            {errors.email && <FieldError id="email-err">{errors.email}</FieldError>}
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <input
                id="password"
                type={showPw ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((s) => ({ ...s, password: undefined }));
                }}
                className={errors.password ? "field-error" : ""}
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? "pw-err" : undefined}
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-pressed={showPw}
                aria-label={showPw ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-g500 hover:text-g900"
              >
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && <FieldError id="pw-err">{errors.password}</FieldError>}
          </div>

          <div className="flex items-center justify-between text-[0.78rem]">
            <label className="flex cursor-pointer items-center gap-2 text-g600">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="!w-4 !h-4 !p-0 !border-bd2 accent-[var(--p800)]"
                style={{ padding: 0, width: 16, height: 16 }}
              />
              <span style={{ fontFamily: "var(--font-body)" }}>Remember me on this device</span>
            </label>
            <button
              type="button"
              onClick={() => nav({ to: "/forgot-password" })}
              className="text-p400 hover:text-cream"
              style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.1em" }}
            >
              Forgot password?
            </button>
          </div>

          <div className="rounded-[10px] border border-a100 bg-a50 px-3 py-2.5 text-[0.72rem] text-a600" style={{ fontFamily: "var(--font-body)" }}>
            After 10 failed attempts your account is temporarily locked for 15 minutes.
          </div>

          <PillButton type="submit" full size="md" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign in"} <ArrowRight className="h-4 w-4" />
          </PillButton>
        </form>

        <div className="mt-7 border-t border-bd pt-5 text-center text-[0.82rem] text-g600" style={{ fontFamily: "var(--font-body)" }}>
          Don't have access?{" "}
          <button
            type="button"
            onClick={() => nav({ to: "/request-access" })}
            className="text-p400 hover:text-cream"
            style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.1em" }}
          >
            Request an account →
          </button>
        </div>
      </div>

      <p className="mt-4 text-center text-[0.7rem] text-g500" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }}>
        Demo: any valid email + password ≥ 6 chars. Try "locked" or "new" as password.
      </p>
    </AuthShell>
  );
}

export function Label({ htmlFor, children }: { htmlFor?: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-g700"
      style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.22em", textTransform: "uppercase" }}
    >
      {children}
    </label>
  );
}

export function FieldError({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-[0.72rem] text-r400" style={{ fontFamily: "var(--font-body)" }}>
      {children}
    </p>
  );
}
