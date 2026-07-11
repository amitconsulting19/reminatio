import { useNavigate } from "@tanstack/react-router";
import { useAppStore } from "@/stores/app-store";
import { useSessionStore } from "@/stores/session-store";

type Active = 1 | 2 | 3 | 4;

const STEPS: { n: Active; label: string; short: string }[] = [
  { n: 1, label: "ROAM Scoring", short: "M1" },
  { n: 2, label: "Monte Carlo", short: "M2" },
  { n: 3, label: "Bow-tie", short: "M3" },
  { n: 4, label: "Controls", short: "M4" },
];

export function ModuleBar({ active }: { active: Active }) {
  const nav = useNavigate();
  const sessionId = useSessionStore((s) => s.activeSessionId);
  const cps = useSessionStore((s) => s.cpsData);
  const m1Done = useAppStore((s) => s.m1Done);
  const m2Done = useAppStore((s) => s.m2Done);
  const m3Done = useAppStore((s) => s.m3Done);
  const m4Done = useAppStore((s) => s.m4Done);
  const done = { 1: m1Done, 2: m2Done, 3: m3Done, 4: m4Done } as const;
  const breaches = cps.filter((c) => c.breach).length;

  const unlocked = (n: Active) => n === 1 || done[(n - 1) as Active];

  return (
    <div className="border-b border-bd bg-bg2/60 px-6 py-3" data-testid="module-bar">
      <div className="mx-auto flex max-w-7xl items-center gap-3">
        {STEPS.map((s, i) => {
          const isActive = s.n === active;
          const isDone = done[s.n];
          const canGo = unlocked(s.n);
          return (
            <div key={s.n} className="flex flex-1 items-center gap-3">
              <button
                type="button"
                data-testid={`module-bar-step-${s.n}`}
                disabled={!canGo}
                onClick={() => canGo && nav({ to: `/sessions/${sessionId}/m${s.n}` as any })}
                className={[
                  "flex flex-1 items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors",
                  isActive
                    ? "border-p400 bg-p50 text-cream"
                    : isDone
                      ? "border-p200 text-g900 hover:bg-p50"
                      : canGo
                        ? "border-bd text-g600 hover:border-p200 hover:text-cream"
                        : "cursor-not-allowed border-bd text-g500 opacity-50",
                ].join(" ")}
              >
                <span
                  className={[
                    "grid h-6 w-6 place-items-center rounded-full border",
                    isDone
                      ? "border-p400 bg-p800 text-cream"
                      : isActive
                        ? "border-p400 text-p400"
                        : "border-bd text-g600",
                  ].join(" ")}
                  style={{ fontFamily: "var(--font-mono)", fontSize: "10px", fontWeight: 700 }}
                >
                  {isDone ? "✓" : s.n}
                </span>
                <div className="flex-1">
                  <div
                    className="text-g500"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.14em", textTransform: "uppercase" }}
                  >
                    {s.short}
                  </div>
                  <div className="truncate" style={{ fontFamily: "var(--font-body)", fontSize: "0.82rem" }}>
                    {s.label}
                  </div>
                </div>
                {s.n === 4 && breaches > 0 && (
                  <span
                    className="rounded-full bg-r400 px-2 py-0.5 text-cream"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "9px", fontWeight: 700 }}
                  >
                    {breaches} AT_RISK
                  </span>
                )}
              </button>
              {i < STEPS.length - 1 && (
                <div className={["h-px w-4 shrink-0", isDone ? "bg-p400" : "bg-bd"].join(" ")} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
