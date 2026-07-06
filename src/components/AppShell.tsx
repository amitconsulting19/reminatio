import type { ReactNode } from "react";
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
  return (
    <div className="min-h-screen bg-bg text-g900">
      <TopNav context={context} />
      <div className="flex">
        {showSidebar && <Sidebar />}
        <main id="main" className="min-h-[calc(100vh-52px)] flex-1 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
