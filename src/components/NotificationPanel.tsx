import { useNotifStore, unreadCount } from "@/stores/notif-store";
import { useNavigate } from "@tanstack/react-router";
import type { Notification } from "@/lib/seed";

const TABS: { id: "all" | "alerts" | "ai" | "system"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "alerts", label: "Alerts" },
  { id: "ai", label: "AI" },
  { id: "system", label: "System" },
];

const iconBg: Record<Notification["type"], { bg: string; color: string }> = {
  "alert-red": { bg: "var(--r50)", color: "var(--r600)" },
  "alert-amber": { bg: "var(--a50)", color: "var(--a800)" },
  ai: { bg: "var(--a50)", color: "var(--a800)" },
  "system-purple": { bg: "var(--p50)", color: "var(--p400)" },
  "system-green": { bg: "var(--p50)", color: "var(--p400)" },
};

export function NotificationPanel() {
  const notifications = useNotifStore((s) => s.notifications);
  const activeTab = useNotifStore((s) => s.activeTab);
  const setTab = useNotifStore((s) => s.setTab);
  const markRead = useNotifStore((s) => s.markRead);
  const markAllRead = useNotifStore((s) => s.markAllRead);
  const setPanelOpen = useNotifStore((s) => s.setPanelOpen);
  const nav = useNavigate();
  const unread = unreadCount(notifications);

  const filtered = notifications.filter((n) =>
    activeTab === "all" ? true : n.category === activeTab,
  );

  return (
    <>
      <div className="fixed inset-0 z-[799]" onClick={() => setPanelOpen(false)} aria-hidden="true" />
      <div
        role="dialog"
        aria-label="Notifications"
        className="absolute right-0 top-11 z-[800] flex w-[360px] flex-col overflow-hidden rounded-[14px] border border-bd2 bg-bg2 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
        style={{ animation: "toast-in 180ms cubic-bezier(.4,0,.2,1)" }}
      >
        <div className="flex items-center justify-between border-b border-bd px-4 py-3">
          <div
            className="text-g600"
            style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.14em", textTransform: "uppercase" }}
          >
            Notifications {unread > 0 && `· ${unread} unread`}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={markAllRead}
              className="text-[11px] font-medium text-p400 hover:underline"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Mark all read
            </button>
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              className="grid h-6 w-6 place-items-center rounded-md border border-bd text-g600 hover:text-cream"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
        <div className="flex gap-1 border-b border-bd px-3 pt-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={[
                "-mb-px border-b-2 px-3 py-1.5 text-[11.5px]",
                activeTab === t.id
                  ? "border-p400 font-semibold text-p400"
                  : "border-transparent text-g600 hover:text-g900",
              ].join(" ")}
              style={{ fontFamily: "var(--font-body)" }}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="max-h-[380px] flex-1 overflow-y-auto">
          {filtered.length === 0 && (
            <div className="p-8 text-center text-[12px] text-g600">No notifications</div>
          )}
          {filtered.map((n) => {
            const style = iconBg[n.type];
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => {
                  markRead(n.id);
                  setPanelOpen(false);
                  nav({ to: n.target });
                }}
                className={[
                  "relative flex w-full items-start gap-3 border-b border-bd/60 px-4 py-3 text-left transition-colors last:border-b-0",
                  n.unread ? "bg-p50/60 hover:bg-p100/40" : "hover:bg-white/5",
                ].join(" ")}
              >
                <div
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-[8px]"
                  style={{ background: style.bg, color: style.color }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="8" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <div
                    className="mb-0.5 truncate text-cream"
                    style={{ fontFamily: "var(--font-display)", fontSize: "0.9rem", fontWeight: 500 }}
                  >
                    {n.title}
                  </div>
                  <div className="mb-1 text-[11px] leading-relaxed text-g600">{n.detail}</div>
                  <div className="text-[10px] text-g500" style={{ fontFamily: "var(--font-mono)" }}>
                    {n.time} ago
                  </div>
                </div>
                {n.unread && <span className="absolute right-3 top-4 h-1.5 w-1.5 rounded-full bg-p400" />}
              </button>
            );
          })}
        </div>
        <div className="border-t border-bd px-4 py-2 text-center">
          <button
            type="button"
            className="text-p400 hover:underline"
            style={{ fontFamily: "var(--font-mono)", fontSize: "0.58rem", letterSpacing: "0.14em", textTransform: "uppercase" }}
            onClick={() => {
              setPanelOpen(false);
              nav({ to: "/audit" });
            }}
          >
            View all in audit
          </button>
        </div>
      </div>
    </>
  );
}
