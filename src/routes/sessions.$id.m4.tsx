import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { guardBeforeLoad } from "@/lib/access-guard";
import { AppShell } from "@/components/AppShell";
import { ModuleBar } from "@/components/ModuleBar";
import { PillButton } from "@/components/PillButton";
import { Drawer } from "@/components/Drawer";
import { useSessionStore } from "@/stores/session-store";
import { useAppStore } from "@/stores/app-store";
import { toast } from "@/stores/toast-store";
import type { CPSRecord } from "@/lib/seed";

export const Route = createFileRoute("/sessions/$id/m4")({
  beforeLoad: ({ location }) =>
    guardBeforeLoad(location.pathname.replace(/\/sessions\/[^/]+/, "/sessions/:id")),
  component: M4Page,
});

const RAG_COLOR: Record<CPSRecord["rag"], string> = {
  red: "bg-r400",
  amber: "bg-a600",
  green: "bg-p400",
};

function M4Page() {
  const nav = useNavigate();
  const { id } = Route.useParams();
  const cpsData = useSessionStore((s) => s.cpsData);
  const resolveCPS = useSessionStore((s) => s.resolveCPS);
  const overrideCPS = useSessionStore((s) => s.overrideCPS);
  const setFlags = useAppStore((s) => s.setFlags);

  const sorted = useMemo(
    () => [...cpsData].sort((a, b) => Number(b.breach) - Number(a.breach)),
    [cpsData],
  );
  const breaches = cpsData.filter((c) => c.breach).length;

  const [openRow, setOpenRow] = useState<CPSRecord | null>(null);
  const [showOverride, setShowOverride] = useState(false);
  const [overrideReason, setOverrideReason] = useState("");
  const [resolved, setResolved] = useState<string | null>(null);

  const openDrawer = (row: CPSRecord) => {
    setOpenRow(row);
    setShowOverride(false);
    setOverrideReason("");
    setResolved(null);
  };
  const closeDrawer = () => setOpenRow(null);

  const doResolve = () => {
    if (!openRow) return;
    resolveCPS(openRow.name);
    setResolved(openRow.name);
    toast.success(`Resolved — ${openRow.name}`);
  };

  const doOverride = () => {
    if (!openRow || !overrideReason.trim()) {
      toast.error("Override reason is required");
      return;
    }
    overrideCPS(openRow.name, overrideReason.trim());
    setResolved(openRow.name);
    toast.success(`Override recorded — ${openRow.name}`);
  };

  const commit = () => {
    const remaining = cpsData.filter((c) => c.breach).length;
    if (remaining > 0) {
      toast.gate(`Resolve or override ${remaining} AT_RISK control(s) before committing the Decision Record.`);
      return;
    }
    setFlags({ m4Done: true });
    toast.success("All modules complete — committing Decision Record");
    nav({ to: `/sessions/${id}/record` });
  };

  return (
    <AppShell context={`${id} · CONTROL STANDARDS`}>
      <ModuleBar active={4} />

      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="eyebrow">Module 4 · Control performance standards</div>
            <h1
              className="mt-2 text-cream"
              style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 300 }}
            >
              Resolve breaches to unlock Decision Record commit
            </h1>
            <p className="mt-1 text-sm text-g600">
              {cpsData.length} controls monitored · {breaches} AT_RISK
            </p>
          </div>
          <PillButton size="sm" onClick={commit} disabled={breaches > 0}>
            {breaches > 0 ? `Breach gate active · ${breaches} AT_RISK` : "Commit Decision Record →"}
          </PillButton>
        </div>

        <section className="mt-6 overflow-hidden rounded-xl border border-bd bg-bg2">
          <table className="w-full text-sm">
            <thead className="border-b border-bd">
              <tr className="text-left text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                <th className="px-4 py-3">Control</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Owner</th>
                <th className="px-4 py-3">RAG</th>
                <th className="px-4 py-3 text-right">Performance</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((row) => (
                <tr
                  key={row.name}
                  onClick={() => openDrawer(row)}
                  className={[
                    "cursor-pointer border-b border-bd/50 last:border-0 transition-colors hover:bg-white/[0.02]",
                    row.breach ? "bg-r50/70" : "",
                  ].join(" ")}
                  style={row.breach ? { borderLeft: "3px solid var(--r400)" } : undefined}
                >
                  <td className="px-4 py-3">
                    <div className="text-cream" style={{ fontFamily: "var(--font-display)", fontSize: "1rem" }}>
                      {row.name}
                      {row.breach && (
                        <span className="ml-2 rounded-full bg-r400 px-2 py-0.5 text-cream" style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.14em", fontWeight: 700 }}>
                          AT_RISK
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem" }}>
                      {row.sub}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-g700">{row.type}</td>
                  <td className="px-4 py-3 text-g700">{row.owner}</td>
                  <td className="px-4 py-3">
                    <span className={["inline-block h-3 w-3 rounded-full", RAG_COLOR[row.rag]].join(" ")} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="ml-auto flex w-48 items-center gap-2">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
                        <div className={["h-full", RAG_COLOR[row.rag]].join(" ")} style={{ width: `${row.pct}%` }} />
                      </div>
                      <span className="w-10 text-right text-g700" style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}>
                        {row.pct}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      {/* CPS drawer */}
      <Drawer
        open={!!openRow}
        onClose={closeDrawer}
        eyebrow={openRow?.type ?? "Control"}
        title={openRow?.name ?? ""}
      >
        {openRow && (
          <>
            <div className="text-g600" style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem" }}>
              {openRow.sub}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-bd bg-bg3 px-3 py-2">
                <div className="text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>Owner</div>
                <div className="mt-1 text-cream text-sm">{openRow.owner}</div>
              </div>
              <div className="rounded-lg border border-bd bg-bg3 px-3 py-2">
                <div className="text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>Performance</div>
                <div className="mt-1 text-cream" style={{ fontFamily: "var(--font-mono)", fontSize: "1rem", fontWeight: 700 }}>{openRow.pct}%</div>
              </div>
            </div>

            {resolved === openRow.name && (
              <div className="mt-4 rounded-lg border border-p200 bg-p50 px-4 py-3 text-p400 text-sm">
                ✓ Resolved — breach cleared and logged to the audit ledger.
              </div>
            )}

            {openRow.breach && resolved !== openRow.name && (
              <>
                <div
                  className="mt-4 rounded-lg bg-r50 px-4 py-3 text-r400 text-sm"
                  style={{ borderLeft: "3px solid var(--r400)" }}
                >
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700 }}>Breach detected</div>
                  <div className="mt-1">
                    This control is performing below required threshold. Resolve or override before committing the Decision Record.
                  </div>
                </div>

                {!showOverride ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    <PillButton size="sm" onClick={doResolve}>
                      Mark resolved
                    </PillButton>
                    <PillButton size="sm" variant="secondary" onClick={() => setShowOverride(true)}>
                      Override with reason
                    </PillButton>
                  </div>
                ) : (
                  <div className="mt-5">
                    <label className="block text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                      Override reason (required)
                    </label>
                    <textarea
                      rows={4}
                      value={overrideReason}
                      onChange={(e) => setOverrideReason(e.target.value)}
                      placeholder="Justify overriding this control breach…"
                      className="mt-1"
                    />
                    <div className="mt-3 flex justify-end gap-2">
                      <PillButton size="sm" variant="secondary" onClick={() => setShowOverride(false)}>
                        Cancel
                      </PillButton>
                      <PillButton size="sm" variant="danger" onClick={doOverride}>
                        Record override
                      </PillButton>
                    </div>
                  </div>
                )}
              </>
            )}

            {!openRow.breach && resolved !== openRow.name && (
              <div className="mt-4 rounded-lg border border-p200 bg-p50 px-4 py-3 text-p400 text-sm">
                Control is within tolerance. No action required.
              </div>
            )}
          </>
        )}
      </Drawer>
    </AppShell>
  );
}
