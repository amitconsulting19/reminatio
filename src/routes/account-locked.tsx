import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AuthShell } from "@/components/AuthShell";
import { PillButton } from "@/components/PillButton";
import { toast } from "@/stores/toast-store";
import { Lock, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/account-locked")({
  head: () => ({
    meta: [
      { title: "Account locked — Auxilium One Brain" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LockedPage,
});

function LockedPage() {
  const nav = useNavigate();
  const [remaining, setRemaining] = useState(14 * 60 + 57);

  useEffect(() => {
    const iv = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(iv);
          toast.success("Lockout expired — please sign in");
          setTimeout(() => nav({ to: "/login" }), 200);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [nav]);

  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");

  return (
    <AuthShell
      gradient="red"
      eyebrow="Security lockout"
      heading="Access temporarily suspended."
      sub="Repeated failed sign-in attempts trigger an automatic lockout. All lockouts are logged and reviewed by governance."
    >
      <div className="rounded-[16px] border border-bd2 bg-bg2 p-9 shadow-[0_20px_60px_rgba(0,0,0,.4)]">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full" style={{ background: "rgba(154,59,46,.12)" }}>
          <Lock className="h-7 w-7 text-r400" />
        </div>

        <h2
          className="mt-6 text-center text-cream"
          style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 500 }}
        >
          Account temporarily locked
        </h2>

        <p className="mt-2 text-center text-[0.88rem] text-g600" style={{ fontFamily: "var(--font-body)" }}>
          For your protection, we've paused sign-ins to this account.
        </p>

        <div className="mt-8 rounded-[12px] border border-r200 bg-[rgba(154,59,46,.06)] px-4 py-5 text-center">
          <div
            className="text-g500"
            style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.24em", textTransform: "uppercase" }}
          >
            Time remaining
          </div>
          <div
            className="mt-2 text-cream tabular-nums"
            style={{ fontFamily: "var(--font-mono)", fontSize: "2.6rem", letterSpacing: "0.06em", fontWeight: 400 }}
          >
            {mm}:{ss}
          </div>
        </div>

        <dl className="mt-6 space-y-2.5 border-t border-bd pt-5 text-[0.8rem]">
          {[
            ["Failed attempts", "10 / 10"],
            ["Last attempt", "2 min ago"],
            ["IP address", "203.0.113.42"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between">
              <dt className="text-g500" style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                {k}
              </dt>
              <dd className="text-g900" style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem" }}>
                {v}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-7 space-y-2.5">
          <PillButton full onClick={() => nav({ to: "/forgot-password" })}>
            Reset my password instead
          </PillButton>
          <PillButton full variant="secondary" onClick={() => nav({ to: "/login" })}>
            Try again later
          </PillButton>
        </div>

        <div className="mt-6 flex items-start gap-2 text-[0.78rem] text-g600" style={{ fontFamily: "var(--font-body)" }}>
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-a600" />
          <p>
            If you didn't attempt to sign in, contact your governance administrator immediately. This event is
            recorded in the audit ledger.
          </p>
        </div>
      </div>
    </AuthShell>
  );
}
