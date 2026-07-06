import { createFileRoute } from "@tanstack/react-router";
import { guardBeforeLoad } from "@/lib/access-guard";
import { StubPage } from "@/components/StubPage";

export const Route = createFileRoute("/sessions/$id/record")({
  beforeLoad: ({ location }) => guardBeforeLoad(location.pathname.replace(/\/sessions\/[^/]+/, "/sessions/:id")),
  component: () => <StubPage title="Decision Record" body="Immutable SHA-256-sealed decision record lands in Stage 4." />,
});
