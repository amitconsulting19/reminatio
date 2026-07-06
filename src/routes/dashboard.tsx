import { createFileRoute } from "@tanstack/react-router";
import { guardBeforeLoad } from "@/lib/access-guard";
import { useGateToastConsumer } from "@/hooks/use-gate-toast";
import { AuxLogo } from "@/components/AuxLogo";
import { PillButton } from "@/components/PillButton";
import { useAppStore } from "@/stores/app-store";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Auxilium One Brain" }, { name: "robots", content: "noindex" }] }),
  beforeLoad: () => guardBeforeLoad("/dashboard"),
  component: DashboardStub,
});

function DashboardStub() {
  useGateToastConsumer();
  const nav = useNavigate();
  const logout = useAppStore((s) => s.logout);
  return (
    <div className="min-h-screen bg-bg">
      <nav className="border-b border-bd bg-bg2/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <AuxLogo />
          <PillButton
            size="sm"
            variant="secondary"
            onClick={() => {
              logout();
              nav({ to: "/login" });
            }}
          >
            Sign out
          </PillButton>
        </div>
      </nav>
      <main id="main" className="mx-auto max-w-4xl px-6 py-24 text-center">
        <div className="eyebrow flex items-center justify-center gap-3">
          <span className="block h-px w-6 bg-p400" />
          Signed in
          <span className="block h-px w-6 bg-p400" />
        </div>
        <h1
          className="mt-6 uppercase text-cream"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, letterSpacing: "0.04em" }}
        >
          Dashboard
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-g600" style={{ fontFamily: "var(--font-body)" }}>
          Auth flows are live. The dashboard, wizard, and decision modules are wired up in the next stage.
        </p>
      </main>
    </div>
  );
}
