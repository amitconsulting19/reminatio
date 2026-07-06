import { createFileRoute } from "@tanstack/react-router";
import { guardBeforeLoad } from "@/lib/access-guard";
import { StubPage } from "@/components/StubPage";

export const Route = createFileRoute("/audit")({
  head: () => ({ meta: [{ title: "Audit log — Auxilium One Brain" }, { name: "robots", content: "noindex" }] }),
  beforeLoad: () => guardBeforeLoad("/audit"),
  component: () => <StubPage title="Governance Audit Log" body="Append-only, cryptographically sealed. Full filter panel and log table land in Stage 4." />,
});
