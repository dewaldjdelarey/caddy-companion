import { createFileRoute } from "@tanstack/react-router";
import { Gauge, Medal, TrendingUp } from "lucide-react";

import { ComingSoon, PageHeader } from "@/components/caddy/ComingSoon";
import { useSuspenseQuery } from "@tanstack/react-query";
import { accountQueryOptions } from "@/lib/account";

export const Route = createFileRoute("/_authenticated/stats")({
  head: () => ({ meta: [{ title: "Stats — CADDY APP" }, { name: "description", content: "Your golf stats and handicap overview." }, { property: "og:title", content: "Stats — CADDY APP" }, { property: "og:description", content: "Your golf stats and handicap overview." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(accountQueryOptions()),
  component: StatsPage,
});

function StatsPage() {
  const { data } = useSuspenseQuery(accountQueryOptions());
  const handicap = data.settings?.handicap_index;
  return (
    <div>
      <PageHeader title="Stats" subtitle="Progress you can trust, built from your rounds." />
      <div className="mb-6 rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 text-sm text-muted-foreground"><Gauge className="h-4 w-4" aria-hidden="true" />Current handicap</div>
        <p className="mt-2 font-display text-4xl font-extrabold">{handicap == null ? "Not recorded" : handicap.toFixed(1)}</p>
        <p className="mt-1 text-sm text-muted-foreground">{handicap == null ? "Add your known handicap in Profile." : "Manually entered in your profile; not a calculated index."}</p>
      </div>
      <div className="space-y-3">
        <ComingSoon icon={Medal} title="Personal best" description="Your best score will appear after scoring is available and you have a completed round." />
        <ComingSoon icon={TrendingUp} title="Handicap history" description="Calculated handicap tracking will be added with verified round data." />
      </div>
    </div>
  );
}
