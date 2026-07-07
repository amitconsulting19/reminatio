import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { guardBeforeLoad } from "@/lib/access-guard";
import { AppShell } from "@/components/AppShell";
import { ModuleBar } from "@/components/ModuleBar";
import { PillButton } from "@/components/PillButton";
import { Drawer } from "@/components/Drawer";
import { Modal } from "@/components/Modal";
import { useSessionStore } from "@/stores/session-store";
import { useAppStore } from "@/stores/app-store";
import { toast } from "@/stores/toast-store";

export const Route = createFileRoute("/sessions/$id/m1")({
  beforeLoad: ({ location }) =>
    guardBeforeLoad(location.pathname.replace(/\/sessions\/[^/]+/, "/sessions/:id")),
  component: M1Page,
});

const SCORE_STYLES: Record<number, string> = {
  5: "bg-gn50 text-p400 border-gn200",
  4: "bg-t50 text-t400 border-t200",
  3: "bg-a50 text-a600 border-a100",
  2: "bg-b50 text-b600 border-b200",
  1: "bg-r50 text-r400 border-r200",
  0: "bg-transparent text-g500 border-bd",
};

function M1Page() {
  const nav = useNavigate();
  const { id } = Route.useParams();
  const sessions = useSessionStore((s) => s.sessions);
  const variables = useSessionStore((s) => s.variables);
  const suggestions = useSessionStore((s) => s.suggestions);
  const setWeight = useSessionStore((s) => s.setVariableWeight);
  const setScore = useSessionStore((s) => s.setVariableScore);
  const addSug = useSessionStore((s) => s.addVariableFromSuggestion);
  const dismissSug = useSessionStore((s) => s.dismissSuggestion);
  const autoBalance = useSessionStore((s) => s.autoBalanceWeights);
  const excludeOption = useSessionStore((s) => s.excludeOption);
  const setFlags = useAppStore((s) => s.setFlags);

  const session = sessions.find((s) => s.id === id) ?? sessions[0];
  const options = session.options ?? [];
  const activeOpts = options.filter((o) => !o.excluded);

  const total = useMemo(() => variables.reduce((s, v) => s + v.weight, 0), [variables]);
  const totals = useMemo(() => {
    const tots = [0, 0, 0, 0];
    variables.forEach((v) => options.forEach((_, i) => (tots[i] += (v.weight / 100) * (v.scores[i] || 0))));
    return tots;
  }, [variables, options]);
  const ranks = useMemo(() => {
    const active = options.map((o, i) => ({ i, letter: o.letter, val: totals[i], excluded: o.excluded }));
    const sorted = [...active].filter((a) => !a.excluded).sort((a, b) => b.val - a.val);
    const map: Record<number, number> = {};
    sorted.forEach((s, r) => (map[s.i] = r + 1));
    return map;
  }, [totals, options]);

  const allScored = variables.every((v) => activeOpts.every((_, i) => v.scores[options.indexOf(activeOpts[i])] > 0));

  const [weightGate, setWeightGate] = useState(false);
  const [scoreGate, setScoreGate] = useState(false);
  const [fatalOpen, setFatalOpen] = useState(false);
  const [fatalLetter, setFatalLetter] = useState<string>("");
  const [fatalReason, setFatalReason] = useState("");
  const [fatalError, setFatalError] = useState(false);
  const [scenariosOpen, setScenariosOpen] = useState(false);
  const [scenarioName, setScenarioName] = useState("");
  const [savedFlash, setSavedFlash] = useState(false);
  const [anomaly, setAnomaly] = useState(false);

  const openFatal = (letter: string) => {
    setFatalLetter(letter);
    setFatalReason("");
    setFatalError(false);
    setFatalOpen(true);
  };

  const flagFatal = () => {
    if (!fatalReason.trim()) {
      setFatalError(true);
      return;
    }
    excludeOption(session.id, fatalLetter, fatalReason.trim());
    toast.success(`Option ${fatalLetter} excluded — fatal flaw recorded`);
    setFatalOpen(false);
  };

  const saveScenario = () => {
    if (!scenarioName.trim()) return;
    toast.success(`Scenario "${scenarioName.trim()}" saved`);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1200);
    setScenarioName("");
  };

  const proceed = () => {
    if (total !== 100) {
      setWeightGate(true);
      setScoreGate(false);
      return;
    }
    if (!allScored) {
      setScoreGate(true);
      setWeightGate(false);
      return;
    }
    setWeightGate(false);
    setScoreGate(false);
    const anomalyDet = variables.filter((v) => v.scores[0] === 5).length >= 5;
    setFlags({ m1Done: true });
    if (anomalyDet) {
      setAnomaly(true);
      return;
    }
    toast.success("M1 ROAM complete — Monte Carlo unlocked");
    nav({ to: `/sessions/${id}/m2` });
  };

  const ackAnomaly = () => {
    setAnomaly(false);
    toast.success("M1 ROAM complete — Monte Carlo unlocked");
    nav({ to: `/sessions/${id}/m2` });
  };

  const weightStatus =
    total === 100
      ? { text: "Weights balanced", color: "text-p400", icon: "✓" }
      : total < 100
        ? { text: `${total}% — must reach 100%`, color: "text-a600", icon: "!" }
        : { text: `${total}% — reduce weights`, color: "text-r400", icon: "✕" };

  return (
    <AppShell context={`${id} · ROAM SCORING`}>
      <ModuleBar active={1} />

      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="eyebrow">Module 1 · ROAM</div>
            <h1
              className="mt-2 text-cream"
              style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 300, letterSpacing: "0.02em" }}
            >
              {session.name}
            </h1>
            <p className="mt-1 text-sm text-g600">
              {variables.length} variables · weights {total}% · {activeOpts.length} active option(s)
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <PillButton size="sm" variant="secondary" onClick={() => toast.info("Sensitivity view — highlights top-weighted variables.")}>
              Sensitivity
            </PillButton>
            <PillButton size="sm" variant="secondary" onClick={() => setScenariosOpen(true)}>
              Scenarios
            </PillButton>
            <PillButton size="sm" variant="danger" onClick={() => openFatal(activeOpts[0]?.letter ?? "A")}>
              Fatal flaw
            </PillButton>
            <PillButton size="sm" onClick={proceed}>
              Proceed to M2 →
            </PillButton>
          </div>
        </div>

        {/* Suggestion strip */}
        {suggestions.length > 0 && (
          <section className="mt-8">
            <div className="mb-2 flex items-center justify-between">
              <div className="eyebrow">AI variable suggestions · MVL-2.1</div>
              <span className="text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem" }}>
                {suggestions.length} available
              </span>
            </div>
            <div className="flex snap-x gap-3 overflow-x-auto pb-2">
              {suggestions.map((sug) => (
                <div
                  key={sug.id}
                  className="min-w-[280px] shrink-0 snap-start rounded-xl border border-bd bg-bg2 p-4 transition-all"
                >
                  <div className="text-sm text-cream" style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem" }}>
                    {sug.name}
                  </div>
                  <div className="mt-1 text-p400" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.08em" }}>
                    {sug.ref}
                  </div>
                  <p className="mt-2 text-xs text-g600">{sug.desc}</p>
                  <div className="mt-3 flex gap-2">
                    <PillButton
                      size="xs"
                      onClick={() => {
                        addSug(sug.id);
                        toast.success("Variable added to scoring matrix");
                      }}
                    >
                      Accept
                    </PillButton>
                    <PillButton size="xs" variant="secondary" onClick={() => dismissSug(sug.id)}>
                      Dismiss
                    </PillButton>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Gate alerts */}
        {weightGate && (
          <div className="mt-5 rounded-lg border border-r200 bg-r50 px-4 py-3 text-sm text-r400">
            Weights must total exactly 100% before proceeding to Monte Carlo.
          </div>
        )}
        {scoreGate && (
          <div className="mt-5 rounded-lg border border-r200 bg-r50 px-4 py-3 text-sm text-r400">
            All active options must have scores across all variables before proceeding.
          </div>
        )}

        {/* Weight banner */}
        <section className="mt-6 rounded-xl border border-bd bg-bg2 px-5 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-cream" style={{ fontFamily: "var(--font-mono)", fontSize: "1.1rem", fontWeight: 700 }}>
                {total}%
              </span>
              <span className={weightStatus.color} style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem" }}>
                <span className="mr-1.5">{weightStatus.icon}</span>
                {weightStatus.text}
              </span>
            </div>
            <PillButton size="xs" variant="ghost" onClick={autoBalance}>
              Auto-balance
            </PillButton>
          </div>
          <div className="mt-3 h-[5px] w-full overflow-hidden rounded-full bg-white/5">
            <div
              className={total === 100 ? "h-full bg-p400" : total < 100 ? "h-full bg-a600" : "h-full bg-r400"}
              style={{ width: `${Math.min(total, 100)}%`, transition: "width 200ms" }}
            />
          </div>
        </section>

        {/* Score matrix */}
        <section className="mt-6 overflow-x-auto rounded-xl border border-bd bg-bg2">
          <table className="w-full text-sm">
            <thead className="border-b border-bd">
              <tr className="text-left text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                <th className="px-4 py-3">Variable</th>
                <th className="px-4 py-3 w-[180px]">Weight %</th>
                {options.map((o) => (
                  <th key={o.letter} className={["px-4 py-3 text-center", o.excluded ? "text-r400" : ""].join(" ")}>
                    Option {o.letter} {o.excluded && "· EXCLUDED"}
                  </th>
                ))}
                <th className="px-4 py-3 text-right">Flag</th>
              </tr>
            </thead>
            <tbody>
              {variables.map((v) => (
                <tr key={v.id} className="border-b border-bd/50 last:border-0">
                  <td className="px-4 py-3">
                    <div className="text-cream" style={{ fontFamily: "var(--font-display)", fontSize: "1rem" }}>
                      {v.name}
                      {v.aiSuggested && (
                        <span className="ml-2 rounded bg-a50 px-1.5 py-0.5 text-a600" style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.12em" }}>
                          AI
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 text-p400" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem" }}>
                      {v.src}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={v.weight}
                        onChange={(e) => setWeight(v.id, Number(e.target.value))}
                        className="w-[100px]"
                        aria-label={`${v.name} weight`}
                      />
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={v.weight}
                        onChange={(e) => setWeight(v.id, Number(e.target.value))}
                        className="!w-14 !px-2 !py-1 text-center"
                        aria-label={`${v.name} weight value`}
                      />
                    </div>
                  </td>
                  {options.map((o, i) => (
                    <td key={o.letter} className="px-4 py-3 text-center">
                      {o.excluded ? (
                        <span className="text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem" }}>—</span>
                      ) : (
                        <select
                          value={v.scores[i] || 0}
                          onChange={(e) => setScore(v.id, i, Number(e.target.value))}
                          className={["!w-16 !px-2 !py-1 text-center rounded-md border", SCORE_STYLES[v.scores[i] || 0]].join(" ")}
                          style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", fontWeight: 700 }}
                          aria-label={`${v.name} score for option ${o.letter}`}
                        >
                          <option value={0}>—</option>
                          {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      )}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => openFatal(options.find((o) => !o.excluded)?.letter ?? "A")}
                      className="text-g500 hover:text-r400"
                      aria-label="Fatal flaw for variable"
                    >
                      ⚑
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-bd bg-bg3">
              <tr>
                <td className="px-4 py-3 text-g600" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                  Weighted totals
                </td>
                <td />
                {options.map((o, i) => {
                  const rank = ranks[i];
                  const rankColor = rank === 1 ? "bg-p400 text-dark" : rank === 2 ? "bg-b400 text-cream" : rank === 3 ? "bg-a600 text-dark" : "bg-white/5 text-g600";
                  return (
                    <td key={o.letter} className="px-4 py-3 text-center">
                      {o.excluded ? (
                        <span className="text-g500">—</span>
                      ) : (
                        <div className="flex flex-col items-center gap-1">
                          <span className="text-cream" style={{ fontFamily: "var(--font-mono)", fontWeight: 700 }}>
                            {totals[i].toFixed(2)}
                          </span>
                          {rank && (
                            <span className={["rounded-full px-2 py-0.5", rankColor].join(" ")} style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.12em", fontWeight: 700 }}>
                              #{rank}
                            </span>
                          )}
                        </div>
                      )}
                    </td>
                  );
                })}
                <td />
              </tr>
            </tfoot>
          </table>
        </section>
      </div>

      {/* Fatal flaw drawer */}
      <Drawer
        open={fatalOpen}
        onClose={() => setFatalOpen(false)}
        eyebrow="Governance action"
        title={`Fatal flaw · Option ${fatalLetter}`}
        width={340}
      >
        <p className="text-sm text-g600">
          Flagging as a fatal flaw permanently excludes this option from further scoring and requires a documented reason for the audit trail.
        </p>
        <label className="mt-4 block text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
          Reason (required)
        </label>
        <textarea
          rows={5}
          value={fatalReason}
          onChange={(e) => {
            setFatalReason(e.target.value);
            if (e.target.value.trim()) setFatalError(false);
          }}
          className={["mt-1", fatalError ? "field-error" : ""].join(" ")}
          placeholder="Explain why this option must be excluded…"
        />
        {fatalError && <div className="mt-1 text-xs text-r400">Reason is required.</div>}
        <div className="mt-5 flex justify-end gap-2">
          <PillButton size="sm" variant="secondary" onClick={() => setFatalOpen(false)}>
            Cancel
          </PillButton>
          <PillButton size="sm" variant="danger" onClick={flagFatal}>
            Flag as fatal flaw
          </PillButton>
        </div>
      </Drawer>

      {/* Scenarios drawer */}
      <Drawer
        open={scenariosOpen}
        onClose={() => setScenariosOpen(false)}
        eyebrow="Scenario manager"
        title="Saved scenarios"
      >
        <div className="space-y-3">
          {["Base case", "Aggressive capex", "Regulator tightening"].map((n) => (
            <div key={n} className="rounded-lg border border-bd bg-bg3 px-4 py-3">
              <div className="text-cream" style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem" }}>
                {n}
              </div>
              <div className="mt-1 text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem" }}>
                Saved · 2 days ago
              </div>
              <div className="mt-2 flex gap-2">
                <PillButton size="xs" variant="secondary" onClick={() => toast.info(`Viewing "${n}"`)}>View</PillButton>
                <PillButton size="xs" onClick={() => toast.success(`Loaded "${n}"`)}>Load</PillButton>
                <PillButton size="xs" variant="danger" onClick={() => toast.info(`Deleted "${n}"`)}>Delete</PillButton>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 border-t border-bd pt-4">
          <label className="block text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Save current scenario
          </label>
          <input
            value={scenarioName}
            onChange={(e) => setScenarioName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && saveScenario()}
            placeholder="Scenario name"
            className="mt-1"
          />
          <PillButton size="sm" full className="mt-3" onClick={saveScenario}>
            {savedFlash ? "Saved ✓" : "Save scenario"}
          </PillButton>
        </div>
      </Drawer>

      {/* Anomaly modal */}
      <Modal
        open={anomaly}
        onClose={() => setAnomaly(false)}
        eyebrow="Scoring anomaly detected"
        title="Option A scores unusually high"
        actions={
          <>
            <PillButton size="sm" variant="secondary" onClick={() => setAnomaly(false)}>
              Review scores
            </PillButton>
            <PillButton size="sm" onClick={ackAnomaly}>
              Acknowledge & proceed
            </PillButton>
          </>
        }
      >
        Option A received the maximum score of 5 on 5 or more variables. This pattern is unusual for a balanced assessment. Confirm your scoring reflects the assessed evidence before proceeding.
      </Modal>
    </AppShell>
  );
}
