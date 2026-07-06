import { AuxLogo } from "@/components/AuxLogo";
import { PillButton } from "@/components/PillButton";
import { Link } from "@tanstack/react-router";
import { useGateToastConsumer } from "@/hooks/use-gate-toast";

export function StubPage({ title, body }: { title: string; body: string }) {
  useGateToastConsumer();
  return (
    <div className="min-h-screen bg-bg">
      <nav className="border-b border-bd bg-bg2/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/dashboard"><AuxLogo /></Link>
          <Link to="/dashboard">
            <PillButton size="sm" variant="secondary">
              Back to dashboard
            </PillButton>
          </Link>
        </div>
      </nav>
      <main id="main" className="mx-auto max-w-3xl px-6 py-24 text-center">
        <div className="eyebrow flex items-center justify-center gap-3">
          <span className="block h-px w-6 bg-p400" />
          Coming next
          <span className="block h-px w-6 bg-p400" />
        </div>
        <h1
          className="mt-6 uppercase text-cream"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 300, letterSpacing: "0.04em" }}
        >
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-g600" style={{ fontFamily: "var(--font-body)" }}>
          {body}
        </p>
      </main>
    </div>
  );
}
