import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useMemo } from "react";
import { guardBeforeLoad } from "@/lib/access-guard";
import { AppShell } from "@/components/AppShell";
import { ModuleBar } from "@/components/ModuleBar";
import { PillButton } from "@/components/PillButton";
import { useSessionStore } from "@/stores/session-store";
import { useAppStore } from "@/stores/app-store";

export const Route = createFileRoute("/sessions/$id/record")({
  head: () => ({ meta: [{ title: "Decision Record — Auxilium One Brain" }, { name: "robots", content: "noindex" }] }),
  beforeLoad: ({ location }) =>
    guardBeforeLoad(location.pathname.replace(/\/sessions\/[^/]+/, "/sessions/:id") + (location.pathname.endsWith("/record") ? "" : "")),
  component: RecordPage,
});

/** Deterministic pseudo-SHA-256 fingerprint from seed inputs (stub, not crypto). */
function fingerprint(seed: string) {
  let h1 = 0x811c9dc5, h2 = 0xdeadbeef;
  for (let i = 0; i < seed.length; i++) {
    const c = seed.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  const hex = (n: number) => (n >>> 0).toString(16).padStart(8, "0");
  return (hex(h1) + hex(h2) + hex(h1 ^ h2) + hex(Math.imul(h1, h2))).slice(0, 64);
}

function RecordPage() {
  const { id } = useParams({ from: "/sessions/$id/record" });
  const sessions = useSessionStore((s) => s.sessions);
  const variables = useSessionStore((s) => s.variables);
  const cps = useSessionStore((s) => s.cpsData);
  const user = useAppStore((s) => s.currentUser);
  const session = sessions.find((s) => s.id === id) ?? sessions[0];

  const seed = useMemo(
    () => JSON.stringify({ id: session.id, vars: variables, cps, ts: "2026-07-08" }),
    [session.id, variables, cps],
  );
  const fp = useMemo(() => fingerprint(seed), [seed]);

  const options = session.options ?? [];
  const scored = options.map((o, idx) => {
    if (o.excluded) return { ...o, total: 0 };
    const total = variables.reduce((acc, v) => acc + (v.scores[idx] ?? 0) * v.weight, 0);
    return { ...o, total };
  });
  const winner = scored.filter((o) => !o.excluded).sort((a, b) => b.total - a.total)[0];

  return (
    <AppShell context={session.name}>
      <ModuleBar active={4} />

      {/* Immutable banner */}
      <div className="border-b border-p200 bg-p50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-p400 bg-p900 text-p400" aria-hidden>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/></svg>
            </span>
            <div>
              <div className="eyebrow">Immutable · sealed 2026-07-08 14:32 AWST</div>
              <div className="text-cream" style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem" }}>
                Decision Record · {session.id}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/audit">
              <PillButton size="sm" variant="secondary">View in audit log</PillButton>
            </Link>
            <PillButton size="sm" variant="primary" onClick={() => window.print()}>Export PDF</PillButton>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Fingerprint */}
        <section className="mb-8 rounded-2xl border border-bd bg-bg2 p-6">
          <div className="eyebrow mb-2">SHA-256 fingerprint</div>
          <div className="break-all rounded-lg border border-bd bg-bg p-4 text-p400" style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem" }}>
            {fp}
          </div>
          <p className="mt-3 text-xs text-g600" style={{ fontFamily: "var(--font-body)" }}>
            Any change to inputs, scores, or control state would produce a different fingerprint. This record is append-only.
          </p>
        </section>

        {/* Meta + outcome */}
        <div className="mb-8 grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-bd bg-bg2 p-6 lg:col-span-1">
            <div className="eyebrow mb-3">Session metadata</div>
            <dl className="space-y-3 text-sm">
              {[
                ["Owner", user.name + " · " + user.role],
                ["Sector", session.sector],
                ["Jurisdiction", session.jurisdiction ?? "—"],
                ["Risk appetite", session.riskAppetite ?? "—"],
                ["Due", session.dueDate],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-bd pb-2 last:border-0">
                  <dt className="text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>{k}</dt>
                  <dd className="text-right text-g900" style={{ fontFamily: "var(--font-body)" }}>{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="rounded-2xl border border-p200 bg-gradient-to-br from-p900 to-bg2 p-6 lg:col-span-2">
            <div className="eyebrow mb-2">Recommended outcome</div>
            <h2 className="mb-2 text-cream" style={{ fontFamily: "var(--font-display)", fontSize: "1.9rem", fontWeight: 400 }}>
              Option {winner?.letter} — {winner?.name}
            </h2>
            <p className="text-sm text-g600" style={{ fontFamily: "var(--font-body)" }}>{session.brief}</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {scored.map((o) => (
                <div
                  key={o.letter}
                  className={[
                    "rounded-lg border p-3",
                    o.excluded ? "border-r200 bg-r50 opacity-70" : o.letter === winner?.letter ? "border-p400 bg-p50" : "border-bd bg-bg",
                  ].join(" ")}
                >
                  <div className="text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.14em" }}>OPTION {o.letter}</div>
                  <div className="mt-1 text-cream" style={{ fontFamily: "var(--font-body)", fontSize: "0.92rem" }}>{o.name}</div>
                  <div className="mt-2 text-p400" style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem" }}>
                    {o.excluded ? "EXCLUDED" : o.total.toFixed(0)}
                  </div>
                  {o.excluded && (
                    <div className="mt-1 text-xs text-r400" style={{ fontFamily: "var(--font-body)" }}>{o.exclusionReason}</div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Module summaries */}
        <div className="grid gap-6 lg:grid-cols-2">
          <ModuleSummary n={1} title="ROAM Scoring" body={`${variables.length} variables · weights sum ${variables.reduce((a, v) => a + v.weight, 0)}%`} />
          <ModuleSummary n={2} title="Monte Carlo" body="10,000 iterations · P10 $46M · P50 $58M · P90 $71M" />
          <ModuleSummary n={3} title="Bow-tie Analysis" body="4 threats · 8 preventive · 5 recovery · top event mapped" />
          <ModuleSummary
            n={4}
            title="Control Performance"
            body={`${cps.filter((c) => c.rag === "green").length} green · ${cps.filter((c) => c.rag === "amber").length} amber · ${cps.filter((c) => c.rag === "red").length} red`}
          />
        </div>

        <footer className="mt-10 border-t border-bd pt-6 text-center text-xs text-g500" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
          Ledger entry · {fp.slice(0, 16)} · next verification 2026-08-01
        </footer>
      </div>
    </AppShell>
  );
}

function ModuleSummary({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <section className="rounded-2xl border border-bd bg-bg2 p-5">
      <div className="mb-2 flex items-center gap-2">
        <span className="grid h-6 w-6 place-items-center rounded-full border border-p400 bg-p900 text-p400" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", fontWeight: 700 }}>
          {n}
        </span>
        <div className="eyebrow">Module {n}</div>
      </div>
      <h3 className="text-cream" style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontWeight: 400 }}>{title}</h3>
      <p className="mt-1 text-sm text-g600" style={{ fontFamily: "var(--font-body)" }}>{body}</p>
    </section>
  );
}
