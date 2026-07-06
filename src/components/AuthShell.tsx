import type { ReactNode } from "react";
import { AuxLogo } from "@/components/AuxLogo";

type Props = {
  gradient?: "green" | "red";
  eyebrow?: string;
  heading?: string;
  sub?: string;
  trust?: { icon: ReactNode; label: string }[];
  children: ReactNode;
};

const gradients = {
  green:
    "linear-gradient(160deg, #0A1410 0%, #11211A 55%, #0A1410 100%), radial-gradient(60% 40% at 20% 10%, var(--p100), transparent 70%)",
  red:
    "linear-gradient(160deg, #1F0E0A 0%, #2D1208 55%, #1F0E0A 100%)",
} as const;

export function AuthShell({ gradient = "green", eyebrow, heading, sub, trust, children }: Props) {
  const glow =
    gradient === "green"
      ? "radial-gradient(50% 40% at 20% 15%, var(--p100), transparent 70%), radial-gradient(40% 40% at 90% 90%, var(--a50), transparent 70%)"
      : "radial-gradient(50% 40% at 30% 20%, rgba(154,59,46,.18), transparent 70%)";

  return (
    <div className="grid min-h-screen w-full grid-cols-1 bg-bg lg:grid-cols-[46fr_54fr]">
      {/* Brand panel */}
      <aside
        className="relative hidden overflow-hidden lg:flex lg:flex-col"
        style={{ background: gradients[gradient] }}
      >
        <div className="absolute inset-0" style={{ background: glow }} />
        <div className="relative flex h-full flex-col justify-between p-12">
          <AuxLogo />
          <div>
            {eyebrow && (
              <div className="flex items-center gap-3">
                <span className="block h-px w-7 bg-p400" />
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.66rem",
                    letterSpacing: "0.24em",
                    textTransform: "uppercase",
                    color: gradient === "green" ? "var(--p400)" : "var(--r400)",
                  }}
                >
                  {eyebrow}
                </span>
              </div>
            )}
            {heading && (
              <h1
                className="mt-6 max-w-md uppercase text-cream"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2rem, 3vw, 2.8rem)",
                  fontWeight: 300,
                  letterSpacing: "0.03em",
                  lineHeight: 1.15,
                }}
              >
                {heading}
              </h1>
            )}
            {sub && (
              <p className="mt-4 max-w-md text-g600" style={{ fontFamily: "var(--font-body)", lineHeight: 1.7 }}>
                {sub}
              </p>
            )}
          </div>
          <div className="space-y-3">
            {trust?.map((t, i) => (
              <div key={i} className="flex items-center gap-3 text-[0.82rem] text-g700">
                <span className="grid h-7 w-7 place-items-center rounded-full border border-p200 bg-p50 text-p400">{t.icon}</span>
                <span style={{ fontFamily: "var(--font-body)" }}>{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Form panel */}
      <main className="relative flex min-h-screen items-center justify-center bg-bg px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <AuxLogo />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
