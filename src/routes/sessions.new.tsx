import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { guardBeforeLoad } from "@/lib/access-guard";
import { AppShell } from "@/components/AppShell";
import { PillButton } from "@/components/PillButton";
import { AuxLogo } from "@/components/AuxLogo";
import { toast } from "@/stores/toast-store";
import { useAppStore } from "@/stores/app-store";
import { useSessionStore } from "@/stores/session-store";

export const Route = createFileRoute("/sessions/new")({
  head: () => ({ meta: [{ title: "New session — Auxilium One Brain" }, { name: "robots", content: "noindex" }] }),
  beforeLoad: () => guardBeforeLoad("/sessions/new"),
  component: WizardPage,
});

type WizardData = {
  name: string;
  brief: string;
  sector: string;
  deadline: string;
  owner: string;
  stage: string;
  category: string;
  jurisdiction: string;
  appetite: string;
  currency: string;
  template: string;
  options: string[];
};

const initial: WizardData = {
  name: "",
  brief: "",
  sector: "Energy & utilities",
  deadline: "",
  owner: "",
  stage: "Production",
  category: "Energy source selection",
  jurisdiction: "Western Australia",
  appetite: "Moderate",
  currency: "AUD — Australian dollar",
  template: "energy-mvl21",
  options: ["", "", "", ""],
};

function WizardPage() {
  const nav = useNavigate();
  const setFlags = useAppStore((s) => s.setFlags);
  const setActive = useSessionStore((s) => s.setActive);
  const [step, setStep] = useState(1);
  const [data, setData] = useState<WizardData>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [launched, setLaunched] = useState(false);
  const launchBtn = useRef<HTMLButtonElement>(null);

  const set = <K extends keyof WizardData>(k: K, v: WizardData[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const step1Validate = () => {
    const e: Record<string, string> = {};
    if (!data.name.trim()) e.name = "Project name is required.";
    if (data.brief.trim().length < 20) e.brief = "Provide at least 20 characters of context.";
    setErrors(e);
    if (Object.keys(e).length === 0) setStep(2);
  };

  const step3Validate = () => {
    const named = data.options.filter((o) => o.trim().length > 0).length;
    if (named < 2) {
      setErrors({ options: "At least 2 options must be named before you can proceed." });
      return;
    }
    setErrors({});
    setStep(4);
  };

  const namedOptions = data.options.filter((o) => o.trim().length > 0);

  const launch = () => {
    setLaunched(true);
    setFlags({
      sessionStarted: true,
      m1Done: false,
      m2Done: false,
      m3Done: false,
      m4Done: false,
      activeSessionId: "SES-2852",
    });
    setActive("SES-2852");
  };

  useEffect(() => {
    if (launched) launchBtn.current?.focus();
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && launched) setLaunched(false);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [launched]);

  return (
    <AppShell context="New decision session" showSidebar={false}>
      <div className="grid min-h-[calc(100vh-52px)] grid-cols-1 lg:grid-cols-[320px_1fr]">
        {/* LEFT PANEL */}
        <aside
          className="hidden flex-col gap-6 border-r border-bd px-7 py-8 lg:flex"
          style={{ background: "linear-gradient(160deg, #0A1410 0%, #11211A 60%, #0A1410 100%)" }}
        >
          <AuxLogo size={30} />
          <div
            className="eyebrow"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            New decision session
          </div>
          <div>
            <div
              className="text-cream"
              style={{ fontFamily: "var(--font-display)", fontSize: "1.7rem", fontWeight: 300, lineHeight: 1.2, letterSpacing: "0.01em" }}
            >
              Building your<br />
              <strong style={{ fontWeight: 500 }}>decision record</strong>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-g600">
              Your answers build a structured Decision Record that flows through all four modules and survives leadership transitions.
            </p>
          </div>

          <div className="rounded-[14px] border border-bd2 bg-bg3/60 p-4">
            <div className="mb-1 text-[10px] text-p400" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.12em" }}>
              SES-2852 · Generating…
            </div>
            <div
              className="mb-2 text-cream"
              style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 500 }}
            >
              {data.name || "Project name will appear here…"}
            </div>
            <div className="mb-3 line-clamp-3 text-[11.5px] leading-relaxed text-g600">
              {data.brief || "Your decision brief will appear here once entered."}
            </div>
            <div className="mb-3 flex flex-wrap gap-1.5">
              {(namedOptions.length ? namedOptions : ["Option A", "Option B"]).map((o, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 rounded-full border border-p200 bg-p50 px-2 py-0.5 text-[11px] text-cream"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-p400" />
                  {o}
                </span>
              ))}
            </div>
            <div className="border-t border-bd pt-3">
              <div
                className="mb-1.5 text-g500"
                style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.14em", textTransform: "uppercase" }}
              >
                Module sequence
              </div>
              <div className="flex flex-wrap gap-1">
                {["M1 ROAM", "M2 MC", "M3 BT", "M4 CPS"].map((m) => (
                  <span
                    key={m}
                    className="rounded-md border border-bd bg-bg2 px-2 py-0.5"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "9.5px", letterSpacing: "0.1em", color: "var(--p400)" }}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-auto flex gap-2 rounded-[10px] border border-bd bg-bg2/60 p-3 text-[11px] leading-relaxed text-g600">
            <span className="mt-0.5 text-p400">◈</span>
            <p>
              Every action is logged with timestamp and user ID to an <strong className="text-cream">immutable audit ledger</strong>. No modification permitted by any role after commit.
            </p>
          </div>
        </aside>

        {/* RIGHT PANEL */}
        <div className="overflow-y-auto px-6 py-8 md:px-10">
          {/* Step progress */}
          <div className="mb-8 flex items-center gap-2">
            {[1, 2, 3, 4].map((n, i) => {
              const done = step > n;
              const active = step === n;
              return (
                <div key={n} className="flex flex-1 items-center gap-2">
                  <div
                    className={[
                      "grid h-8 w-8 place-items-center rounded-full border transition-all",
                      done
                        ? "border-p400 bg-p400 text-bg"
                        : active
                          ? "border-p400 bg-p800 text-cream shadow-[0_0_0_5px_var(--p50)]"
                          : "border-bd bg-bg2 text-g500",
                    ].join(" ")}
                    style={{ fontFamily: "var(--font-mono)", fontSize: "12px", fontWeight: 600 }}
                  >
                    {done ? "✓" : n}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div
                      className={active ? "text-p400" : done ? "text-p400" : "text-g500"}
                      style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.14em", textTransform: "uppercase" }}
                    >
                      {done ? "Done" : active ? "Active" : `Step ${n}`}
                    </div>
                    <div
                      className={active ? "text-cream" : "text-g500"}
                      style={{ fontFamily: "var(--font-body)", fontSize: "11.5px", fontWeight: 500 }}
                    >
                      {["Project context", "Framework", "Options", "Launch"][i]}
                    </div>
                  </div>
                  {n < 4 && <div className="h-px flex-1 bg-bd" />}
                </div>
              );
            })}
          </div>

          {step === 1 && (
            <Step
              n={1}
              title="Project context"
              sub="Describe your decision clearly. This feeds the AI context agent which ranks variable suggestions for Module 1."
            >
              <Field label="Project name" required error={errors.name}>
                <input
                  value={data.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="e.g. Remote Site Power — Kalgoorlie East"
                  className={errors.name ? "field-error" : ""}
                />
              </Field>
              <Field label="Decision brief" required error={errors.brief} hint="Minimum 20 characters of context.">
                <textarea
                  rows={4}
                  value={data.brief}
                  onChange={(e) => set("brief", e.target.value)}
                  placeholder="Describe what decision you are making and why it matters. The more context, the better your AI variable suggestions will be."
                  className={errors.brief ? "field-error" : ""}
                />
              </Field>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Industry sector">
                  <select value={data.sector} onChange={(e) => set("sector", e.target.value)}>
                    {["Mining & resources", "Infrastructure", "Energy & utilities", "Agriculture", "Financial services"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Decision deadline">
                  <input type="date" value={data.deadline} onChange={(e) => set("deadline", e.target.value)} />
                </Field>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Decision owner">
                  <input value={data.owner} onChange={(e) => set("owner", e.target.value)} placeholder="Name or title of the decision authority" />
                </Field>
                <Field label="Operating stage">
                  <select value={data.stage} onChange={(e) => set("stage", e.target.value)}>
                    {["Exploration", "Development", "Production", "Closure"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <Actions>
                <PillButton size="sm" variant="secondary" onClick={() => nav({ to: "/dashboard" })}>← Back</PillButton>
                <PillButton size="sm" variant="ghost" onClick={() => toast.info("Draft saved — return anytime from Dashboard.")}>Save draft</PillButton>
                <PillButton size="sm" onClick={step1Validate}>Continue to framework →</PillButton>
              </Actions>
            </Step>
          )}

          {step === 2 && (
            <Step n={2} title="Framework & scope" sub="Choose your decision template and define scope. Templates pre-populate variables and structure from the approved library.">
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Decision category" required>
                  <select value={data.category} onChange={(e) => set("category", e.target.value)}>
                    {["Energy source selection", "Mining method selection", "Fleet strategy", "Contractor selection", "Geotechnical assessment", "Custom"].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Jurisdiction">
                  <select value={data.jurisdiction} onChange={(e) => set("jurisdiction", e.target.value)}>
                    {["Western Australia", "Queensland", "New South Wales", "Northern Territory", "South Australia", "Victoria", "International"].map((j) => <option key={j}>{j}</option>)}
                  </select>
                </Field>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Risk appetite" hint="Sets default variance thresholds across M2 and M4 breach gates.">
                  <select value={data.appetite} onChange={(e) => set("appetite", e.target.value)}>
                    {["Conservative", "Moderate", "Aggressive"].map((a) => <option key={a}>{a}</option>)}
                  </select>
                </Field>
                <Field label="Financial currency">
                  <select value={data.currency} onChange={(e) => set("currency", e.target.value)}>
                    {["AUD — Australian dollar", "USD — US dollar", "GBP — British pound", "EUR — Euro"].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </Field>
              </div>

              <Field label="Template selection" required hint="Templates pre-populate options, variables, and bow-tie scaffolding.">
                <div className="mt-2 grid gap-3 md:grid-cols-3">
                  {[
                    { id: "energy-mvl21", name: "Energy decision template", meta: "MVL-2.1 · 8 variables", desc: "Capital cost, revenue, regulatory, environmental, and stakeholder dimensions.", tag: "Recommended", tagColor: "var(--p400)" },
                    { id: "energy-remote", name: "Remote site power", meta: "MVL-2.1 · 10 variables", desc: "Specialised set including water availability and grid connection cost penalties.", tag: "Industry-specific", tagColor: "var(--b400)" },
                    { id: "custom", name: "Build from scratch", meta: "Custom · 0 variables", desc: "Define your own variables, weights, and scoring criteria without a template.", tag: "Advanced", tagColor: "var(--g500)" },
                  ].map((t) => {
                    const selected = data.template === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => set("template", t.id)}
                        className={[
                          "flex flex-col gap-2 rounded-[12px] border p-3 text-left transition-all",
                          selected ? "border-p400 bg-p50" : "border-bd bg-bg2 hover:border-bd-strong",
                        ].join(" ")}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[13px] font-semibold text-cream">{t.name}</span>
                          {selected && <span className="grid h-5 w-5 place-items-center rounded-full bg-p400 text-bg" style={{ fontSize: 11, fontWeight: 700 }}>✓</span>}
                        </div>
                        <div className="text-[10.5px] text-g500" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }}>{t.meta}</div>
                        <div className="text-[11.5px] leading-relaxed text-g600">{t.desc}</div>
                        <div className="mt-1 flex items-center justify-between">
                          <span
                            className="rounded-full px-1.5 py-0.5"
                            style={{ background: "color-mix(in oklab, " + t.tagColor + " 12%, transparent)", color: t.tagColor, fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}
                          >
                            {t.tag}
                          </span>
                          <span className="text-[10px] text-g500">Updated 14d ago</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </Field>

              <div className="mt-2 flex items-start gap-2 rounded-[10px] border border-b400/40 bg-[color:var(--b50)]/10 p-3 text-[11.5px] text-g700">
                <span className="text-b400">ⓘ</span>
                <span>
                  An in-progress session for this category exists: <strong className="text-cream">SES-2851 — Remote Site Power — Kalgoorlie East</strong>.
                </span>
              </div>

              <Actions>
                <PillButton size="sm" variant="secondary" onClick={() => setStep(1)}>← Back</PillButton>
                <PillButton size="sm" variant="ghost" onClick={() => toast.info("Draft saved.")}>Save draft</PillButton>
                <PillButton size="sm" onClick={() => setStep(3)}>Continue to options →</PillButton>
              </Actions>
            </Step>
          )}

          {step === 3 && (
            <Step n={3} title="Define your options" sub="Add 2–5 competing options. These labels flow through all four modules and cannot be changed after launch.">
              <div className="flex flex-col gap-2">
                {data.options.map((val, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-p200 bg-p50 text-cream"
                      style={{ fontFamily: "var(--font-mono)", fontWeight: 700 }}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                    <input
                      value={val}
                      onChange={(e) => {
                        const next = [...data.options];
                        next[i] = e.target.value;
                        set("options", next);
                      }}
                      placeholder={`Option ${String.fromCharCode(65 + i)} — describe this option`}
                    />
                    {data.options.length > 2 && (
                      <button
                        type="button"
                        aria-label="Remove option"
                        onClick={() => set("options", data.options.filter((_, j) => j !== i))}
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-bd text-g500 hover:border-r400 hover:text-r400"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
              </div>
              {data.options.length < 5 && (
                <button
                  type="button"
                  onClick={() => set("options", [...data.options, ""])}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-[10px] border border-dashed border-bd-strong bg-transparent px-4 py-2.5 text-[12px] text-g600 hover:border-p400 hover:text-p400"
                >
                  + Add another option
                </button>
              )}

              <Field label="Named stakeholders" hint="Stakeholders who must be notified of session milestones and breach gate events.">
                <div className="flex flex-wrap items-center gap-2 rounded-[10px] border border-bd2 bg-white/[0.05] px-3 py-2">
                  {["J. Reynolds · Risk Manager", "M. Caldwell · COO"].map((p) => (
                    <span key={p} className="inline-flex items-center gap-1 rounded-full border border-p200 bg-p50 px-2 py-0.5 text-[11px] text-cream">
                      {p}
                      <button type="button" className="text-g500 hover:text-r400" aria-label="Remove">✕</button>
                    </span>
                  ))}
                  <input className="!w-auto flex-1 !border-0 !bg-transparent !p-0" placeholder="Name, role…" />
                </div>
              </Field>

              {errors.options && (
                <div className="rounded-[10px] border border-r200 bg-r50 px-3 py-2 text-[12px] text-r400">
                  {errors.options}
                </div>
              )}
              <div className="flex items-start gap-2 rounded-[10px] border border-a100 bg-a50 px-3 py-2.5 text-[11.5px] text-a600">
                <span>⚠</span>
                <span>
                  Option labels defined here flow through <strong className="text-cream">M1 → M4 permanently</strong>. Renaming or deleting options later will cause inconsistencies. Choose carefully.
                </span>
              </div>

              <Actions>
                <PillButton size="sm" variant="secondary" onClick={() => setStep(2)}>← Back</PillButton>
                <PillButton size="sm" variant="ghost" onClick={() => toast.info("Draft saved.")}>Save draft</PillButton>
                <PillButton size="sm" onClick={step3Validate}>Review & launch →</PillButton>
              </Actions>
            </Step>
          )}

          {step === 4 && (
            <Step n={4} title="Review and launch" sub="Confirm your session details before committing to the Decision Record.">
              <ReviewBlock title="Project context" onEdit={() => setStep(1)}>
                <ReviewRow k="Project" v={data.name || "—"} />
                <ReviewRow k="Brief" v={data.brief || "—"} muted />
                <ReviewRow k="Session ID" v="SES-2852" mono />
              </ReviewBlock>
              <ReviewBlock title="Framework & scope" onEdit={() => setStep(2)}>
                <ReviewRow k="Template" v={data.template} />
                <ReviewRow k="Jurisdiction" v={data.jurisdiction} />
                <ReviewRow k="Risk appetite" v={data.appetite} />
                <ReviewRow k="Currency" v={data.currency} />
              </ReviewBlock>
              <ReviewBlock title="Decision options" onEdit={() => setStep(3)}>
                <div className="flex flex-col gap-1.5">
                  {namedOptions.map((o, i) => (
                    <div key={i} className="flex items-center gap-2 text-[13px] text-g900">
                      <span className="grid h-6 w-6 place-items-center rounded-md bg-p50 text-p400" style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700 }}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      {o}
                    </div>
                  ))}
                </div>
              </ReviewBlock>
              <ReviewBlock title="Module sequence">
                <div className="flex flex-wrap items-center gap-2">
                  {["M1 — ROAM scoring", "M2 — Monte Carlo", "M3 — Bow-tie", "M4 — Control standards"].map((m, i) => (
                    <div key={m} className="flex items-center gap-2">
                      <span className="rounded-md border border-p200 bg-p50 px-2 py-1 text-[11px] text-cream" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }}>
                        {m}
                      </span>
                      {i < 3 && <span className="text-g500">→</span>}
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-[10.5px] text-g500">
                  Anomaly detection agent active · AI draws from approved library only · Audit logging enabled from launch
                </div>
              </ReviewBlock>

              <div className="flex items-start gap-2 rounded-[10px] border border-p200 bg-p50/60 px-3 py-2.5 text-[11.5px] text-p400">
                <span>◈</span>
                <span>
                  Once launched, this session creates a permanent audit trail. Every action will be logged with timestamp and user ID. <strong className="text-cream">No modification permitted after commit.</strong>
                </span>
              </div>

              <Actions>
                <PillButton size="sm" variant="secondary" onClick={() => setStep(3)}>← Back</PillButton>
                <PillButton size="sm" variant="ghost" onClick={() => toast.info("Draft saved.")}>Save draft</PillButton>
                <PillButton size="md" onClick={launch}>⤴ Launch session</PillButton>
              </Actions>
            </Step>
          )}
        </div>
      </div>

      {launched && (
        <div
          role="dialog"
          aria-label="Session launched"
          className="fixed inset-0 z-[900] grid place-items-center px-4"
          style={{ background: "linear-gradient(160deg, #0A1410, #0D0D0B)", animation: "fade-in 320ms ease-out" }}
        >
          <div className="max-w-lg text-center">
            <div
              className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full border border-p400 bg-p50 text-cream"
              style={{ animation: "glow-pulse 2.4s ease-in-out infinite", fontSize: 32 }}
            >
              ◈
            </div>
            <div className="eyebrow mb-3" style={{ fontFamily: "var(--font-mono)" }}>Session created</div>
            <h2
              className="mb-3 text-cream"
              style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 300, letterSpacing: "0.02em" }}
            >
              Decision Record initialised
            </h2>
            <p className="mb-6 text-[13px] leading-relaxed text-g600">
              Session <span className="text-p400" style={{ fontFamily: "var(--font-mono)" }}>SES-2852</span> is now
              live in the audit ledger. Continue to M1 ROAM scoring to begin weighted evaluation.
            </p>
            <div className="mb-6 grid grid-cols-3 gap-4 rounded-[12px] border border-bd bg-bg2/60 p-4">
              {[
                { v: String(namedOptions.length || 2), l: "Options" },
                { v: "8", l: "Variables" },
                { v: "4", l: "Modules" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-cream" style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 300 }}>{s.v}</div>
                  <div className="mt-1 text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.14em", textTransform: "uppercase" }}>{s.l}</div>
                </div>
              ))}
            </div>
            <button
              ref={launchBtn}
              type="button"
              onClick={() => nav({ to: "/sessions/$id/m1", params: { id: "SES-2852" } })}
              className="inline-flex items-center gap-2 rounded-full bg-p800 px-8 py-3 text-cream hover:bg-p700"
              style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 500 }}
            >
              → Open M1 — ROAM scoring
            </button>
            <div className="mt-4 text-[10px] text-g500">
              Press <kbd className="rounded border border-bd px-1">Esc</kbd> to review setup again
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}

function Step({ n, title, sub, children }: { n: number; title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="flex max-w-2xl flex-col gap-5">
      <div>
        <div
          className="mb-1 text-p400"
          style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase" }}
        >
          Step {n} of 4
        </div>
        <h2 className="text-cream" style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 300, letterSpacing: "0.01em" }}>
          {title}
        </h2>
        <p className="mt-1 text-[13px] leading-relaxed text-g600">{sub}</p>
      </div>
      {children}
    </div>
  );
}

function Field({ label, required, error, hint, children }: { label: string; required?: boolean; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span
        className="text-g700"
        style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 500 }}
      >
        {label} {required && <span className="text-r400">*</span>}
      </span>
      {children}
      {error && <span className="text-[11px] text-r400">{error}</span>}
      {hint && !error && <span className="text-[11px] text-g500">{hint}</span>}
    </label>
  );
}

function Actions({ children }: { children: React.ReactNode }) {
  return <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-bd pt-5">{children}</div>;
}

function ReviewBlock({ title, onEdit, children }: { title: string; onEdit?: () => void; children: React.ReactNode }) {
  return (
    <div className="rounded-[12px] border border-bd bg-bg2/60">
      <div className="flex items-center justify-between border-b border-bd px-4 py-2.5">
        <span
          className="text-g700"
          style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 600 }}
        >
          {title}
        </span>
        {onEdit && (
          <button type="button" onClick={onEdit} className="text-[11px] text-p400 hover:underline">
            Edit
          </button>
        )}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

function ReviewRow({ k, v, muted, mono }: { k: string; v: string; muted?: boolean; mono?: boolean }) {
  return (
    <div className="flex gap-4 py-1 text-[12.5px]">
      <span className="w-28 shrink-0 text-g500">{k}</span>
      <span
        className={[
          muted ? "text-g600" : "text-g900",
          mono ? "font-mono" : "",
        ].join(" ")}
        style={mono ? { fontFamily: "var(--font-mono)", fontSize: "11px" } : undefined}
      >
        {v}
      </span>
    </div>
  );
}
