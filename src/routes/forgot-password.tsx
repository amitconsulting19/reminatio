import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell } from "@/components/AuthShell";
import { PillButton } from "@/components/PillButton";
import { Label, FieldError } from "./login";
import { toast } from "@/stores/toast-store";
import { CheckCircle2, Mail, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset password — Auxilium One Brain" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ForgotPage,
});

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ForgotPage() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [err, setErr] = useState<string | undefined>();
  const [sent, setSent] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return setErr("Work email is required.");
    if (!emailRe.test(email)) return setErr("Enter a valid email address.");
    setSubmittedEmail(email);
    setSent(true);
  }

  return (
    <AuthShell
      eyebrow="Password reset"
      heading="Recover access without breaking the chain."
      sub="Reset links are single-use and time-boxed. All reset activity is logged into the audit ledger."
    >
      <div className="rounded-[16px] border border-bd2 bg-bg2 p-9 shadow-[0_20px_60px_rgba(0,0,0,.4)]">
        {!sent ? (
          <>
            <h2
              className="text-cream"
              style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 500 }}
            >
              Forgot your password?
            </h2>
            <p className="mt-2 text-[0.85rem] text-g600" style={{ fontFamily: "var(--font-body)" }}>
              Enter your work email and we'll send a reset link.
            </p>

            <form onSubmit={submit} noValidate className="mt-6 space-y-4">
              <div>
                <Label htmlFor="fp-email">Work email</Label>
                <input
                  id="fp-email"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (err) setErr(undefined);
                  }}
                  className={err ? "field-error" : ""}
                  aria-invalid={!!err}
                  aria-describedby={err ? "fp-err" : undefined}
                />
                {err && <FieldError id="fp-err">{err}</FieldError>}
              </div>

              <PillButton type="submit" full>
                Send reset link
              </PillButton>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-p50 ring-1 ring-p200">
              <CheckCircle2 className="h-8 w-8 text-p400" />
            </div>
            <h2
              className="mt-6 text-cream"
              style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 500 }}
            >
              Reset link sent
            </h2>
            <p className="mt-2 text-[0.9rem] text-g600" style={{ fontFamily: "var(--font-body)" }}>
              We've emailed a single-use reset link to
            </p>
            <p className="mt-1 text-cream" style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
              <Mail className="mr-2 inline h-4 w-4 text-p400" />
              {submittedEmail}
            </p>
            <p className="mt-4 text-[0.78rem] text-g500" style={{ fontFamily: "var(--font-body)" }}>
              The link expires in 30 minutes. Check spam if it doesn't arrive.
            </p>
            <PillButton
              variant="secondary"
              full
              className="mt-6"
              onClick={() => toast.info("Reset link resent")}
            >
              Resend link
            </PillButton>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between border-t border-bd pt-5 text-[0.78rem]">
          <button
            type="button"
            onClick={() => nav({ to: "/login" })}
            className="inline-flex items-center gap-1.5 text-p400 hover:text-cream"
            style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.1em" }}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to sign in
          </button>
          <button
            type="button"
            onClick={() => nav({ to: "/request-access" })}
            className="text-p400 hover:text-cream"
            style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.1em" }}
          >
            Request an account →
          </button>
        </div>
      </div>
    </AuthShell>
  );
}
