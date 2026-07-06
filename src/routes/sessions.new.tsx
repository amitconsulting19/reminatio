import { createFileRoute } from "@tanstack/react-router";
import { guardBeforeLoad } from "@/lib/access-guard";
import { StubPage } from "@/components/StubPage";

export const Route = createFileRoute("/sessions/new")({
  head: () => ({ meta: [{ title: "New session — Auxilium One Brain" }, { name: "robots", content: "noindex" }] }),
  beforeLoad: () => guardBeforeLoad("/sessions/new"),
  component: () => <StubPage title="New Session Wizard" body="4-step wizard with live preview panel — coming in Stage 2." />,
});
