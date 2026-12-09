import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { guardBeforeLoad } from "@/lib/access-guard";
import { AppShell } from "@/components/AppShell";
import { PillButton } from "@/components/PillButton";
import { useSessionStore } from "@/stores/session-store";
import { useAppStore } from "@/stores/app-store";
import { toast } from "@/stores/toast-store";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Auxilium One Brain" }, { name: "robots", content: "noindex" }] }),
  beforeLoad: () => guardBeforeLoad("/dashboard"),
  component: Dashboard,
});

type MetricKind = "purple" | "teal" | "red" | "amber";
const metricStrip: Record<MetricKind, string> = {
  purple: "var(--p400)",
  teal: "var(--t400)",
  red: "var(--r400)",
  amber: "var(--a400)",
};
const metricValColor: Record<MetricKind, string> = {
  purple: "var(--p400)",
  teal: "var(--t400)",
  red: "var(--r600)",
  amber: "var(--a600)",
};

function Metric({ label, value, sub, kind }: { label: string; value: string; sub: string; kind: MetricKind }) {
  return (
    <div className="relative overflow-hidden rounded-[14px] border border-bd bg-bg2 p-4">
      <div className="absolute inset-x-0 top-0 h-[3px]" style={{ background: metricStrip[kind] }} />
      <div
        className="mb-2 text-g500"
        style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}
      >
        {label}
      </div>
      <div
        className="leading-none"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "2.2rem",
          fontWeight: 300,
          letterSpacing: "-0.5px",
          color: metricValColor[kind],
        }}
      >
        {value}
      </div>
      <div className="mt-2 text-[11px] text-g500">{sub}</div>
    </div>
  );
}

function Rag({ status }: { status: "at-risk" | "review" | "active" | "complete" }) {
  const map = {
    "at-risk": { bg: "var(--r50)", color: "var(--r400)", label: "AT_RISK" },
    review: { bg: "var(--a50)", color: "var(--a600)", label: "Review" },
    active: { bg: "var(--p50)", color: "var(--p400)", label: "On track" },
    complete: { bg: "var(--p50)", color: "var(--p400)", label: "Complete" },
  } as const;
  const s = map[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5"
      style={{
        background: s.bg,
        color: s.color,
        borderColor: `color-mix(in oklab, ${s.color} 30%, transparent)`,
        fontFamily: "var(--font-mono)",
        fontSize: "9.5px",
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        fontWeight: 600,
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} />
      {s.label}
    </span>
  );
}

function ModStepper({ mod }: { mod: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="h-1.5 flex-1 rounded-full"
          style={{
            background: i < mod ? "var(--p400)" : i === mod ? "var(--p800)" : "var(--bd)",
          }}
        />
      ))}
    </div>
  );
}

function Dashboard() {
  const sessions = useSessionStore((s) => s.sessions);
  const cps = useSessionStore((s) => s.cpsData);
  const setActive = useSessionStore((s) => s.setActive);
  const setFlags = useAppStore((s) => s.setFlags);
  const user = useAppStore((s) => s.currentUser);
  const nav = useNavigate();
  const atRiskControls = cps.filter((c) => c.breach);

  const openSession = (id: string, mod: number) => {
    setActive(id);
    setFlags({ sessionStarted: true, activeSessionId: id });
    const routes = { 1: "/sessions/$id/m1", 2: "/sessions/$id/m2", 3: "/sessions/$id/m3", 4: "/sessions/$id/m4" } as const;
    const to = routes[mod as keyof typeof routes] ?? routes[1];
    nav({ to, params: { id } });
  };

  return (
    <AppShell context="Risk Manager workspace">
      <div className="mx-auto max-w-7xl px-6 py-6">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div
              className="eyebrow mb-1"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {user.role}
            </div>
            <h1
              className="text-cream"
              style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 300, letterSpacing: "0.01em" }}
            >
              Good morning, {user.name.split(".")[0]}.
            </h1>
            <div className="mt-1 text-[13px] text-g600">
              3 active sessions · 2 controls at risk · Last refreshed 4 min ago
            </div>
          </div>
          <div className="flex gap-2">
            <PillButton
              size="sm"
              variant="secondary"
              onClick={() => toast.info("Dashboard refreshed")}
            >
              Refresh
            </PillButton>
            <PillButton size="sm" onClick={() => nav({ to: "/sessions/new" })}>
              + Start a session
            </PillButton>
          </div>
        </div>

        {/* Metrics */}
        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Metric kind="purple" label="Active sessions" value="7" sub="2 added this week" />
          <Metric kind="teal" label="Sessions complete" value="4" sub="All records committed" />
          <Metric kind="red" label="Controls at risk" value={String(atRiskControls.length)} sub="Requires immediate action" />
          <Metric kind="amber" label="AI estimates pending" value="5" sub="Awaiting your approval" />
        </div>

        {/* Active sessions grid */}
        <div className="mb-3 flex items-center justify-between">
          <h2
            className="text-cream"
            style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontWeight: 400 }}
          >
            Active decision sessions
          </h2>
          <PillButton size="xs" variant="secondary" onClick={() => toast.info("Session filtering — available in Wave 2")}>
            Filter
          </PillButton>
        </div>
        <div className="mb-8 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {sessions.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => openSession(s.id, s.currentModule)}
              className="rounded-[14px] border border-bd bg-bg2 p-4 text-left transition-all hover:-translate-y-px hover:border-p200 hover:bg-bg3"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div
                    className="mb-1 truncate text-cream"
                    style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 500 }}
                  >
                    {s.name}
                  </div>
                  <div className="text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.08em" }}>
                    {s.id}
                  </div>
                </div>
                <Rag status={s.status} />
              </div>
              <div className="mb-3 line-clamp-2 text-[12px] leading-relaxed text-g600">
                {s.brief ?? `${s.sector} · decision under evaluation across weighted variables.`}
              </div>
              <ModStepper mod={s.currentModule} />
              <div className="mt-3 flex items-center gap-2 text-[11px] text-g500">
                <span>{s.owner}</span>
                <span>·</span>
                <span>Due {new Date(s.dueDate).toLocaleDateString("en-AU", { day: "numeric", month: "short" })}</span>
              </div>
            </button>
          ))}
        </div>

        {/* AT_RISK controls */}
        <div className="mb-3 flex items-center justify-between">
          <h2
            className="text-cream"
            style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontWeight: 400 }}
          >
            Control performance — AT_RISK flagged
          </h2>
          <PillButton size="xs" variant="secondary" onClick={() => openSession("SES-2851", 4)}>
            View all →
          </PillButton>
        </div>
        <div className="mb-8 overflow-hidden rounded-[14px] border border-bd bg-bg2">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-bd" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                <th className="px-4 py-2.5 font-medium text-g500">Control</th>
                <th className="px-4 py-2.5 font-medium text-g500">Owner</th>
                <th className="px-4 py-2.5 font-medium text-g500">Status</th>
                <th className="px-4 py-2.5 font-medium text-g500">Next review</th>
              </tr>
            </thead>
            <tbody>
              {atRiskControls.map((c) => (
                <tr
                  key={c.name}
                  className="cursor-pointer border-l-[3px] border-r-0 border-b border-b-bd border-l-r400 hover:bg-white/5"
                  style={{ background: "rgba(154,59,46,0.08)" }}
                  onClick={() => openSession("SES-2851", 4)}
                >
                  <td className="px-4 py-3">
                    <div className="text-[13px] font-semibold text-g900">{c.name}</div>
                    <div className="mt-0.5 text-[11px] font-semibold text-r400">Leading indicator breached</div>
                  </td>
                  <td className="px-4 py-3 text-[12px] text-g600">{c.owner}</td>
                  <td className="px-4 py-3"><Rag status="at-risk" /></td>
                  <td className="px-4 py-3 text-[11.5px] font-semibold text-r400">Due today</td>
                </tr>
              ))}
              <tr className="border-b-0 hover:bg-white/5">
                <td className="px-4 py-3 text-[13px] text-g900">Equipment certification review</td>
                <td className="px-4 py-3 text-[12px] text-g600">L. Okafor</td>
                <td className="px-4 py-3"><Rag status="review" /></td>
                <td className="px-4 py-3 text-[11.5px] text-g600">22 May</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Two-col cards */}
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-[14px] border border-bd bg-bg2">
            <div className="flex items-center justify-between border-b border-bd px-4 py-3">
              <div
                className="text-cream"
                style={{ fontFamily: "var(--font-display)", fontSize: "0.98rem", fontWeight: 500 }}
              >
                AI estimates awaiting approval
              </div>
              <span
                className="rounded-full border border-a100 bg-a50 px-2 py-0.5 text-a600"
                style={{ fontFamily: "var(--font-mono)", fontSize: "9.5px", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}
              >
                5 pending
              </span>
            </div>
            <div className="flex flex-col gap-2 p-3">
              {[
                { label: "NPV estimate · SES-2851", amber: true },
                { label: "Capex range · SES-2851", amber: true },
                { label: "Opex volatility · SES-2803", amber: false },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-[10px] border px-3 py-2 text-[11.5px]"
                  style={{
                    background: row.amber ? "var(--a50)" : "var(--bg3)",
                    borderColor: row.amber ? "var(--a100)" : "var(--bd)",
                    color: row.amber ? "var(--a600)" : "var(--g600)",
                  }}
                >
                  <span>{row.label}</span>
                  <PillButton size="xs" variant={row.amber ? "gold" : "secondary"} onClick={() => openSession("SES-2851", 2)}>
                    Review
                  </PillButton>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[14px] border border-bd bg-bg2">
            <div className="flex items-center justify-between border-b border-bd px-4 py-3">
              <div
                className="text-cream"
                style={{ fontFamily: "var(--font-display)", fontSize: "0.98rem", fontWeight: 500 }}
              >
                Upcoming CPS reviews
              </div>
            </div>
            <div className="flex flex-col divide-y divide-bd p-4">
              {[
                { name: "Fuel continuity review", label: "Overdue 2d", color: "var(--r400)" },
                { name: "Grid redundancy check", label: "Due tomorrow", color: "var(--a600)" },
                { name: "Equipment cert review", label: "Due 22 May", color: "var(--g500)" },
              ].map((r) => (
                <div key={r.name} className="flex items-center justify-between py-2.5 text-[12.5px] text-g900">
                  <span>{r.name}</span>
                  <span style={{ color: r.color, fontWeight: 600, fontSize: "11px" }}>{r.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
