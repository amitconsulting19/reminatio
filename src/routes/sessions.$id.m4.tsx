import { createFileRoute } from "@tanstack/react-router";
import { guardBeforeLoad } from "@/lib/access-guard";
import { StubPage } from "@/components/StubPage";

export const Route = createFileRoute("/sessions/$id/m4")({
  beforeLoad: ({ location }) => guardBeforeLoad(location.pathname.replace(/\/sessions\/[^/]+/, "/sessions/:id")),
  component: () => <StubPage title="M4 — Control Performance Standards" body="CPS table, breach gate, resolve/override flow, and commit lands in Stage 3." />,
});
