import { createFileRoute } from "@tanstack/react-router";
import { guardBeforeLoad } from "@/lib/access-guard";
import { StubPage } from "@/components/StubPage";

export const Route = createFileRoute("/sessions/$id/m3")({
  beforeLoad: ({ location }) => guardBeforeLoad(location.pathname.replace(/\/sessions\/[^/]+/, "/sessions/:id")),
  component: () => <StubPage title="M3 — Bow-tie Analysis" body="Threats · Preventive · Event · Recovery · Consequences canvas lands in Stage 3." />,
});
