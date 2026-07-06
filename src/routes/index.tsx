import { createFileRoute, Link } from "@tanstack/react-router";
import { AuxLogo } from "@/components/AuxLogo";
import { PillButton } from "@/components/PillButton";
import { ArrowRight, Shield, GitBranch, Users, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Auxilium One Brain — Decision Intelligence Platform" },
      {
        name: "description",
        content:
          "Cryptographically sealed decision ledger for mining, energy, and infrastructure organisations.",
      },
    ],
  }),
  component: Landing,
});

const modules = [
  { tag: "M1", name: "ROAM Scoring", desc: "Weighted variables, option scoring, anomaly detection", strip: "from-[#7C3AED] to-p400" },
  { tag: "M2", name: "Monte Carlo", desc: "10,000-iteration probabilistic simulation", strip: "from-b400 to-b600" },
  { tag: "M3", name: "Bow-tie Analysis", desc: "Threats, controls, and consequences mapping", strip: "from-t400 to-p400" },
  { tag: "M4", name: "Control Standards", desc: "Leading indicators, breach resolution", strip: "from-a600 to-a400" },
];

const features = [
  { icon: Sparkles, title: "Library-only AI", desc: "AI suggestions bounded to your organisation's variable library. No hallucinated risks, no external drift." },
  { icon: Shield, title: "Immutable audit trail", desc: "Every scoring change, override, and approval sealed into an append-only SHA-256 chain." },
  { icon: Users, title: "Human-in-the-loop", desc: "AI proposes, humans approve. Every estimate requires explicit sign-off before it enters the record." },
  { icon: GitBranch, title: "Monte Carlo engine", desc: "10,000-iteration probabilistic simulation with tornado sensitivity ranking on every variable." },
];

function Landing() {
  return (
    <div className="min-h-screen bg-bg text-g900">
      {/* Nav */}
      <nav
        className="sticky top-0 z-40 border-b border-bd backdrop-blur-xl"
        style={{ background: "rgba(13,13,11,0.85)" }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/">
            <AuxLogo />
          </Link>
          <Link to="/login">
            <PillButton size="sm">Sign in</PillButton>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "radial-gradient(60% 40% at 85% 10%, var(--p100), transparent 70%), radial-gradient(50% 40% at 10% 90%, var(--a50), transparent 70%), var(--bg)",
        }}
      >
        <div className="mx-auto flex min-h-[86vh] max-w-6xl flex-col items-center justify-center px-6 py-24 text-center">
          <div className="flex items-center gap-3">
            <span className="block h-px w-7 bg-p400" />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.66rem",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "var(--p400)",
              }}
            >
              Decision Intelligence · ANZ Resources
            </span>
            <span className="block h-px w-7 bg-p400" />
          </div>

          <h1
            className="mt-8 max-w-4xl uppercase text-cream"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.6rem, 5.5vw, 5rem)",
              fontWeight: 300,
              letterSpacing: "0.04em",
              lineHeight: 1.05,
            }}
          >
            Every high-stakes decision, sealed for the record.
          </h1>

          <p
            className="mt-8 max-w-[50ch] text-g600"
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 300,
              fontSize: "clamp(1rem, 1.3vw, 1.15rem)",
              lineHeight: 1.75,
            }}
          >
            Auxilium One Brain captures the rationale behind operational decisions in an immutable,
            cryptographically sealed ledger — ending institutional amnesia and strategic dilution across mining,
            energy, and infrastructure.
          </p>

          <div className="mt-10">
            <Link to="/login">
              <PillButton size="lg">
                Sign in <ArrowRight className="h-4 w-4" />
              </PillButton>
            </Link>
          </div>

          {/* Stats */}
          <div
            className="mt-20 grid w-full max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-[14px] border border-bd sm:grid-cols-3"
            style={{ background: "var(--bd)" }}
          >
            {[
              { n: "4+", l: "Sessions / day avg" },
              { n: "98.2%", l: "Decision traceability" },
              { n: "14s", l: "Avg bow-tie generation" },
            ].map((s) => (
              <div key={s.l} className="bg-bg2 px-6 py-8">
                <div
                  className="text-cream"
                  style={{ fontFamily: "var(--font-display)", fontSize: "2.4rem", fontWeight: 300, lineHeight: 1 }}
                >
                  {s.n}
                </div>
                <div
                  className="mt-3 text-g600"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.62rem",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                  }}
                >
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="border-t border-bd">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-14 flex items-center gap-3">
            <span className="block h-px w-6 bg-p400" />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.66rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--p400)",
              }}
            >
              The decision workflow
            </span>
          </div>

          <h2
            className="mb-14 max-w-3xl uppercase text-cream"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 300, letterSpacing: "0.03em", lineHeight: 1.15 }}
          >
            Four modules. One sealed record.
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
            {modules.map((m) => (
              <div
                key={m.tag}
                className="relative overflow-hidden rounded-[14px] border border-bd bg-bg2 p-6 transition-colors hover:border-p200"
              >
                <div className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${m.strip}`} />
                <div
                  className="text-p400"
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.22em", textTransform: "uppercase" }}
                >
                  {m.tag}
                </div>
                <div
                  className="mt-3 text-cream"
                  style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 400, lineHeight: 1.2 }}
                >
                  {m.name}
                </div>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-g600" style={{ fontFamily: "var(--font-body)" }}>
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-bd">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-14 flex items-center gap-3">
            <span className="block h-px w-6 bg-p400" />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.66rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--p400)",
              }}
            >
              Built for governance
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="rounded-[14px] border border-bd bg-bg2 p-8">
                <div className="grid h-11 w-11 place-items-center rounded-[10px] border border-p200 bg-p50">
                  <f.icon className="h-5 w-5 text-p400" />
                </div>
                <h3
                  className="mt-5 text-cream"
                  style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", fontWeight: 500 }}
                >
                  {f.title}
                </h3>
                <p className="mt-3 leading-relaxed text-g600" style={{ fontFamily: "var(--font-body)" }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-bd">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <div
            className="rounded-[16px] border border-bd bg-bg2 p-12 text-center"
            style={{
              background:
                "radial-gradient(60% 100% at 50% 0%, var(--p100), transparent 70%), var(--bg2)",
            }}
          >
            <h3
              className="uppercase text-cream"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem, 2.6vw, 2.2rem)", fontWeight: 300, letterSpacing: "0.04em" }}
            >
              Ready to seal your next decision?
            </h3>
            <p className="mx-auto mt-4 max-w-lg text-g600" style={{ fontFamily: "var(--font-body)" }}>
              Sign in to open the ledger, or request access if your organisation is not yet onboarded.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/login">
                <PillButton>
                  Sign in <ArrowRight className="h-4 w-4" />
                </PillButton>
              </Link>
              <Link to="/request-access">
                <PillButton variant="secondary">Request an account</PillButton>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-bd">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
          <AuxLogo size={22} />
          <div
            className="text-g500"
            style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.2em", textTransform: "uppercase" }}
          >
            © 2026 Auxilium · Decision ledger v2.4
          </div>
        </div>
      </footer>
    </div>
  );
}
