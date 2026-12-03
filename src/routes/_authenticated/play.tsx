import { createFileRoute } from "@tanstack/react-router";
import { Flag, Users } from "lucide-react";

import { ComingSoon, PageHeader } from "@/components/caddy/ComingSoon";

export const Route = createFileRoute("/_authenticated/play")({
  head: () => ({ meta: [{ title: "Play — CADDY APP" }, { name: "description", content: "Golf round scoring and multiplayer rounds are planned for a later phase." }, { property: "og:title", content: "Play — CADDY APP" }, { property: "og:description", content: "Golf round scoring and multiplayer rounds are planned for a later phase." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: PlayPage,
});

function PlayPage() {
  return (
    <div>
      <PageHeader title="Play" subtitle="Your next round, all in one place." />
      <div className="space-y-3">
        <ComingSoon icon={Flag} title="Digital scorekeeping" description="Create a round, choose a course, and keep score hole by hole." />
        <ComingSoon icon={Users} title="Play together" description="Join a friend's round and follow along as scores are added." />
      </div>
      <p className="mt-6 text-sm text-muted-foreground">No active rounds. Round creation, joining, and scoring are not available yet.</p>
    </div>
  );
}
