import type { ReactNode } from "react";
import { useEffect } from "react";

export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  children,
  actions,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center px-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-lg rounded-2xl border border-bd bg-bg2 p-7 shadow-2xl"
        style={{ animation: "fade-in 180ms ease-out" }}
      >
        {eyebrow && <div className="eyebrow mb-2">{eyebrow}</div>}
        <h2
          className="mb-3 text-cream"
          style={{ fontFamily: "var(--font-display)", fontSize: "1.55rem", fontWeight: 400, letterSpacing: "0.02em" }}
        >
          {title}
        </h2>
        <div className="text-sm text-g600" style={{ fontFamily: "var(--font-body)" }}>
          {children}
        </div>
        {actions && <div className="mt-6 flex flex-wrap justify-end gap-2">{actions}</div>}
      </div>
    </div>
  );
}
