import { redirect } from "@tanstack/react-router";
import { useAppStore } from "@/stores/app-store";
import { seedCPS } from "@/lib/seed";

export type GateReason = "auth" | "session" | "seq";

const PUBLIC = ["/", "/login", "/forgot-password", "/account-locked", "/request-access"];

export function canAccess(pathname: string): { ok: boolean; reason?: GateReason; message?: string } {
  if (PUBLIC.includes(pathname)) return { ok: true };

  const s = useAppStore.getState();

  if (!s.isLoggedIn) {
    return { ok: false, reason: "auth", message: "Please sign in to access this area." };
  }

  if (["/dashboard", "/sessions/new", "/audit"].includes(pathname)) return { ok: true };

  if (!s.sessionStarted) {
    return {
      ok: false,
      reason: "session",
      message: "You need to start or open a decision session before accessing this module.",
    };
  }

  if (pathname.includes("/m2") && !s.m1Done) {
    return {
      ok: false,
      reason: "seq",
      message: "Complete Module 1 (ROAM Scoring) before proceeding to Monte Carlo simulation.",
    };
  }
  if (pathname.includes("/m3") && !s.m2Done) {
    return {
      ok: false,
      reason: "seq",
      message: "Complete Module 2 (Monte Carlo Simulation) before proceeding to Bow-tie Analysis.",
    };
  }
  if (pathname.includes("/m4") && !s.m3Done) {
    return {
      ok: false,
      reason: "seq",
      message: "Complete Module 3 (Bow-tie Analysis) before accessing Control Performance Standards.",
    };
  }
  if (pathname.includes("/record")) {
    const breaches = seedCPS.filter((r) => r.breach).length;
    if (breaches > 0) {
      return {
        ok: false,
        reason: "seq",
        message: `Resolve or override ${breaches} AT_RISK control(s) before committing the Decision Record.`,
      };
    }
    if (!s.m4Done) {
      return {
        ok: false,
        reason: "seq",
        message: "All four modules must be complete before committing the Decision Record.",
      };
    }
  }

  return { ok: true };
}

/** For use in a route's beforeLoad: throws redirect + queues a gate toast. */
export function guardBeforeLoad(pathname: string) {
  // Only guard in the browser — SSR has no access to the persisted client
  // store (sessionStorage), so running the guard server-side always
  // redirects to /login and breaks direct navigation / refresh.
  if (typeof window === "undefined") return;

  const result = canAccess(pathname);
  if (result.ok) return;

  if (result.message) {
    sessionStorage.setItem(
      "auxilium-gate-toast",
      JSON.stringify({ message: result.message, reason: result.reason }),
    );
  }

  if (result.reason === "auth") {
    throw redirect({ to: "/login" });
  }
  const s = useAppStore.getState();
  if (s.isLoggedIn) throw redirect({ to: "/dashboard" });
  throw redirect({ to: "/login" });
}
