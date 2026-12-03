import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Flag, Gauge, History, Plus, Sparkles } from "lucide-react";

import { AccountAvatar } from "@/components/caddy/AccountAvatar";
import { ComingSoon } from "@/components/caddy/ComingSoon";
import { RouteError, RouteNotFound } from "@/components/caddy/RouteError";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { accountQueryOptions } from "@/lib/account";

export const Route = createFileRoute("/_authenticated/home")({
  head: () => ({ meta: [{ title: "Home — CADDY APP" }, { name: "description", content: "Your golf companion dashboard." }, { property: "og:title", content: "Home — CADDY APP" }, { property: "og:description", content: "Your golf companion dashboard." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(accountQueryOptions()),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: HomePage,
});

function HomePage() {
  const { data } = useSuspenseQuery(accountQueryOptions());
  const name = data.profile?.display_name || data.email?.split("@")[0] || "Golfer";
  const handicap = data.settings?.handicap_index;
  return (
    <div className="space-y-8">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-secondary">Your game, at a glance</p>
          <h1 className="mt-1 truncate font-display text-3xl font-extrabold tracking-tight">Good to see you, {name}</h1>
        </div>
        <AccountAvatar name={name} path={data.profile?.avatar_path ?? null} className="h-12 w-12 shrink-0" />
      </header>

      <section aria-label="Start or join a round" className="rounded-2xl bg-primary p-5 text-primary-foreground sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <Badge className="border-0 bg-accent text-accent-foreground">Ready when you are</Badge>
            <h2 className="mt-4 font-display text-2xl font-bold">Make today a golf day.</h2>
            <p className="mt-1 max-w-xs text-sm text-primary-foreground/75">Your next round starts with a plan.</p>
          </div>
          <Flag aria-hidden="true" className="h-10 w-10 shrink-0 text-brand-accent" />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Button asChild className="h-12 rounded-full bg-accent font-bold text-accent-foreground hover:bg-accent/90">
            <Link to="/play"><Plus className="mr-2 h-4 w-4" aria-hidden="true" />Start a round</Link>
          </Button>
          <Button asChild variant="outline" className="h-12 rounded-full border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
            <Link to="/play">Join a round</Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="overview-title">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="overview-title" className="font-display text-lg font-bold">Your overview</h2>
          <span className="text-xs text-muted-foreground">Your account data</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground"><Gauge className="h-4 w-4" aria-hidden="true" />Handicap</div>
            <p className="mt-3 font-display text-3xl font-extrabold">{handicap == null ? "—" : handicap.toFixed(1)}</p>
            <p className="mt-1 text-xs text-muted-foreground">{handicap == null ? "Not yet recorded" : "Added by you"}</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground"><History className="h-4 w-4" aria-hidden="true" />Rounds played</div>
            <p className="mt-3 font-display text-3xl font-extrabold">—</p>
            <p className="mt-1 text-xs text-muted-foreground">Round tracking is coming later</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="recent-title">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="recent-title" className="font-display text-lg font-bold">Recent rounds</h2>
          <Link to="/stats" className="inline-flex items-center gap-1 text-sm font-semibold text-secondary">View stats<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <div className="rounded-xl border border-border bg-card px-4 py-5 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-muted text-secondary"><Flag className="h-5 w-5" aria-hidden="true" /></div>
          <p className="mt-3 font-semibold">Your scorecard starts here</p>
          <p className="mx-auto mt-1 max-w-xs text-sm text-muted-foreground">Round creation and digital scoring are planned for a later phase. No rounds have been recorded yet.</p>
        </div>
      </section>

      <section aria-labelledby="caddie-title">
        <h2 id="caddie-title" className="mb-3 font-display text-lg font-bold">A little help with your game</h2>
        <ComingSoon icon={Sparkles} title="Smart Caddie" description="Personal club recommendations will use your bag and real on-course data in a later phase." />
        <Button asChild variant="link" className="mt-1 px-0 text-secondary"><Link to="/caddie">Meet your caddie<ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
      </section>
    </div>
  );
}
