import { createFileRoute } from "@tanstack/react-router";
import { guardBeforeLoad } from "@/lib/access-guard";
import { StubPage } from "@/components/StubPage";

export const Route = createFileRoute("/sessions/$id/m2")({
  beforeLoad: ({ location }) => guardBeforeLoad(location.pathname.replace(/\/sessions\/[^/]+/, "/sessions/:id")),
  component: () => <StubPage title="M2 — Monte Carlo Simulation" body="Variable ranges, 10k-iteration sim, distributions and tornado chart land in Stage 3." />,
});
