import type { ReactNode } from "react";
import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { TopNav } from "@/components/TopNav";
import { Sidebar } from "@/components/Sidebar";
import { useGateToastConsumer } from "@/hooks/use-gate-toast";

export function AppShell({
  context,
  showSidebar = true,
  children,
}: {
  context?: string;
  showSidebar?: boolean;
  children: ReactNode;
}) {
  useGateToastConsumer();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Reset scroll to top on route change — mirrors spec §21.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = document.querySelector<HTMLElement>(
      ".main, .dr-main, .al-main, .lp-scroll, .wiz-right, #main",
    );
    if (el) el.scrollTop = 0;
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-bg text-g900">
      <TopNav context={context} />
      <div className="flex">
        {showSidebar && <Sidebar />}
        <main id="main" className="min-h-[calc(100vh-52px)] flex-1 overflow-x-hidden">
          <div className="border-b border-a100 bg-a50 px-6 py-2 text-xs text-a600">Prototype decision modules · not connected to saved organisation projects</div>
          {children}
        </main>
      </div>
    </div>
  );
}
