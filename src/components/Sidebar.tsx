import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { toast } from "@/stores/toast-store";
import { useSessionStore } from "@/stores/session-store";

type Item = {
  label: string;
  to?: string;
  onClick?: () => void;
  badge?: { text: string; kind: "red" | "amber" };
  icon: string;
};

function Icon({ path }: { path: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

const ICONS = {
  dashboard: "M3 12h8V3H3zM13 21h8v-9h-8zM3 21h8v-6H3zM13 9h8V3h-8z",
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  sliders: "M4 6h12M4 12h8M4 18h16M18 4v4M12 10v4M20 16v4",
  wave: "M3 12c4-8 8 8 12 0s5 4 6 0",
  bowtie: "M4 6l8 6-8 6zM20 6l-8 6 8 6z",
  file: "M13 3H5v18h14V9zM13 3v6h6",
  history: "M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5",
  database: "M4 6c0-2 4-3 8-3s8 1 8 3v12c0 2-4 3-8 3s-8-1-8-3zM4 6c0 2 4 3 8 3s8-1 8-3M4 12c0 2 4 3 8 3s8-1 8-3",
  chart: "M4 20V10m6 10V4m6 16v-8m6 8V6",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.65 1.65 0 0 0-1.8-.3 1.65 1.65 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.65 1.65 0 0 0-1-1.5 1.65 1.65 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.65 1.65 0 0 0 .3-1.8 1.65 1.65 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.65 1.65 0 0 0 1.5-1 1.65 1.65 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.65 1.65 0 0 0 1.8.3h.1a1.65 1.65 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.65 1.65 0 0 0 1 1.5h.1a1.65 1.65 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.65 1.65 0 0 0-.3 1.8v.1a1.65 1.65 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.65 1.65 0 0 0-1.5 1z",
};

export function Sidebar({ variant = "dashboard" }: { variant?: "dashboard" | "m1" | "m2" | "m3" | "m4" }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const nav = useNavigate();
  const activeId = useSessionStore((s) => s.activeSessionId);
  const cps = useSessionStore((s) => s.cpsData);
  const atRisk = cps.filter((c) => c.breach).length;

  const workspace: Item[] = [
    { label: "Dashboard", to: "/dashboard", icon: ICONS.dashboard },
    { label: "New session", to: "/sessions/new", icon: ICONS.folder },
    {
      label: "AT_RISK",
      to: `/sessions/${activeId}/m4`,
      icon: ICONS.shield,
      badge: atRisk > 0 ? { text: String(atRisk), kind: "red" } : undefined,
    },
  ];

  const modules: Item[] = [
    { label: "M1 — ROAM", to: `/sessions/${activeId}/m1`, icon: ICONS.sliders },
    { label: "M2 — Monte Carlo", to: `/sessions/${activeId}/m2`, icon: ICONS.wave },
    { label: "M3 — Bow-tie", to: `/sessions/${activeId}/m3`, icon: ICONS.bowtie },
    { label: "M4 — Controls", to: `/sessions/${activeId}/m4`, icon: ICONS.shield },
  ];

  const records: Item[] = [
    { label: "Decision records", to: `/sessions/${activeId}/record`, icon: ICONS.file },
    { label: "Audit ledger", to: "/audit", icon: ICONS.history },
    { label: "Libraries", onClick: () => toast.info("Variable library — MVL-2.1 loaded from Wave 1 seed data."), icon: ICONS.database },
    { label: "Analytics", onClick: () => toast.info("Analytics — available in Wave 2."), icon: ICONS.chart },
  ];

  const admin: Item[] = [
    { label: "Stakeholders", onClick: () => toast.info("Stakeholders — admin feature in Wave 2."), icon: ICONS.users },
    { label: "Settings", onClick: () => toast.info("Settings — available to Platform Admin role."), icon: ICONS.gear },
  ];

  const renderItem = (item: Item) => {
    const isActive = item.to && (pathname === item.to || (item.to !== "/dashboard" && pathname.startsWith(item.to)));
    const handle = () => {
      if (item.onClick) item.onClick();
      else if (item.to) nav({ to: item.to });
    };
    return (
      <button
        key={item.label}
        type="button"
        onClick={handle}
        className={[
          "flex w-full items-center gap-2.5 rounded-md px-2.5 py-1.5 text-left transition-colors",
          isActive
            ? "bg-p50 text-cream"
            : item.badge?.kind === "red"
              ? "text-r400 hover:bg-r50"
              : "text-g600 hover:bg-white/5 hover:text-g900",
        ].join(" ")}
        style={{ fontFamily: "var(--font-body)", fontSize: "12.5px", fontWeight: 500 }}
      >
        <Icon path={item.icon} />
        <span className="flex-1 truncate">{item.label}</span>
        {item.badge && (
          <span
            className={[
              "rounded-full px-1.5 py-0.5",
              item.badge.kind === "red" ? "bg-r400 text-cream" : "bg-a600 text-dark",
            ].join(" ")}
            style={{ fontFamily: "var(--font-mono)", fontSize: "9px", fontWeight: 700 }}
          >
            {item.badge.text}
          </span>
        )}
      </button>
    );
  };

  const sectionLabel = "px-2.5 pb-1 pt-4 text-g500";
  const sectionStyle = {
    fontFamily: "var(--font-mono)",
    fontSize: "0.56rem",
    letterSpacing: "0.18em",
    textTransform: "uppercase" as const,
  };

  return (
    <aside className="hidden w-[220px] shrink-0 border-r border-bd bg-bg2/40 lg:block">
      <div className="sticky top-[52px] max-h-[calc(100vh-52px)] overflow-y-auto px-2 py-2">
        <div className={sectionLabel} style={sectionStyle}>Workspace</div>
        {workspace.map(renderItem)}
        <div className={sectionLabel} style={sectionStyle}>Modules · {activeId}</div>
        {modules.map(renderItem)}
        <div className={sectionLabel} style={sectionStyle}>Records</div>
        {records.map(renderItem)}
        <div className={sectionLabel} style={sectionStyle}>Admin</div>
        {admin.map(renderItem)}
        <div className="mt-4 border-t border-bd" />
        <Link
          to="/"
          className="mt-3 flex items-center gap-2 px-2.5 py-1.5 text-g500 hover:text-p400"
          style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", letterSpacing: "0.14em", textTransform: "uppercase" }}
        >
          ← Return home
        </Link>
      </div>
    </aside>
  );
  void variant;
}
