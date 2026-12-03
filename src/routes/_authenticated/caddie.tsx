import { createFileRoute } from "@tanstack/react-router";
import { Compass, Ruler, Sparkles } from "lucide-react";

import { ComingSoon, PageHeader } from "@/components/caddy/ComingSoon";

export const Route = createFileRoute("/_authenticated/caddie")({
  head: () => ({ meta: [{ title: "Smart Caddie — CADDY APP" }, { name: "description", content: "Personal club advice is planned for a later phase of CADDY APP." }, { property: "og:title", content: "Smart Caddie — CADDY APP" }, { property: "og:description", content: "Personal club advice is planned for a later phase of CADDY APP." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: CaddiePage,
});

function CaddiePage() {
  return (
    <div>
      <PageHeader title="Smart Caddie" subtitle="A better decision, one shot at a time." />
      <div className="mb-5 rounded-2xl bg-primary p-6 text-primary-foreground">
        <Sparkles className="h-7 w-7 text-brand-accent" aria-hidden="true" />
        <h2 className="mt-4 font-display text-2xl font-bold">Built around your game</h2>
        <p className="mt-2 text-sm text-primary-foreground/80">Recommendations will be based on your clubs and measured distances—not guesses.</p>
      </div>
      <div className="space-y-3">
        <ComingSoon icon={Ruler} title="Club distances" description="Save reliable carry distances for every club in your bag." />
        <ComingSoon icon={Compass} title="On-course advice" description="Get a club suggestion when verified course and shot data are available." />
      </div>
    </div>
  );
}
