import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { guardBeforeLoad } from "@/lib/access-guard";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/audit")({
  head: () => ({ meta: [{ title: "Audit log — Auxilium One Brain" }, { name: "robots", content: "noindex" }] }),
  beforeLoad: () => guardBeforeLoad("/audit"),
  component: AuditPage,
});

type LogRow = {
  ts: string;
  session: string;
  actor: string;
  action: string;
  detail: string;
  hash: string;
  variant: "commit" | "override" | "edit" | "system";
};

const ROWS: LogRow[] = [
  { ts: "2026-07-08 14:32", session: "SES-2851", actor: "J. Reynolds", action: "Decision record committed", detail: "Option B · Solar + battery selected", hash: "9f2c1b47ea", variant: "commit" },
  { ts: "2026-07-08 14:12", session: "SES-2851", actor: "K. Nakamura", action: "CPS override approved", detail: "Fuel supply continuity · risk accepted 90d", hash: "3ad9021e77", variant: "override" },
  { ts: "2026-07-08 13:45", session: "SES-2851", actor: "AI · Nomos", action: "AI estimate approved", detail: "NPV baseline range 42–74 $M", hash: "b1e408cc90", variant: "edit" },
  { ts: "2026-07-08 11:20", session: "SES-2851", actor: "J. Reynolds", action: "Fatal-flaw exclusion", detail: "Option D · SWIS lead time exceeds window", hash: "7c58acd014", variant: "edit" },
  { ts: "2026-07-08 09:04", session: "SES-2803", actor: "M. Caldwell", action: "Decision record committed", detail: "Fleet Strategy Review FY26", hash: "5140e8b2fa", variant: "commit" },
  { ts: "2026-07-07 16:48", session: "SES-2794", actor: "L. Okafor", action: "Session started", detail: "Contractor Selection — Pit 7", hash: "22fb094c81", variant: "system" },
  { ts: "2026-07-07 10:11", session: "system", actor: "Ledger", action: "Chain verification", detail: "1,284 entries verified · integrity 100%", hash: "e0c973a441", variant: "system" },
];

const VARIANT_STYLES: Record<LogRow["variant"], string> = {
  commit: "border-l-p400 bg-p50/40",
  override: "border-l-a600 bg-a50",
  edit: "border-l-bd3",
  system: "border-l-b400/60 bg-b50/5",
};

function AuditPage() {
  const [q, setQ] = useState("");
  const [variant, setVariant] = useState<LogRow["variant"] | "all">("all");
  const [session, setSession] = useState<string>("all");

  const sessions = useMemo(() => Array.from(new Set(ROWS.map((r) => r.session))), []);
  const filtered = ROWS.filter(
    (r) =>
      (variant === "all" || r.variant === variant) &&
      (session === "all" || r.session === session) &&
      (q === "" || (r.action + r.detail + r.actor).toLowerCase().includes(q.toLowerCase())),
  );

  return (
    <AppShell context="Governance">
      <div className="border-b border-bd bg-bg2/60 px-6 py-6">
        <div className="mx-auto max-w-7xl">
          <div className="eyebrow">Governance</div>
          <h1 className="mt-1 text-cream" style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 300 }}>
            Audit Log
          </h1>
          <p className="mt-1 text-sm text-g600" style={{ fontFamily: "var(--font-body)" }}>
            Append-only, cryptographically sealed. Every decision, override, and edit is chained.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[240px_1fr]">
        {/* Filter panel */}
        <aside className="rounded-2xl border border-bd bg-bg2 p-5 h-fit lg:sticky lg:top-4">
          <div className="eyebrow mb-3">Filters</div>
          <label className="mb-4 block">
            <div className="mb-1 text-xs text-g500" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.14em", textTransform: "uppercase" }}>Search</div>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="actor, action, detail…" />
          </label>
          <div className="mb-4">
            <div className="mb-2 text-xs text-g500" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.14em", textTransform: "uppercase" }}>Event type</div>
            <div className="flex flex-col gap-1">
              {(["all", "commit", "override", "edit", "system"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVariant(v)}
                  className={["rounded-md px-3 py-1.5 text-left text-sm capitalize transition-colors", variant === v ? "bg-p50 text-cream border border-p200" : "border border-transparent text-g600 hover:text-cream"].join(" ")}
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-2 text-xs text-g500" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.14em", textTransform: "uppercase" }}>Session</div>
            <select value={session} onChange={(e) => setSession(e.target.value)}>
              <option value="all">All sessions</option>
              {sessions.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </aside>

        {/* Log table */}
        <section>
          <div className="mb-3 flex items-center justify-between text-xs text-g500" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.14em", textTransform: "uppercase" }}>
            <span>{filtered.length} of {ROWS.length} entries</span>
            <span>Ordered newest → oldest</span>
          </div>
          <div className="overflow-hidden rounded-2xl border border-bd bg-bg2">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-bd text-left text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                  <th className="px-4 py-3">Timestamp</th>
                  <th className="px-4 py-3">Session</th>
                  <th className="px-4 py-3">Actor</th>
                  <th className="px-4 py-3">Action</th>
                  <th className="px-4 py-3">Hash</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.hash} className={["border-b border-bd border-l-4 last:border-b-0 align-top", VARIANT_STYLES[r.variant]].join(" ")}>
                    <td className="whitespace-nowrap px-4 py-3 text-g600" style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem" }}>{r.ts}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-p400" style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem" }}>{r.session}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-g900">{r.actor}</td>
                    <td className="px-4 py-3">
                      <div className="text-cream" style={{ fontFamily: "var(--font-body)" }}>{r.action}</div>
                      <div className="text-xs text-g600">{r.detail}</div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}>{r.hash}…</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={5} className="px-4 py-10 text-center text-sm text-g500">No entries match these filters.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-bd bg-bg2 px-4 py-3 text-xs text-g600" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.1em" }}>
            <span>Chain integrity: <span className="text-p400">VERIFIED</span></span>
            <span>Root checksum: e0c973a441b2f81c9f5d…</span>
            <span>Last verification: 2026-07-07 10:11 AWST</span>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
