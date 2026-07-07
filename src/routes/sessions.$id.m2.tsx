import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { guardBeforeLoad } from "@/lib/access-guard";
import { AppShell } from "@/components/AppShell";
import { ModuleBar } from "@/components/ModuleBar";
import { PillButton } from "@/components/PillButton";
import { useSessionStore } from "@/stores/session-store";
import { useAppStore } from "@/stores/app-store";
import { toast } from "@/stores/toast-store";

export const Route = createFileRoute("/sessions/$id/m2")({
  beforeLoad: ({ location }) =>
    guardBeforeLoad(location.pathname.replace(/\/sessions\/[^/]+/, "/sessions/:id")),
  component: M2Page,
});

function Sparkline({ color = "var(--p400)" }: { color?: string }) {
  const pts = Array.from({ length: 32 }, (_, i) => {
    const x = (i / 31) * 100;
    const g = Math.exp(-Math.pow((i - 16) / 5, 2));
    return `${x},${40 - g * 32}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 100 40" className="h-10 w-full" preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" />
      <line x1="0" y1="40" x2="100" y2="40" stroke="var(--bd)" strokeWidth="0.5" />
    </svg>
  );
}

function M2Page() {
  const nav = useNavigate();
  const { id } = Route.useParams();
  const mcVars = useSessionStore((s) => s.mcVars);
  const setMcVar = useSessionStore((s) => s.setMcVar);
  const approveMc = useSessionStore((s) => s.approveMc);
  const simulationRan = useSessionStore((s) => s.simulationRan);
  const setSimRan = useSessionStore((s) => s.setSimulationRan);
  const setFlags = useAppStore((s) => s.setFlags);

  const [running, setRunning] = useState(false);
  const [rangeError, setRangeError] = useState<string | null>(null);
  const pending = mcVars.filter((v) => v.ai && !v.approved).length;

  const validate = () => {
    for (const v of mcVars) {
      const mn = parseFloat(v.min);
      const ml = parseFloat(v.mostLikely);
      const mx = parseFloat(v.max);
      if (!(mn < ml && ml < mx)) {
        return `Range invalid for "${v.name}" — require min < most likely < max.`;
      }
    }
    return null;
  };

  const runMC = () => {
    const err = validate();
    if (err) {
      setRangeError(err);
      return;
    }
    setRangeError(null);
    setRunning(true);
    setTimeout(() => {
      setRunning(false);
      setSimRan(true);
      toast.success("Monte Carlo simulation complete — 10,000 iterations");
    }, 1400);
  };

  const proceed = () => {
    setFlags({ m2Done: true });
    toast.success("M2 Monte Carlo complete — Bow-tie Analysis unlocked");
    nav({ to: `/sessions/${id}/m3` });
  };

  const distributions = [
    { letter: "A", name: "Grid connect", p10: 38, p50: 52, p90: 68, color: "var(--p400)" },
    { letter: "B", name: "Solar + battery", p10: 44, p50: 61, p90: 78, color: "var(--t400)" },
    { letter: "C", name: "Diesel gen", p10: 22, p50: 34, p90: 46, color: "var(--a600)" },
  ];
  const tornado = [
    { name: "NPV baseline", impact: 92, sign: "pos" },
    { name: "Capex estimate", impact: 78, sign: "neg" },
    { name: "Rate of return", impact: 61, sign: "pos" },
    { name: "Opex annual", impact: 48, sign: "neg" },
    { name: "Project duration", impact: 32, sign: "neg" },
  ];

  return (
    <AppShell context={`${id} · MONTE CARLO`}>
      <ModuleBar active={2} />

      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="eyebrow">Module 2 · Monte Carlo Simulation</div>
            <h1
              className="mt-2 text-cream"
              style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 300 }}
            >
              Variable ranges & 10k-iteration probabilistic simulation
            </h1>
            <p className="mt-1 text-sm text-g600">
              {mcVars.length} variables · {pending} AI estimate(s) awaiting approval
            </p>
          </div>
          <div className="flex gap-2">
            <PillButton size="sm" onClick={runMC} disabled={running || pending > 0}>
              {running ? "Running simulation…" : "Run Monte Carlo"}
            </PillButton>
            {simulationRan && (
              <PillButton size="sm" variant="secondary" onClick={proceed}>
                Proceed to M3 →
              </PillButton>
            )}
          </div>
        </div>

        {pending > 0 && (
          <div className="mt-5 rounded-lg border border-a100 bg-a50 px-4 py-3 text-sm text-a600">
            {pending} AI estimate(s) awaiting approval. Review and approve each estimate below before running simulation.
          </div>
        )}
        {rangeError && (
          <div className="mt-5 rounded-lg border border-r200 bg-r50 px-4 py-3 text-sm text-r400">
            {rangeError}
          </div>
        )}

        {/* Variable rows */}
        <section className="mt-6 space-y-3">
          {mcVars.map((v) => (
            <div key={v.name} className="rounded-xl border border-bd bg-bg2 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-cream" style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem" }}>
                    {v.name}
                  </div>
                  {v.unit && (
                    <div className="text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem" }}>
                      Unit · {v.unit}
                    </div>
                  )}
                </div>
                {v.ai && !v.approved && (
                  <div className="flex items-center gap-2 rounded-md border border-a100 bg-a50 px-3 py-1.5">
                    <span className="text-a600" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                      AI estimate
                    </span>
                    <PillButton
                      size="xs"
                      variant="gold"
                      onClick={() => {
                        approveMc(v.name);
                        toast.success(`Approved AI estimate for ${v.name}`);
                      }}
                    >
                      ✓ Approve
                    </PillButton>
                  </div>
                )}
                {v.approved && (
                  <span className="text-p400" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                    Approved ✓
                  </span>
                )}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {(["min", "mostLikely", "max"] as const).map((f) => (
                  <div key={f}>
                    <label className="block text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                      {f === "min" ? "Min" : f === "mostLikely" ? "Most likely" : "Max"}
                    </label>
                    <input
                      inputMode="decimal"
                      value={v[f]}
                      onChange={(e) => setMcVar(v.name, f, e.target.value)}
                      className="mt-1"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Results */}
        {simulationRan ? (
          <>
            <section className="mt-8">
              <div className="eyebrow">Distribution results · 10,000 iterations</div>
              <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {distributions.map((d) => (
                  <div key={d.letter} className="rounded-xl border border-bd bg-bg2 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-cream" style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem" }}>
                          Option {d.letter}
                        </div>
                        <div className="text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem" }}>
                          {d.name}
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                      {[
                        { l: "P10", v: d.p10, c: "text-a600" },
                        { l: "P50", v: d.p50, c: "text-p400" },
                        { l: "P90", v: d.p90, c: "text-cream" },
                      ].map((s) => (
                        <div key={s.l}>
                          <div className="text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.14em" }}>
                            {s.l}
                          </div>
                          <div className={s.c} style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 400 }}>
                            ${s.v}M
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3">
                      <Sparkline color={d.color} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8 rounded-xl border border-bd bg-bg2 p-5">
              <div className="eyebrow">Tornado — variable sensitivity</div>
              <div className="mt-3 space-y-2">
                {tornado.map((t) => (
                  <div key={t.name} className="flex items-center gap-3">
                    <div className="w-40 shrink-0 text-right text-sm text-g600" style={{ fontFamily: "var(--font-body)" }}>
                      {t.name}
                    </div>
                    <div className="flex flex-1 items-center">
                      <div className="h-6 flex-1 overflow-hidden rounded bg-white/5">
                        <div
                          className={t.sign === "pos" ? "h-full bg-p400" : "h-full bg-r400"}
                          style={{ width: `${t.impact}%`, transition: "width 400ms" }}
                        />
                      </div>
                      <span className="ml-3 w-12 text-right text-g600" style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}>
                        {t.impact}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          <section className="mt-8 grid place-items-center rounded-xl border border-dashed border-bd bg-bg2/40 p-12 text-center">
            <div className="eyebrow">No simulation run yet</div>
            <p className="mt-3 max-w-md text-sm text-g600">
              Approve any AI estimates and click <span className="text-cream">Run Monte Carlo</span> to generate probability distributions.
            </p>
          </section>
        )}
      </div>
    </AppShell>
  );
}
