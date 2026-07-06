import { useToastStore } from "@/stores/toast-store";
import { CheckCircle2, XCircle, Info, AlertCircle } from "lucide-react";

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);

  const gate = toasts.filter((t) => t.kind === "gate");
  const bottom = toasts.filter((t) => t.kind !== "gate");

  return (
    <>
      {/* Gate toasts — top centre */}
      <div
        className="pointer-events-none fixed left-1/2 z-[100] flex -translate-x-1/2 flex-col items-center gap-2"
        style={{ top: 68 }}
        aria-live="polite"
      >
        {gate.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-2.5 rounded-[9px] border border-bd2 bg-bg2 px-4 py-3 text-[0.78rem] text-g900 shadow-[0_20px_60px_rgba(0,0,0,.5)]"
            style={{ animation: "gate-in 200ms ease-out", fontFamily: "var(--font-body)" }}
            role="status"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-a600" />
            <span className="max-w-md">{t.message}</span>
          </div>
        ))}
      </div>

      {/* Standard toasts — bottom right */}
      <div
        className="pointer-events-none fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-2"
        aria-live="polite"
      >
        {bottom.map((t) => {
          const cls =
            t.kind === "success"
              ? "bg-p800 text-cream border-p700"
              : t.kind === "error"
                ? "bg-r800 text-cream border-r600"
                : "bg-bg2 text-g900 border-bd2";
          const Icon = t.kind === "success" ? CheckCircle2 : t.kind === "error" ? XCircle : Info;
          return (
            <div
              key={t.id}
              className={`pointer-events-auto flex items-center gap-2.5 rounded-[9px] border px-4 py-3 text-[0.78rem] shadow-[0_20px_60px_rgba(0,0,0,.5)] ${cls}`}
              style={{ animation: "toast-in 180ms ease-out" }}
              role="status"
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="max-w-sm">{t.message}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}
