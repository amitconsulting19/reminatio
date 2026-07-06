import { createFileRoute } from "@tanstack/react-router";
import { guardBeforeLoad } from "@/lib/access-guard";
import { StubPage } from "@/components/StubPage";

export const Route = createFileRoute("/sessions/$id/m1")({
  beforeLoad: ({ location }) => guardBeforeLoad(location.pathname.replace(/\/sessions\/[^/]+/, "/sessions/:id")),
  component: () => <StubPage title="M1 — ROAM Scoring" body="Weighted variable matrix, gates, and anomaly detection land in Stage 3." />,
});
