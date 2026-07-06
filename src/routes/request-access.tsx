import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell } from "@/components/AuthShell";
import { PillButton } from "@/components/PillButton";
import { Label, FieldError } from "./login";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/request-access")({
  head: () => ({
    meta: [
      { title: "Request access — Auxilium One Brain" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: RequestPage,
});

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function RequestPage() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    first: "",
    last: "",
    email: "",
    org: "",
    role: "",
    sector: "",
    reason: "",
  });
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [done, setDone] = useState(false);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.first) errs.first = "Required.";
    if (!form.last) errs.last = "Required.";
    if (!form.email) errs.email = "Work email required.";
    else if (!emailRe.test(form.email)) errs.email = "Enter a valid email.";
    if (!form.org) errs.org = "Organisation required.";
    if (!form.role) errs.role = "Select a role.";
    if (!form.sector) errs.sector = "Select a sector.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setDone(true);
  }

  if (done) {
    return (
      <AuthShell
        eyebrow="Request received"
        heading="Your access request is with governance."
        sub="Auxilium is a governance-gated platform. Your organisation's administrator will review and provision your account."
      >
        <div className="rounded-[16px] border border-bd2 bg-bg2 p-9 text-center shadow-[0_20px_60px_rgba(0,0,0,.4)]">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-p50 ring-1 ring-p200">
            <CheckCircle2 className="h-8 w-8 text-p400" />
          </div>
          <h2
            className="mt-6 text-cream"
            style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 500 }}
          >
            Request submitted
          </h2>
          <p className="mt-2 text-[0.88rem] text-g600" style={{ fontFamily: "var(--font-body)" }}>
            We've forwarded your request to <span className="text-cream" style={{ fontFamily: "var(--font-mono)" }}>{form.org}</span>.
          </p>

          <div className="mt-8 space-y-4 border-t border-bd pt-6 text-left">
            <h3
              className="text-p400"
              style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", letterSpacing: "0.22em", textTransform: "uppercase" }}
            >
              What happens next
            </h3>
            <ol className="space-y-3">
              {[
                "Your governance administrator reviews the request against organisation policy.",
                "Once approved, we email you a single-use activation link (valid 24 hours).",
                "Complete SSO or password setup and you're signed into the ledger.",
              ].map((t, i) => (
                <li key={i} className="flex gap-3 text-[0.85rem] text-g700" style={{ fontFamily: "var(--font-body)" }}>
                  <span
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-p200 bg-p50 text-p400"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem" }}
                  >
                    {i + 1}
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </div>

          <PillButton full variant="secondary" className="mt-7" onClick={() => nav({ to: "/login" })}>
            <ArrowLeft className="h-3.5 w-3.5" /> Back to sign in
          </PillButton>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      eyebrow="New account request"
      heading="Request access to the decision ledger."
      sub="Auxilium One Brain is a governance-gated platform. Requests are reviewed by your organisation's administrator."
    >
      <div className="rounded-[16px] border border-bd2 bg-bg2 p-9 shadow-[0_20px_60px_rgba(0,0,0,.4)]">
        <h2
          className="text-cream"
          style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 500 }}
        >
          Request an account
        </h2>
        <p className="mt-2 text-[0.85rem] text-g600" style={{ fontFamily: "var(--font-body)" }}>
          Tell us who you are and why you need the ledger.
        </p>

        <form onSubmit={submit} noValidate className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="first">First name</Label>
              <input id="first" value={form.first} onChange={update("first")} className={errors.first ? "field-error" : ""} />
              {errors.first && <FieldError>{errors.first}</FieldError>}
            </div>
            <div>
              <Label htmlFor="last">Last name</Label>
              <input id="last" value={form.last} onChange={update("last")} className={errors.last ? "field-error" : ""} />
              {errors.last && <FieldError>{errors.last}</FieldError>}
            </div>
          </div>

          <div>
            <Label htmlFor="ra-email">Work email</Label>
            <input id="ra-email" type="email" value={form.email} onChange={update("email")} className={errors.email ? "field-error" : ""} />
            {errors.email && <FieldError>{errors.email}</FieldError>}
          </div>

          <div>
            <Label htmlFor="org">Organisation</Label>
            <input id="org" value={form.org} onChange={update("org")} className={errors.org ? "field-error" : ""} />
            {errors.org && <FieldError>{errors.org}</FieldError>}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor="role">Requested role</Label>
              <select id="role" value={form.role} onChange={update("role")} className={errors.role ? "field-error" : ""}>
                <option value="">Select role…</option>
                <option>Risk Manager</option>
                <option>PMO Admin</option>
                <option>COO</option>
                <option>Governance Auditor</option>
                <option>Other</option>
              </select>
              {errors.role && <FieldError>{errors.role}</FieldError>}
            </div>
            <div>
              <Label htmlFor="sector">Industry sector</Label>
              <select id="sector" value={form.sector} onChange={update("sector")} className={errors.sector ? "field-error" : ""}>
                <option value="">Select sector…</option>
                <option>Mining & resources</option>
                <option>Energy & utilities</option>
                <option>Infrastructure</option>
                <option>Government</option>
                <option>Other</option>
              </select>
              {errors.sector && <FieldError>{errors.sector}</FieldError>}
            </div>
          </div>

          <div>
            <Label htmlFor="reason">Why do you need access? (optional)</Label>
            <textarea id="reason" rows={3} value={form.reason} onChange={update("reason")} />
          </div>

          <PillButton type="submit" full>
            Submit request
          </PillButton>
        </form>

        <div className="mt-6 border-t border-bd pt-5 text-center text-[0.8rem]">
          <button
            type="button"
            onClick={() => nav({ to: "/login" })}
            className="inline-flex items-center gap-1.5 text-p400 hover:text-cream"
            style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.1em" }}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to sign in
          </button>
        </div>
      </div>
    </AuthShell>
  );
}
