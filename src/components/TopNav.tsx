import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { AuxLogo } from "@/components/AuxLogo";
import { useNotifStore, unreadCount } from "@/stores/notif-store";
import { useAppStore } from "@/stores/app-store";
import { NotificationPanel } from "@/components/NotificationPanel";
import { toast } from "@/stores/toast-store";

const NAV: { label: string; to: string; wave2?: boolean }[] = [
  { label: "Home", to: "/" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "New session", to: "/sessions/new" },
  { label: "M1 ROAM", to: "/sessions/SES-2851/m1" },
  { label: "M2 Monte Carlo", to: "/sessions/SES-2851/m2" },
  { label: "M3 Bow-tie", to: "/sessions/SES-2851/m3" },
  { label: "M4 Controls", to: "/sessions/SES-2851/m4" },
  { label: "Decision Record", to: "/sessions/SES-2851/record" },
  { label: "Audit Log", to: "/audit" },
];

export function TopNav({ context }: { context?: string }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const nav = useNavigate();
  const logout = useAppStore((s) => s.logout);
  const user = useAppStore((s) => s.currentUser);
  const notifications = useNotifStore((s) => s.notifications);
  const togglePanel = useNotifStore((s) => s.togglePanel);
  const closePanel = useNotifStore((s) => s.closePanel);
  const panelOpen = useNotifStore((s) => s.panelOpen);
  const unread = unreadCount(notifications);

  return (
    <nav
      className="sticky top-0 z-40 flex h-[52px] items-center gap-4 border-b border-bd bg-bg2/85 px-4 backdrop-blur-xl"
      style={{ backdropFilter: "blur(20px)" }}
    >
      <Link to="/dashboard" className="shrink-0">
        <AuxLogo size={26} />
      </Link>
      <div className="h-5 w-px bg-bd" />
      {context && (
        <span
          className="hidden truncate text-g600 md:block"
          style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", letterSpacing: "0.14em", textTransform: "uppercase" }}
        >
          {context}
        </span>
      )}
      <div className="ml-auto flex items-center gap-1 overflow-x-auto">
        {NAV.map((n) => {
          const active = pathname === n.to || (n.to !== "/" && pathname.startsWith(n.to));
          return (
            <button
              key={n.to}
              type="button"
              onClick={() => nav({ to: n.to })}
              className={[
                "shrink-0 rounded-md border px-3 py-[6px] transition-colors",
                active
                  ? "border-p200 bg-p50 text-cream"
                  : "border-transparent text-g600 hover:border-bd hover:text-g900",
              ].join(" ")}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.62rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {n.label}
            </button>
          );
        })}
      </div>
      <div className="ml-2 flex items-center gap-2">
        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            aria-expanded={panelOpen}
            onClick={togglePanel}
            className="relative grid h-8 w-8 place-items-center rounded-md border border-bd text-g600 hover:border-p200 hover:text-cream"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
            {unread > 0 && (
              <span
                className="absolute -right-1 -top-1 grid h-[16px] min-w-[16px] place-items-center rounded-full bg-r400 px-1 text-cream"
                style={{ fontFamily: "var(--font-mono)", fontSize: "9px", fontWeight: 700, border: "1.5px solid var(--bg2)" }}
              >
                {unread}
              </span>
            )}
          </button>
          {panelOpen && <NotificationPanel />}
        </div>
        <button
          type="button"
          onClick={() => {
            logout();
            closePanel();
            toast.info("You have been signed out");
            nav({ to: "/login" });
          }}
          title="Sign out"
          className="grid h-8 w-8 place-items-center rounded-full border border-p200 bg-gradient-to-br from-p800 to-p900 text-cream hover:border-p400"
          style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.08em", fontWeight: 700 }}
        >
          {user.initials}
        </button>
      </div>
    </nav>
  );
}
