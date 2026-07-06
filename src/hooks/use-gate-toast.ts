import { useEffect } from "react";
import { toast } from "@/stores/toast-store";

/** Reads any pending gate toast queued during a redirect and displays it. */
export function useGateToastConsumer() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = sessionStorage.getItem("auxilium-gate-toast");
    if (!raw) return;
    sessionStorage.removeItem("auxilium-gate-toast");
    try {
      const { message } = JSON.parse(raw) as { message: string };
      if (message) toast.gate(message);
    } catch {
      /* ignore */
    }
  }, []);
}
